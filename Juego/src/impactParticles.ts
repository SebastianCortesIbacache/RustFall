import * as THREE from 'three';

const COUNT=224;

// Ballistic billows and welding sparks share a single draw call. Once launched
// they only need a clock uniform. All local axes follow the velocity vector.
export class ImpactParticles {
  private start=new THREE.InstancedBufferAttribute(new Float32Array(COUNT*4),4);
  private impulse=new THREE.InstancedBufferAttribute(new Float32Array(COUNT*4),4);
  private tint=new THREE.InstancedBufferAttribute(new Float32Array(COUNT*4),4);
  private color=new THREE.Color();
  private now={value:0};
  private expires=0;
  private next=0;
  private mesh:THREE.Mesh<THREE.InstancedBufferGeometry,THREE.ShaderMaterial>;

  constructor(scene:THREE.Scene){
    const primitive=new THREE.BoxGeometry(1,1,1);
    const geo=new THREE.InstancedBufferGeometry();
    geo.setIndex(primitive.index);
    geo.setAttribute('position',primitive.getAttribute('position'));
    geo.setAttribute('start',this.start.setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('impulse',this.impulse.setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('tint',this.tint.setUsage(THREE.DynamicDrawUsage));
    geo.instanceCount=0;
    const mat=new THREE.ShaderMaterial({
      transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,
      uniforms:{clock:this.now},
      vertexShader:`
        uniform float clock;
        attribute vec4 start,impulse,tint;
        varying vec4 vColor;
        void main(){
          float age=clock-start.w;
          float life=abs(tint.w);
          if(age<0.||age>=life){
            gl_Position=vec4(0.,0.,2.,1.);
            vColor=vec4(0.);
            return;
          }
          float remain=1.-age/life;
          bool streak=tint.w<0.;
          vec3 gravity=vec3(0.,-impulse.w,0.);
          vec3 center=start.xyz+impulse.xyz*age+0.5*gravity*age*age;
          vec3 velocity=impulse.xyz+gravity*age;
          vec3 forward=normalize(velocity+vec3(.0001,0.,0.));
          vec3 up=abs(forward.y)<.99?vec3(0.,1.,0.):vec3(0.,0.,1.);
          vec3 side=normalize(cross(up,forward));
          vec3 top=cross(forward,side);
          float radius=streak?.036*(.6+.5*remain):.08*(.35+.75*remain);
          float lengthZ=streak?.34*(.45+1.15*remain):.22*(.35+.75*remain);
          vec3 offset=radius*(side*position.x+top*position.y)+forward*lengthZ*position.z;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(center+offset,1.);
          vColor=vec4(tint.rgb,remain*(streak?.9:.55));
        }`,
      fragmentShader:`
        varying vec4 vColor;
        void main(){
          gl_FragColor=vColor;
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    });
    this.mesh=new THREE.Mesh(geo,mat);
    this.mesh.name='Partículas de impacto';
    this.mesh.frustumCulled=false;
    this.mesh.visible=false;
    scene.add(this.mesh);
  }

  emit(pos:THREE.Vector3,hex:number,vx:number,vy:number,vz:number,gravity:number,duration:number,normal?:THREE.Vector3){
    const slot=this.next;
    this.next=(slot+1)%COUNT;
    const col=this.color.setHex(hex);
    this.start.setXYZW(slot,pos.x+(normal?.x??0)*0.06,pos.y+(normal?.y??0)*0.06,pos.z+(normal?.z??0)*0.06,this.now.value);
    this.impulse.setXYZW(slot,vx,vy,vz,gravity);
    this.tint.setXYZW(slot,col.r,col.g,col.b,normal?-duration:duration);
    this.start.needsUpdate=true;this.impulse.needsUpdate=true;this.tint.needsUpdate=true;
    this.expires=Math.max(this.expires,this.now.value+duration);
    this.mesh.geometry.instanceCount=Math.max(this.mesh.geometry.instanceCount,slot+1);
    this.mesh.visible=true;
  }

  step(dt:number){
    if(!this.mesh.visible)return;
    this.now.value+=dt;
    if(this.now.value>this.expires)this.clear();
  }

  clear(){
    this.now.value=this.expires=this.next=this.mesh.geometry.instanceCount=0;
    this.mesh.visible=false;
  }
}
