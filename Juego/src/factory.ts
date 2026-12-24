import * as THREE from 'three';
import { LEVEL_BOXES, LEVEL_PORTALS, trackCurveX } from './levelData';
import { makeBody } from './motion';
import { SignShop } from './signs';
import type { WorldBatches } from './batches';
import type { BoxDef, RuntimeCollider, ZoneId } from './types';
import type { ScenicCollider } from './worldBuilder';
import { applyWorldBoxUVs } from './floorTextures';

type Alloy = THREE.MeshStandardMaterial;
type Surfaces = Record<ZoneId,Alloy>;
const pi=Math.PI;
const colors:Record<ZoneId,number>={foundry:0xff7524,spire:0x29cffe,void:0xffbd3a,reactor:0x27ffba,citadel:0xff2649};
const glow = (hex:number,n=2)=>new THREE.MeshBasicMaterial({color:new THREE.Color(hex).multiplyScalar(n)});
const light: Record<ZoneId,THREE.MeshBasicMaterial> = {
  foundry:glow(colors.foundry), spire:glow(colors.spire), void:glow(colors.void),
  reactor:glow(colors.reactor),citadel:glow(colors.citadel)
};
const cold=glow(0x95edff,2.1), amber=glow(0xffc967,2.2), hot=glow(0xff4920,3.8);
const trim = new THREE.MeshStandardMaterial({color:0x515762,metalness:0.66,roughness:0.5});
const dark = new THREE.MeshStandardMaterial({color:0x171a20,metalness:0.35,roughness:0.88});

function solid(parent:THREE.Object3D,mat:THREE.Material,x:number,y:number,z:number,w:number,h:number,d:number,shadow=false) {
  const geo=new THREE.BoxGeometry(w,h,d);
  if ((mat as Alloy).map) applyWorldBoxUVs(geo,w,h,d,7.2,7.2,4.05,4.05);
  const mesh=new THREE.Mesh(geo,mat);
  mesh.position.set(x,y,z);
  mesh.castShadow=shadow; mesh.receiveShadow=shadow;
  parent.add(mesh);
  return mesh;
}

function cylinder(parent:THREE.Object3D,mat:THREE.Material,x:number,y:number,z:number,r:number,len:number,axis:'x'|'y'|'z'='y',sides=12) {
  const geo=new THREE.CylinderGeometry(r,r,len,sides);
  if ((mat as Alloy).map) {
    const uv=geo.attributes.uv;
    const normal=geo.attributes.normal;
    for(let i=0;i<uv.count;i++){
      if (Math.abs(normal.getY(i))<0.01)uv.setXY(i,uv.getY(i)*len/5.4,uv.getX(i)*Math.max(1,Math.round(r*1.4)));
    }
  }
  const mesh=new THREE.Mesh(geo,mat);
  mesh.position.set(x,y,z);
  if(axis==='x')mesh.rotation.z=pi/2;
  if(axis==='z')mesh.rotation.x=pi/2;
  parent.add(mesh);
  return mesh;
}

const warningByZ:Record<number,string>={
  41:'DISPARA',82:'ESPERA',123:'DESLÍZATE',136:'DESLÍZATE',164:'PRENSA',194:'PELIGRO',204:'DOBLE CIERRE',
  306:'DISPARA',369:'ESPERA',378:'ESPERA',454:'PRENSA',510:'DESLÍZATE',517:'SALTA',568:'DISPARA',608:'PELIGRO',
};

export function dressCollider(mesh:THREE.Mesh, b:BoxDef, signs:SignShop, hazard:THREE.Material) {
  const {w,h,d,zone}=b;
  const s=Math.round(-b.z);
  if (b.kind==='destructible') {
    signs.mount(mesh,'reticle',0,0,d/2+0.015,6.2,1.7);
    for (const dir of [-1,1]) {
      solid(mesh,hot,dir*(w/2-0.14),0,d/2+0.025,0.075,h-0.3,0.06);
    }
  }
  if (b.detail==='beam') {
    signs.mount(mesh,warningByZ[s]??'PELIGRO',0,0,d/2+0.1,4.5,1.07);
    for (const dir of [-1,1]) {
      solid(mesh,light[zone],dir*w*0.36,0,d/2+0.05,w*0.21,0.107,0.11);
    }
  }
  if (b.detail==='post') {
    solid(mesh,trim,0,0,d/2+0.045,w*0.78,h,0.09);
    solid(mesh,light[zone],0,0,d/2+0.1,0.085,h*0.62,0.05);
    for (const dir of [-1,1]) {
      solid(mesh,hazard,0,dir*(h/2-0.48),0,w+0.07,0.78,d+0.15);
    }
  }
  if (b.detail==='rail') {
    solid(mesh,hazard,0,0,0,w+0.04,h+0.04,d+0.02);
    for(let i=0;i<5;i++)solid(mesh,cold,0,h/2+0.035,(i-2)*3.6,w*0.76,0.055,1.5);
  }
  if (b.kind==='crusher') {
    for(const dir of [-1,1]){
      solid(mesh,hot,dir*(w/2-0.15),0,d/2+0.04,0.12,h-0.25,0.12);
      solid(mesh,hazard,0,dir*(h/2-0.33),d/2+0.02,w-0.4,0.53,0.08);
    }
    solid(mesh,trim,0,h/2+0.54,0,1.4,1.1,0.8);
  }
  if(b.detail!=='deck' || b.kind==='bridge')return;
  const y=h/2;
  const end=b.z-d/2;
  const jump=!LEVEL_BOXES.some(other=>other!==b && other.detail==='deck' && Math.abs(other.z+other.d/2-end)<0.04 &&
    Math.abs(b.x-other.x)<w/2+other.w/2) && -end<655;
  const isLauncher=[55,156,170,327,438,592,614].includes(Math.round(-end));
  // The yellow lip is on the safe, take-off side. Cyan lamps face the incoming player.
  if(jump && !isLauncher) {
    const n=Math.max(1,Math.round(w/3.2));
    for(let i=0;i<n;i++)signs.mount(mesh,'caution',(i+0.5)*w/n-w/2,y+0.014,-d/2+0.28,w/n,0.54,-pi/2);
    signs.mount(mesh,'arrow',0,y+0.02,-d/2+1.38,Math.min(w*0.65,3.4),1.08,-pi/2);
  }
  for(const dir of [-1,1]) {
    solid(mesh,trim,dir*(w/2-0.14),y+0.017,0,0.25,0.046,d-0.1);
    const m=b.kind==='moving'?cold:light[zone];
    for (let a=0;a<Math.ceil(d/3.2);a++) {
      const pitch=d/Math.ceil(d/3.2);
      solid(mesh,m,dir*(w/2-0.14),y+0.053,(a+0.5)*pitch-d/2,0.065,0.032,pitch*0.57);
    }
    solid(mesh,cold,dir*(w/2-0.56),y-0.21,d/2+0.09,0.85,0.12,0.055);
    solid(mesh,trim,dir*(w/2-0.3),-h/2+0.11,0,0.57,0.24,d+0.06);
  }
  if(b.kind==='moving') {
    for(const dir of [-1,1]){
      solid(mesh,trim,dir*(w/2-0.8),-h/2-0.19,0,1.04,0.5,d*0.7);
      solid(mesh,cold,dir*(w/2-0.8),-h/2-0.45,0,0.55,0.08,d*0.6);
    }
  }
  if(-b.z<6) {
    signs.mount(mesh,'SALTA',0,y+0.017,-d/2+3.48,3.72,1.16,-pi/2);
  }
}

interface FactoryOptions {
  batches:WorldBatches;
  colliders: RuntimeCollider[];
  scenic:ScenicCollider[];
  walls:Surfaces;
  pipeTextures:[THREE.Texture,THREE.Texture];
  logo:THREE.Texture;
  signs:SignShop;
  hazard:THREE.Material;
}

/** All playable lanes and surrounding structures use the same station coordinates.
 * Each bay has footings, bolted collars, braces and a connected service line.
 */
export function buildFactory({batches,colliders,scenic,walls,pipeTextures,logo,signs,hazard}:FactoryOptions) {
  const rotors:{x:number;y:number;z:number;speed:number}[]=[];
  const vents:{x:number;y:number;z:number;hot:boolean;scale:number}[]=[];
  const parent=batches.fixed;
  trim.map=pipeTextures[1];
  const pipes=pipeTextures.map(t=>new THREE.MeshStandardMaterial({map:t,metalness:0.72,roughness:0.46}));
  const logoMat=new THREE.MeshBasicMaterial({map:logo,alphaTest:0.49,color:0xcececb});
  let seed=631;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const base=(s:number)=> {
    for(let i=1;i<LEVEL_PORTALS.length;i++) {
      const a=LEVEL_PORTALS[i-1], b=LEVEL_PORTALS[i];
      if(s<=-b.z) return {zone:a.targetZone,y:THREE.MathUtils.lerp(a.y,b.y,Math.max(0,(s+a.z)/(a.z-b.z)))};
    }
    return {zone:'citadel' as ZoneId,y:41.2};
  };
  const block=(mat:THREE.Material,x:number,y:number,z:number,w:number,h:number,d:number,zone:ZoneId,casts=true)=>{
    const mesh = solid(parent,mat,x,y,z,w,h,d,casts);
    colliders.push({...makeBody({x,y,z,w,h,d,zone,detail:'pylon'},colliders.length),mesh});
    return mesh;
  };
  for (const box of LEVEL_BOXES) {
    if(box.detail!=='deck'||box.kind!=='solid')continue;
    const {x,y,z,w,h,d,zone}=box;
    const height=y-h/2+7.3;
    if (zone==='void' && d<9)continue;
    const tierWidth = Math.min(4.8,w*0.61);
    const tierDepth = Math.min(4.4,d*0.7);
    block(walls[zone],x,-7.3+height/2,z,tierWidth,height,tierDepth,zone,false);
    solid(parent,trim,x,y-h/2-0.37,z,w*0.91,0.66,d*0.82);
    for(const side of [-1,1]) {
      solid(parent,light[zone],x+side*(tierWidth/2-0.2),y-h/2-1.82,z+tierDepth/2+0.03,0.095,2.3,0.09);
      const r=solid(parent,trim,x+side*w*0.27,y-h/2-1.1,z,0.46,w*0.4,0.48);
      r.rotation.z=side*-0.85;
    }
  }
  // Asymmetric refinery skyline and distant silhouette hide the edge of the magma plane.
  for(let s=-30;s<705;s+=10) {
    const {y,zone}=base(s);
    for(const side of [-1,1]) {
      const x=trackCurveX(-s)+side*(31+rand()*39);
      const z=-s+rand()*6;
      const h=y+18+rand()**2*45;
      const w=8+rand()*15,d=9+rand()*16;
      solid(parent,walls[zone],x,h/2-8,z,w,h,d);
      solid(parent,dark,x,h-8,z,w+1.6,1.2,d+1.4);
      const stacks=1+Math.floor(rand()*3);
      for(let j=0;j<stacks;j++){
        const len=rand()*13+2, rad=0.58+rand()*1.25;
        const tx=x+(j-(stacks-1)*0.5)*3.8;
        cylinder(parent,trim,tx,h-8+len/2,z,rad,len,'y',8);
        cylinder(parent,hot,tx,h-8+len-0.6,z,rad+0.06,0.23,'y',8);
      }
      for(let j=0;j<5;j++) {
        const yy=h-11-j*2.6;
        solid(parent,rand()<0.55?light[zone]:dark,x-side*(w/2+0.025),yy,z,0.07,0.3,d*0.5);
      }
    }
  }
  for(const s of [-24,678])for(let k=-5;k<=5;k++) {
    const {zone,y}=base(s);
    const h=26+y+rand()*28;
    solid(parent,walls[zone],k*11,h/2-9,-s,11,h,12);
  }

  for(let s=0;s<=660;s+=18){
    const {y,zone}=base(s);
    const x=trackCurveX(-s),z=-s;
    const i=s/18;
    const span=zone==='void'?18:zone==='reactor'?15:13.8;
    const metal=walls[zone],lamp=light[zone];
    for(const side of [-1,1]) {
      const tx=x+side*span;
      const high=y+11+(i%3===0?6:1)+rand()*6;
      const wide=zone==='spire'?6:4.8;
      block(metal,tx,(high-8)*0.5,z,wide,high+8,6.2,zone);
      // Belt, front plate, illuminated stripe and cross-station pipe on each side.
      for(const up of [-1.2,4.8,10.4]){
        solid(parent,trim,tx,y+up,z,wide+0.6,0.68,6.7);
        solid(parent,lamp,tx-side*(wide*0.5+0.32),y+up,z,0.09,0.13,5.6);
      }
      solid(parent,dark,tx-side*(wide/2+0.04),y+2.2,z,0.25,4.54,4);
      for(let k=-3;k<=3;k++) {
        solid(parent,k%3===0?lamp:trim,tx-side*(wide/2+0.23),y+2.2+k*0.54,z,0.2,0.18,3.7);
      }
      solid(parent,lamp,tx+side*(wide/2-0.44),y+5,z+3.14,0.105,10.9,0.08);
      if(zone==='foundry'||zone==='citadel'){
        cylinder(parent,pipes[i%2],tx,high+2.4,z,1.67,5.2);
        for(const yy of [high+2.8,high+4.85])cylinder(parent,trim,tx,yy,z,1.85,0.38);
        cylinder(parent,hot,tx,high+4.52,z,1.76,0.22);
      }else if(zone==='reactor'){
        cylinder(parent,trim,tx,high+2,z,1.98,5.2);
        for(let j=0;j<5;j++)cylinder(parent,lamp,tx,high+j*0.82,z,2.07,0.27);
      }
      const face=z+3.13;
      if(zone==='foundry'||zone==='reactor'){
        const cy=y+2.88;
        cylinder(parent,dark,tx,cy,face,2.19,0.39,'z',24);
        cylinder(parent,zone==='foundry'?amber:lamp,tx,cy,face+0.22,1.76,0.05,'z',24);
        for(const radius of [0.6,1.26,1.84]){
          const rim=new THREE.Mesh(new THREE.TorusGeometry(radius,0.063,5,24),trim);
          rim.position.set(tx,cy,face+0.65);parent.add(rim);
        }
        for(let k=0;k<3;k++){
          const grill=solid(parent,trim,tx,cy,face+0.7,0.08,3.85,0.10);
          grill.rotation.z=k*pi/3;
        }
        cylinder(parent,trim,tx,cy,face+0.54,0.39,0.57,'z',12);
        cylinder(parent,lamp,tx,cy,face+0.86,0.15,0.04,'z',10);
        rotors.push({x:tx,y:cy,z:face+0.43,speed:(1.24+0.45*(i%4))*side});
        vents.push({x:tx,y:high+4.9,z,scale:1.67,hot:zone==='foundry'});
      }
      if((i+side)%2!==0 && zone!=='void'){
        const vx=tx-side*(wide/2+0.88);
        cylinder(parent,pipes[1],vx,y-2.75,z+0.6,0.39,5.8);
        cylinder(parent,trim,vx,y+0.26,z+0.6,0.57,0.48);
        cylinder(parent,lamp,vx,y+0.5,z+0.6,0.52,0.085);
        vents.push({x:vx,y:y+0.49,z:z+0.6,hot:false,scale:1.36});
      }
      if(zone==='spire'){
        const cy=y+3.6;
        for(const dir of [-1,1]){
          const railX=tx+dir*1.92;
          solid(parent,trim,railX,cy,face,0.32,17.1,0.32);
          solid(parent,lamp,railX,cy,face+0.19,0.12,17,0.08);
          for(let k=0;k<4;k++){
            const fin=solid(parent,trim,tx+dir*0.93,cy-5.1+k*3.2,face+0.15,0.38,2.87,0.56);
            fin.rotation.z=dir*0.83;
          }
        }
      }else if(zone==='void'){
        const obelisk=solid(parent,metal,tx+side*6.9,y+4,z-5,2.8,19,2.6);
        obelisk.rotation.z=side*0.32;
        const line=solid(parent,lamp,tx+side*6.9,y+4,z-3.62,0.17,19.2,0.12);
        line.rotation.z=obelisk.rotation.z;
        for(let k=0;k<3;k++){
          const cap=solid(parent,trim,tx+side*6.9-side*(k-1)*2.42,y+4+(k-1)*7.28,z-5,3.2,0.6,3.2);
          cap.rotation.z=obelisk.rotation.z;
        }
      }else if(zone==='reactor'){
        const tankX=tx+side*3.43;
        cylinder(parent,pipes[1],tankX,y+2,z+3,1.32,16);
        for(let k=0;k<7;k++){
          cylinder(parent,trim,tankX,y-5+k*2.3,z+3,1.61,0.62);
          cylinder(parent,lamp,tankX,y-4.65+k*2.3,z+3,1.47,0.14);
        }
      }else if(zone==='citadel'){
        // Decommissioned siege emplacements face the sky, away from the playable lane.
        if((i+Number(side>0))%2===0){
          const yy=y+8.7;
          solid(parent,metal,tx,yy,face+0.7,4.25,2.33,3.5);
          solid(parent,hazard,tx,yy-0.96,face+2.46,3.97,0.34,0.08);
          for(const dir of [-1,1]){
            const muzzle=tx+dir*0.88;
            const cannon=cylinder(parent,pipes[1],muzzle,yy+0.96,face+4.72,0.42,6.12,'z');
            cannon.rotation.x=pi/2-0.32;
            for(const off of [0.85,2.87]){
              const ring=cylinder(parent,trim,muzzle,yy+0.96+off*Math.sin(.32),face+4.72+off*Math.cos(.32),0.55,0.48,'z');
              ring.rotation.x=cannon.rotation.x;
            }
            const opening=cylinder(parent,dark,muzzle,yy+1.95,face+7.69,0.36,0.13,'z');
            opening.rotation.x=cannon.rotation.x;
          }
        }
        for(let k=0;k<3;k++){
          solid(parent,dark,tx,y+1.4+k*1.05,face,3.94,0.8,0.29);
          solid(parent,lamp,tx,y+1.4+k*1.05,face+0.18,2.68,0.18,0.11);
        }
      }
      if (i%2===0) {
        const fascia=new THREE.Mesh(new THREE.PlaneGeometry(wide*0.88,wide*0.18),logoMat);
        fascia.position.set(tx,y+6.5,z+3.12);parent.add(fascia);
      }
      if(s<660) {
        const next=base(s+18);
        const nx=trackCurveX(-s-18)+side*(next.zone==='void'?18:next.zone==='reactor'?15:13.8);
        for(const offset of [0,1.56]) {
          const a=new THREE.Vector3(tx,y+5.78+offset,z);
          const b=new THREE.Vector3(nx,next.y+5.78+offset,z-18);
          const r=offset?0.28:0.72;
          const mid=a.clone().lerp(b,0.5);
          const dir=b.clone().sub(a).normalize();
          const pipe=cylinder(parent,pipes[offset?1:0],mid.x,mid.y,mid.z,r,a.distanceTo(b));
          pipe.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);
          for(const t of [0.21,0.5,0.79]) {
            const loc=a.clone().lerp(b,t);
            const collar=cylinder(parent,trim,loc.x,loc.y,loc.z,r*1.2,0.23);
            collar.quaternion.copy(pipe.quaternion);
          }
          scenic.push({shape:'capsule',ax:a.x,ay:a.y,az:a.z,bx:b.x,by:b.y,bz:b.z,radius:r});
        }
      }
      if ((i+Number(side>0))%3!==0) {
        const fx=tx+side*6.3;
        const edge=y+6+rand()*11;
        block(metal,fx,(edge-8)/2,z-7,7.2,edge+8,14,zone,false);
        for (let j=0;j<4;j++) {
          solid(parent,dark,fx-side*3.68,edge-1.7-j*2.2,z-7,0.2,1.22,12.7);
          solid(parent,j===1?lamp:trim,fx-side*3.82,edge-1.7-j*2.2,z-7,0.16,0.42,12.4);
        }
      }
    }
    if(i%3===1 || i===0) {
      const sy=y+10.8;
      block(metal,x,sy,z,span*2+2,1.57,2.6,zone);
      solid(parent,trim,x,sy+0.85,z,span*2+2.4,0.33,3.1);
      solid(parent,trim,x,sy-0.89,z,span*2+2.4,0.37,3.1);
      for (const side of [-1,1]){
        const brace=solid(parent,trim,x+side*(span-4.65),sy-2.55,z,0.63,7.1,1.24);
        brace.rotation.z=side*0.84;
        for(let j=0;j<3;j++)solid(parent,lamp,x+side*(4.35+j*2.4),sy-0.41,z+1.34,1.9,0.15,0.09);
      }
      solid(parent,dark,x,sy,z+1.35,7.44,2.04,0.3);
      signs.mount(parent,zone,x,sy,z+1.51,7.18,1.8);
    }
    if(zone==='void'||(zone==='reactor'&&i%3===1)||(zone==='citadel'&&s>=620)){
      const hoop=new THREE.Mesh(new THREE.TorusGeometry(span-0.6,0.32,7,40),trim);
      hoop.position.set(x,y+0.5,z);parent.add(hoop);
      const rim=new THREE.Mesh(new THREE.TorusGeometry(span-0.88,0.095,6,40),lamp);
      rim.position.set(x,y+0.5,z+0.16);parent.add(rim);
    }
  }
  // Heavy blast door behind the first spawn and the terminal.
  for (const [s,zone,y] of [[-3.55,'foundry',0],[660.5,'citadel',41.2]] as const){
    block(walls[zone],trackCurveX(-s),y+3,-s,23,10,1,zone);
  }
  for (const c of LEVEL_BOXES) {
    if (c.kind!=='bridge')continue;
    signs.mount(parent,'PUENTE',c.x,c.y+c.h/2+0.016,c.z+c.d/2+1.16,3.2,1.02,-pi/2);
  }
  // The amber core is deliberately visible from the last jump. Its bulkheads
  // sit behind the checkpoint and the vertical pylons cover only the side bays.
  const end=LEVEL_PORTALS[LEVEL_PORTALS.length-1];
  const {x,y,z}=end;
  const cy=y+2.82;
  const rear=z-2.3;
  block(walls.citadel,x,y+6,z-4.1,23,17,3,'citadel',false);
  const halo=(radius:number,width:number,mat:THREE.Material,offset:number)=>{
    const ring=new THREE.Mesh(new THREE.TorusGeometry(radius,width,6,56),mat);
    ring.position.set(x,cy,rear+offset);parent.add(ring);
  };
  halo(5.34,.67,dark,.11);
  halo(5.81,.31,trim,.46);
  halo(5.71,.082,amber,.79);
  halo(4.32,.36,trim,.35);
  halo(4.11,.083,hot,.61);
  for(let i=0;i<28;i++){
    const a=i*pi/14,dx=Math.sin(a),dy=Math.cos(a);
    if(cy+dy*5.4<y-.1)continue;
    const arm=solid(parent,trim,x+dx*5.31,cy+dy*5.31,rear+.32,.86,2.8,.71);
    arm.rotation.z=-a;
    const cap=solid(parent,i%2===0?amber:hot,x+dx*6.28,cy+dy*6.28,rear+.72,.55,.2,.08);
    cap.rotation.z=-a;
    const rib=solid(parent,dark,x+dx*4.24,cy+dy*4.24,rear+.82,.44,.72,.25);
    rib.rotation.z=-a;
  }
  const rotor=new THREE.InstancedMesh(new THREE.TorusGeometry(5.09,.092,6,10,pi/9),amber,12);
  rotor.name='Anillo de confinamiento';
  const m=new THREE.Matrix4();
  for(let i=0;i<12;i++)rotor.setMatrixAt(i,m.makeRotationZ(i*pi/6));
  rotor.position.set(x,cy,rear+.95);batches.addMoving(rotor);
  for(const side of [-1,1]){
    const bx=x+side*7.45;
    block(walls.citadel,bx,y+5.9,z-2.15,2.82,11.8,5.2,'citadel');
    for(const r of [-1,1]){
      solid(parent,trim,bx+r*1.24,y+5.9,z+.57,.24,11.8,.35);
      solid(parent,light.citadel,bx+r*1.16,y+6.5,z+.77,.083,10.45,.08);
    }
    solid(parent,dark,bx,y+5.83,z+.54,1.92,10.94,.15);
    for(let i=0;i<13;i++){
      const slat=solid(parent,pipes[0],bx,y+1.38+i*.7,z+.68,1.83,.51,.39);
      slat.rotation.x=-.25;
      solid(parent,i%3===0?amber:light.citadel,bx,y+1.09+i*.7,z+.72,1.58,.141,.17);
    }
    for(const h of [1.2,10.9])solid(parent,hazard,bx,y+h,z+.91,2.69,.51,.26);
    vents.push({x:bx,y:y+1.5,z:z+1.1,hot:true,scale:1.25});
    for(let i=0;i<12;i++){
      solid(parent,i%3===2?amber:trim,x+side*2.68,y+.011,z+2.6+i*1.92,.105,.02,1.36);
    }
    for(let j=0;j<4;j++){
      const start=x+side*3.36;
      const pz=z+3.55+j*4.04;
      const stripe=solid(parent,amber,start,y+.012,pz,.14,.02,1.12);
      stripe.rotation.y=side*.69;
    }
  }
  block(trim,x,y+6.49,z-.18,6.21,1.49,1.23,'citadel',false);
  signs.mount(parent,'NÚCLEO',x,y+6.49,z+.45,5.94,1.4);
  signs.mount(parent,'META',x,y+.013,z+5.0,4.2,1.29,-pi/2);
  signs.mount(parent,'arrow',x,y+.013,z+8.8,3.15,.94,-pi/2);
  return {rotors,vents,rotor};
}
