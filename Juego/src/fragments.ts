import * as THREE from 'three';
import type {RuntimeCollider} from './types';

const ROWS=5, COLS=11, NUM=ROWS*COLS;
const random=(n:number)=>{const x=Math.sin(23.73*n+32.11)*26241.82;return x-Math.floor(x)};

/** One reusable batch of chunks, with the same finish as the breakable armour.
 * Debris is cosmetic. The opening is traversable on the exact tick of the break.
 */
export class WallFragments {
  private debris:THREE.InstancedMesh;
  private dummy=new THREE.Object3D();
  private state=Array.from({length:NUM},()=>({
    pos:new THREE.Vector3(),vel:new THREE.Vector3(),spin:new THREE.Vector3(),
    size:new THREE.Vector3(),life:0,bounced:false
  }));
  private age=0;
  private floor=0;

  constructor(scene:THREE.Scene,wall:RuntimeCollider){
    const geometry=new THREE.BoxGeometry(1,1,1);
    const uv=geometry.getAttribute('uv');
    const vertices=geometry.getAttribute('position');
    // Slanted, torn plate fragments. Coplanar corners keep the edges closed.
    for(let i=0;i<uv.count;i++){
      const x=vertices.getX(i), y=vertices.getY(i),z=vertices.getZ(i);
      vertices.setXYZ(i,x*(1-.52*y) +.22*y-.08*z,y*(1+.41*x)+.09*z,z*(1+.36*x)+.17*x*y);
      uv.setXY(i,0.12+uv.getX(i)*.245,.37+uv.getY(i)*.248);
    }
    vertices.needsUpdate=true;
    geometry.computeVertexNormals();
    const material=(wall.mesh as THREE.Mesh<THREE.BoxGeometry,THREE.MeshStandardMaterial>).material.clone();
    material.emissive.setHex(0xff6719);
    material.metalness=.5;
    material.roughness=.58;
    material.emissiveIntensity=0;
    const debris=this.debris=new THREE.InstancedMesh(geometry,material,NUM);
    debris.name='Fragmentos del blindaje';
    debris.frustumCulled=false;
    debris.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    debris.visible=false;
    const tint=new THREE.Color();
    for(let i=0;i<NUM;i++)debris.setColorAt(i,tint.setScalar(.4+random(i+71)*.79));
    scene.add(debris);
  }

  burst(wall:RuntimeCollider,cameraZ:number,reducedMotion:boolean){
    this.age=0;
    this.floor=wall.cy-wall.h*.5;
    const w=wall.w/COLS,h=wall.h/ROWS,d=wall.d;
    const impulse=reducedMotion?.45:1;
    const near=Math.abs(cameraZ-wall.cz)<5;
    const sign=Math.sign(cameraZ-wall.cz)||1;
    for(let i=0;i<NUM;i++){
      const part=this.state[i];
      const col=i%COLS-(COLS-1)*.5;
      const row=Math.floor(i/COLS)-(ROWS-1)*.5;
      const spread=Math.sign(col)||(i%2===0?1:-1);
      const force=Math.max(0,1-(col*col+row*row)/35);
      const a=random(i+9),b=random(i+100),c=random(i+190);
      part.pos.set(wall.cx+(col+a*.34-.17)*w,wall.cy+(row+.29*c-.145)*h,wall.cz);
      part.vel.set(
        spread*(1.8+3*a+force*5.2),
        1+3.7*b+row*.7,
        sign*(near?-1.3-b*4:(c-.67)*8)
      ).multiplyScalar(impulse);
      part.spin.set((b-.5)*16,(c-.5)*13,(a-.5)*14).multiplyScalar(impulse);
      part.size.set(w*(.29+.66*c),h*(.36+.58*a),d*(.1+b*.32));
      part.life=(.67+.5*c)*(reducedMotion?.63:1);
      part.bounced=false;
    }
    this.debris.visible=true;
    this.update(0);
  }

  update(dt:number){
    const mesh=this.debris;
    if(!mesh.visible)return;
    const d=this.dummy;
    this.age+=dt;
    const t=this.age;
    (mesh.material as THREE.MeshStandardMaterial).emissiveIntensity=1.32*Math.exp(-t*31);
    let count=0;
    for(let i=0;i<NUM;i++){
      const part=this.state[i];
      if(t>=part.life)continue;
      const {pos,vel,spin,size}=part;
      const scale=1-THREE.MathUtils.smoothstep(t/part.life,.12,1);
      pos.addScaledVector(vel,dt);
      pos.y-=13.5*dt*dt;
      vel.y-=27*dt;
      const limit=this.floor+size.y*scale*.41;
      if(pos.y<limit&&vel.y<0){
        pos.y=limit;
        vel.y=part.bounced?0:-vel.y*.26;
        if(!part.bounced){vel.x*=.53;vel.z*=.53;part.bounced=true}
      }
      d.position.copy(pos);
      d.rotation.set(t*spin.x,t*spin.y,(i%4)*Math.PI*.5+t*spin.z);
      d.scale.copy(size).multiplyScalar(scale);
      d.updateMatrix();
      mesh.setMatrixAt(count++,d.matrix);
    }
    mesh.count=count;
    mesh.instanceMatrix.needsUpdate=true;
    if(!count)this.clear();
  }
  clear(){this.debris.visible=false;this.age=0;}
}
