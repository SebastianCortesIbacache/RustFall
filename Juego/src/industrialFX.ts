import * as THREE from 'three';
import type { BoxDef, RuntimeCollider, ZoneId } from './types';

export function laserCurtain(b: BoxDef, texture: THREE.Texture) {
  return new THREE.ShaderMaterial({
    transparent:true, depthWrite:false, side:THREE.FrontSide,
    uniforms:{
      uSize:{value:new THREE.Vector3(b.w,b.h,b.d)},
      uTime:{value:0}, uPower:{value:1}, uWarning:{value:0},
      uMap:{value:texture}
    },
    vertexShader: `
      varying vec3 vPosition;
      void main(){
        vPosition=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      uniform vec3 uSize;
      uniform float uPower;
      uniform float uWarning;
      uniform float uTime;
      uniform sampler2D uMap;
      varying vec3 vPosition;
      void main(){
        vec3 uvw = vPosition/uSize+0.5;
        float edgeX = uSize.x * (0.5-abs(uvw.x-0.5));
        float edgeY = uSize.y * (0.5-abs(uvw.y-0.5));
        float rows=max(1.,ceil(uSize.y*1.55));
        float y=fract(uvw.y*rows);
        float arc=sin(vPosition.x*38.+uTime*14.)*0.008+sin(vPosition.x*6.-uTime*9.)*0.012;
        float d=abs(y-0.5+arc)*uSize.y/rows;
        float line=exp(-d*32.);
        float halo=exp(-d*9.);
        float flicker=0.94+0.06*sin(uvw.x*32.-uTime*12.);
        float fringe=1.-smoothstep(0.008,0.08,edgeY);
        float rim=1.-smoothstep(0.015,0.06,edgeX);
        vec3 core=vec3(5.7,1.56,0.8)*line+vec3(1.82,0.032,0.01)*(halo+0.14);
        vec3 col=core*flicker;
        float alpha=clamp(line+halo+0.09,0.,1.);
        if(uPower<0.5) {
          float warn=clamp(uWarning*1.8,0.,1.);
          col=mix(vec3(0.02,2.2,0.74),vec3(3.8,1.2,0.06),warn);
          alpha = max(0.72*rim,fringe*mix(0.3,0.95,warn)) + warn*line*0.26;
        }else{
          alpha=max(alpha,0.36*fringe);
        }
        if(edgeX<0.34) {
          vec3 casing=texture2D(uMap,vec2(0.036+edgeX*0.18,0.666+y*0.33)).rgb;
          float slit=1.-smoothstep(0.012,0.031,abs(edgeX-0.274));
          col=casing*1.26+col*(slit+0.12);
          alpha=1.;
        }
        if(alpha<0.02)discard;
        gl_FragColor=vec4(col,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}

export function updateCurtain(col:RuntimeCollider, time:number) {
  const mat=(col.mesh as THREE.Mesh<THREE.BoxGeometry,THREE.ShaderMaterial>).material;
  mat.uniforms.uTime.value=time;
  mat.uniforms.uPower.value=Number(col.active);
  if (col.pulsePeriod) {
    const remaining=col.pulsePeriod-(time+(col.pulsePhase??0))%col.pulsePeriod;
    mat.uniforms.uWarning.value=Math.max(0,1-remaining/0.6);
  }
  col.mesh.visible=!col.disabledBySwitch;
}

const tint: Record<ZoneId,number>={foundry:0xff7922,spire:0x9cdcff,void:0xf6ab58,reactor:0x44dea9,citadel:0xff4d37};

/** A fixed, world-anchored particle field wraps outside the camera's visible radius. */
export function furnaceAir(scene: THREE.Scene) {
  const count=1900;
  const data = new Float32Array(count*3);
  let seed=3185;
  for(let i=0;i<data.length;i++)data[i]=(seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(data,3));
  const material = new THREE.ShaderMaterial({
    depthTest:true,depthWrite:false,transparent:true,blending:THREE.AdditiveBlending,
    uniforms:{uTime:{value:0},uColor:{value:new THREE.Color(tint.foundry)}},
    vertexShader:`
      uniform float uTime;
      varying float vFade;
      void main(){
        vec3 span=vec3(53.,30.,72.);
        float phase=position.x*51.+position.z*37.;
        float t=uTime*(0.5+position.y*1.45);
        vec3 wind=vec3(sin(phase+t*0.49)*1.4+t*0.34,t*0.7,cos(phase+t*0.65)*0.8);
        vec3 offset=mod(position*span+wind-cameraPosition,span)-span*0.5;
        float d=length(offset);
        vFade=(1.-smoothstep(14.,25.,d))*smoothstep(0.9,3.8,d);
        vFade*=1.-smoothstep(11.,15.,abs(offset.y));
        vFade*=0.65+0.3*sin(phase+t*1.7);
        vec4 mv=viewMatrix*vec4(cameraPosition+offset,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((19.+position.y*25.)/max(0.5,-mv.z),1.0,7.0);
      }`,
    fragmentShader:`
      uniform vec3 uColor;
      varying float vFade;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float r=dot(p,p);
        if(r>1. || vFade<0.008)discard;
        float f=(1.-smoothstep(0.,1.,r));
        gl_FragColor=vec4(uColor*2.4+vec3(0.23)*f*f,vFade*f);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const points=new THREE.Points(geo,material);
  points.frustumCulled=false;
  points.name='Ceniza';
  scene.add(points);
  const goal=new THREE.Color();
  return {
    update(time:number,zone:ZoneId,dt:number) {
      material.uniforms.uTime.value=time;
      material.uniforms.uColor.value.lerp(goal.setHex(tint[zone]),Math.min(1,dt*3));
    },
    points
  };
}
