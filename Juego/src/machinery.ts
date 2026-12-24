import * as THREE from 'three';

interface Rotor {
  x:number;y:number;z:number;speed:number;
}
interface Vent {
  x:number;y:number;z:number;hot:boolean;scale:number;
}

/** A single instanced mesh for all rotors, and one for all distant steam. */
export function machinery(scene:THREE.Scene,metal:THREE.Texture,atlas:THREE.Texture,rotors:Rotor[],vents:Vent[]){
  const blade=new THREE.BoxGeometry(0.53,1.44,0.14);
  const pos=blade.attributes.position;
  for(let i=0;i<pos.count;i++){
    const outer=pos.getY(i)>0;
    pos.setX(i,pos.getX(i)*(outer?1.13:0.6)+(outer?0.18:-0.15));
    pos.setZ(i,pos.getZ(i)+pos.getX(i)*0.36);
  }
  blade.computeVertexNormals();
  const metalMat=new THREE.MeshStandardMaterial({map:metal,color:0x8e9190,metalness:0.65,roughness:0.47});
  const fans=new THREE.InstancedMesh(blade,metalMat,rotors.length*8);
  fans.frustumCulled=false;fans.name='Extractores';
  fans.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const transform=new THREE.Object3D();
  scene.add(fans);

  const plane=new THREE.PlaneGeometry(1,1);
  const geo=new THREE.InstancedBufferGeometry();
  geo.setAttribute('position',plane.attributes.position);geo.setAttribute('uv',plane.attributes.uv);
  geo.setIndex(plane.index);
  const emit:number[]=[],spec:number[]=[];
  vents.forEach((p,i)=>{
    const amount=p.hot?11:8;
    for(let j=0;j<amount;j++){
      emit.push(p.x,p.y,p.z,p.scale);
      spec.push(Number(p.hot),(i*7.431+j*2.019)%6.28,j/amount,(i*0.32)%1);
    }
  });
  geo.setAttribute('origin',new THREE.InstancedBufferAttribute(new Float32Array(emit),4));
  geo.setAttribute('plume',new THREE.InstancedBufferAttribute(new Float32Array(spec),4));
  geo.instanceCount=emit.length/4;
  const mat=new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{uFx:{value:atlas},uTime:{value:0}},
    vertexShader:`
      attribute vec4 origin,plume;
      uniform float uTime;
      varying vec3 shade;
      varying vec2 cell;
      varying float opacity;
      void main(){
        float d=distance(cameraPosition,origin.xyz);
        if(d>77.0){
          gl_Position=vec4(0.,0.,2.,1.);
          opacity=0.;cell=vec2(0.);shade=vec3(0.);
          return;
        }
        float hot=plume.x;
        float seed=plume.y;
        float phase=fract(plume.z+plume.w+uTime*mix(.56,.24,hot));
        float size=origin.w*(.84+phase*2.5);
        float drift=phase*phase*(.79+.3*hot);
        float rot=sin(seed)*.35+phase*(.2+.4*cos(seed));
        float c=cos(rot),s=sin(rot);
        vec2 p=mat2(c,s,-s,c)*position.xy;
        vec3 offset=vec3(drift+phase*sin(seed)*.48,
          phase*mix(2.1,4.7,hot),phase*cos(seed)*.6)*(origin.w*.82);
        vec4 mv=viewMatrix*vec4(origin.xyz+offset,1.);
        mv.xy+=p*size;
        gl_Position=projectionMatrix*mv;
        cell=vec2(mix(.204,.404,hot)+uv.x*.192,.011+uv.y*.311);
        shade=mix(vec3(1.34,1.52,1.68),vec3(0.38,0.29,0.24)+
          vec3(2.1,.38,.07)*pow(1.-phase,4.),hot);
        opacity=(1.-smoothstep(.21,1.,phase))*smoothstep(0.,.1,phase)
          *mix(.21,.32,hot)*(1.-smoothstep(48.,77.,d))*smoothstep(.65,4.,d);
      }`,
    fragmentShader:`
      varying vec3 shade;
      varying vec2 cell;
      varying float opacity;
      uniform sampler2D uFx;
      void main(){
        vec4 texel=texture2D(uFx,cell);
        float alpha=texel.a*opacity;
        if(alpha<.008)discard;
        gl_FragColor=vec4(shade*(.12+texel.rgb),alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const steam=new THREE.Mesh(geo,mat);
  steam.name='Respiraderos';
  steam.frustumCulled=false;
  steam.renderOrder=-1;
  scene.add(steam);

  return {
    update(time:number,z:number,detail:boolean){
      steam.visible=detail;
      mat.uniforms.uTime.value=time;
      let count=0;
      for(const f of rotors){
        if(Math.abs(z-f.z)>80)continue;
        for(let i=0;i<8;i++){
          const a=time*f.speed+i*Math.PI/4;
          transform.position.set(f.x-1.03*Math.sin(a),f.y+1.03*Math.cos(a),f.z);
          transform.rotation.set(0,0,a);
          transform.updateMatrix();
          fans.setMatrixAt(count++,transform.matrix);
        }
      }
      fans.count=count;fans.visible=count>0;
      if(count)fans.instanceMatrix.needsUpdate=true;
    }
  };
}
