import * as THREE from 'three';
import { resource } from './resources';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { sampleHz } from './race';
import type {RunnerId} from './types';

type Bone = 'body'|'thigh'|'shin'|'arm'|'forearm';
const pivot={body:0.995,thigh:0.995,shin:0.57,arm:1.49,forearm:1.19};

// The original GLB has one rigid mesh per runner split by material, without a rig.
// Join shared corner positions before assigning whole armor pieces to the limbs.
function groupArmor(root:THREE.Object3D){
  const geometry=new Map<string,number[]>();
  root.traverse(object=>{
    if(!(object instanceof THREE.Mesh))return;
    const {index,attributes}=object.geometry as THREE.BufferGeometry;
    const p=attributes.position,n=attributes.normal;
    const ids=Array.from({length:p.count},(_,i)=>i);
    const find=(i:number):number=>ids[i]===i?i:(ids[i]=find(ids[i]));
    const seen=new Map<string,number>();
    for(let i=0;i<p.count;i++){
      const key=[Math.round(p.getX(i)*2000),Math.round(p.getY(i)*2000),Math.round(p.getZ(i)*2000)].join();
      const other=seen.get(key);
      if(other!==undefined)ids[i]=other;
      else seen.set(key,i);
    }
    const count=index?.count??p.count;
    const get=(i:number)=>index?index.getX(i):i;
    for(let i=0;i<count;i+=3){
      const a=find(get(i));
      ids[find(get(i+1))]=a;
      ids[find(get(i+2))]=a;
    }
    const bounds=new Map<number,THREE.Box3>(),pt=new THREE.Vector3();
    for(let i=0;i<p.count;i++){
      const id=find(i);
      if(!bounds.has(id))bounds.set(id,new THREE.Box3());
      bounds.get(id)!.expandByPoint(pt.fromBufferAttribute(p,i));
    }
    const bones=new Map<number,{offset:number;vertices:number[]}>();
    for(const [id,box] of bounds){
      const c=box.getCenter(pt);
      const side=c.x<0?-1:1;
      const outer=Math.abs(c.x)>0.317&&box.min.y>0.78;
      let bone:Bone='body';
      if(outer)bone=c.y<1.2?'forearm':'arm';
      else if(c.y<0.99&&Math.abs(c.x)>0.06&&box.max.y<1.12)bone=c.y<=0.58?'shin':'thigh';
      const key=bone==='body'?bone:bone+side;
      if(!geometry.has(key))geometry.set(key,[]);
      bones.set(id,{offset:pivot[bone],vertices:geometry.get(key)!});
    }
    for(let i=0;i<count;i++){
      const v=get(i),{offset,vertices}=bones.get(find(v))!;
      vertices.push(p.getX(v),p.getY(v)-offset,p.getZ(v),n.getX(v),n.getY(v),n.getZ(v));
    }
  });
  return geometry;
}

function hologram(){
  return new THREE.ShaderMaterial({
    uniforms:{uAlpha:{value:0},uTime:{value:0}},
    transparent:true,depthWrite:false,toneMapped:false,
    vertexShader:`
      varying vec3 vNormal, vView;
      void main(){
        vNormal=normalize(normalMatrix*normal);
        vec4 mv=modelViewMatrix*vec4(position,1.);
        vView=-mv.xyz;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      varying vec3 vNormal, vView;
      uniform float uTime,uAlpha;
      void main(){
        float rim=pow(1.-abs(dot(normalize(vNormal),normalize(vView))),1.6);
        float line=.5+.5*cos(gl_FragCoord.y*1.9+uTime*3.);
        vec3 light=mix(vec3(0.015,0.68,0.94),vec3(0.56,1.,1.),rim+0.12*line);
        gl_FragColor=vec4(light,uAlpha*(.16+.45*rim+.12*line));
        #include <colorspace_fragment>
      }`,
  });
}

function buildRig(source:THREE.Object3D,mat:THREE.Material){
  const root=new THREE.Group();
  root.name='Repetición';
  root.scale.setScalar(0.89);
  const parts=groupArmor(source);
  function part(parent:THREE.Object3D,key:string,height:number){
    const a=parts.get(key);
    const g=new THREE.BufferGeometry();
    if(a?.length){
      const buffer=new THREE.InterleavedBuffer(new Float32Array(a),6);
      g.setAttribute('position',new THREE.InterleavedBufferAttribute(buffer,3,0));
      g.setAttribute('normal',new THREE.InterleavedBufferAttribute(buffer,3,3));
    }else g.setAttribute('position',new THREE.Float32BufferAttribute([],3));
    const obj=new THREE.Mesh(g,mat);
    obj.name=key;obj.position.y=height;parent.add(obj);return obj;
  }
  const body=part(root,'body',pivot.body);
  const limbs=[1,-1].map(side=>{
    const thigh=part(root,'thigh'+side,pivot.thigh);
    const shin=part(thigh,'shin'+side,pivot.shin-pivot.thigh);
    const arm=part(body,'arm'+side,pivot.arm-pivot.body);
    const forearm=part(arm,'forearm'+side,pivot.forearm-pivot.arm);
    return {thigh,shin,arm,forearm,side};
  });
  return {root,body,limbs};
}

export class GhostRunner {
  private source:Promise<THREE.Group>|null=null;
  private material=hologram();
  private rigs=new Map<RunnerId,ReturnType<typeof buildRig>>();
  private rig:ReturnType<typeof buildRig>|null=null;
  private frames:Int16Array|null=null;
  private strides=new Float32Array(0);
  private token=0;
  private previous=new THREE.Vector3();
  private next=new THREE.Vector3();
  constructor(private scene:THREE.Scene){}

  stop(){
    this.token++;
    this.rig?.root.removeFromParent();
    this.rig=null;this.frames=null;
  }
  async start(id:RunnerId,data:Promise<Int16Array|null>){
    this.stop();
    const active=this.token;
    const frames=await data;
    if(active!==this.token||!frames)return;
    try{
      let rig=this.rigs.get(id);
      if(!rig){
        this.source??=new GLTFLoader(new THREE.LoadingManager().setURLModifier(resource)).loadAsync('assets/models/runners.glb').then(file=>file.scene);
        const source=await this.source;
        if(active!==this.token)return;
        const model=source.children.find(child=>child.name.toLowerCase()==='runner_'+id);
        if(!model)return;
        rig=buildRig(model,this.material);
        this.rigs.set(id,rig);
      }
      this.frames=frames;
      this.strides=new Float32Array(frames.length/4);
      for(let i=1;i<this.strides.length;i++){
        const j=i*4;
        const d=Math.hypot(frames[j]-frames[j-4],frames[j+2]-frames[j-2])/40;
        this.strides[i]=this.strides[i-1]+Math.min(1.5,d)*1.23;
      }
      this.rig=rig;rig.root.visible=false;
      this.scene.add(rig.root);
    }catch(error){this.source=null;console.warn('Repetición 3D no disponible',error)}
  }

  update(time:number,cam:THREE.Vector3,enabled:boolean){
    const f=this.frames,r=this.rig;
    if(!f||!r)return;
    const {root,body,limbs}=r;
    root.visible=false;
    const playhead=time*sampleHz;
    const i=Math.floor(playhead), j=i*4, t=playhead-i;
    if(!enabled||j+7>=f.length)return;
    this.previous.set(f[j]/40,f[j+1]/40,f[j+2]/40);
    this.next.set(f[j+4]/40,f[j+5]/40,f[j+6]/40);
    const travel=this.previous.distanceTo(this.next);
    if(travel>3.6)return;
    root.position.lerpVectors(this.previous,this.next,t);
    const dist=root.position.distanceTo(cam);
    const alpha=THREE.MathUtils.smoothstep(dist,1.5,4)*(1-THREE.MathUtils.smoothstep(dist,42,59));
    if(alpha<0.03)return;
    root.visible=true;
    this.material.uniforms.uAlpha.value=alpha;
    this.material.uniforms.uTime.value=time;
    const flags=f[j+3],a=flags&16383,b=f[j+7]&16383;
    root.rotation.y=(a+(((b-a+8192)&16383)-8192)*t)*Math.PI/8192;
    const slide=!!(flags&32768),air=!(flags&16384);
    const stride=THREE.MathUtils.lerp(this.strides[i],this.strides[i+1],t);
    const speed=Math.min(1,travel*sampleHz/8);
    body.rotation.x=slide?-0.68:0.16*speed;
    root.position.y-=slide?0.68:air?0:0.038*(1+Math.cos(stride*2))*speed;
    for(const l of limbs){
      const swing=Math.sin(stride)*l.side;
      const bend=Math.max(0,Math.cos(stride)*l.side);
      l.thigh.rotation.x=slide?1.45:air?0.67+l.side*0.35:0.12+speed*(0.18+swing*0.77);
      l.shin.rotation.x=slide?-0.18:air?-1:-0.20-speed*(0.19+0.95*bend);
      l.arm.rotation.x=slide?0.84:-0.49-(air?0.39*l.side:swing*0.72*speed);
      l.forearm.rotation.x=slide?0.38:1.08;
    }
  }
}
