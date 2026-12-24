import * as THREE from 'three';
import { ZONES } from './config';
import type { ZoneId } from './types';

const captions = ['SALTA','DESLÍZATE','DISPARA','PELIGRO','PROPULSOR','ESPERA','AVANZA','META','NÚCLEO','PRENSA','DOBLE CIERRE','PUENTE','SERVICIO'];
const sectors: Record<ZoneId,string> = {
  foundry:'FUNDICIÓN', spire:'AGUJA', void:'VACÍO', reactor:'REACTOR', citadel:'CIUDADELA'
};

/** One atlas for the painted warnings, route arrows and numbered gantry plates. */
export class SignShop {
  private slots=new Map<string,number>();
  private material: THREE.MeshBasicMaterial;
  private readonly canvas=document.createElement('canvas');

  constructor() {
    this.canvas.width=2048; this.canvas.height=1024;
    const c=this.canvas.getContext('2d')!;
    const tile = (key:string,draw:()=>void)=>{
      const index=this.slots.size; this.slots.set(key,index);
      c.save();
      c.translate((index%4)*512,Math.floor(index/4)*128);
      c.beginPath();c.rect(0,0,512,128);c.clip();
      draw(); c.restore();
    };
    const rect=(color:string,x:number,y:number,w:number,h:number)=>{
      c.fillStyle=color;c.fillRect(x,y,w,h);
    };
    const type=(name:string,px:number,x:number,y:number,color:string,max:number,align:CanvasTextAlign='left')=>{
      c.font='bold '+px+'px ChakraPetch, sans-serif';
      c.textBaseline='middle';c.textAlign=align;c.fillStyle=color;c.fillText(name,x,y,max);
    };
    const stripes=(color:string)=>{
      rect('#101318',0,0,512,128);
      c.fillStyle=color;
      for(let i=-100;i<660;i+=64) {
        c.beginPath();c.moveTo(i,0);c.lineTo(i+32,0);c.lineTo(i-30,128);c.lineTo(i-62,128);c.fill();
      }
    };
    const plate=(label:string,color:string)=>{
      stripes(color);rect('#14181c',35,0,442,128);
      rect(color,38,5,436,5);rect(color,38,118,436,5);
      type(label,73,256,68,'#fff5dd',395,'center');
    };
    for(const name of captions) tile(name,()=>plate(name,
      ['PRENSA','PELIGRO','ESPERA'].includes(name)?'#ff592d':
      ['PUENTE','PROPULSOR','AVANZA'].includes(name)?'#58ffff':'#ffbc27'));
    tile('caution',()=>stripes('#ffbb1f'));
    tile('arrow',()=>{
      c.fillStyle='#ffcf4f';
      for(const x of [48,204,360]) {
        c.beginPath();c.moveTo(x,122);c.lineTo(x+54,5);c.lineTo(x+108,122);
        c.lineTo(x+78,122);c.lineTo(x+54,71);c.lineTo(x+30,122);c.fill();
      }
    });
    tile('reticle',()=>{
      c.strokeStyle='#ffcc67';c.lineWidth=9;
      c.beginPath(); c.arc(256,64,40,0,Math.PI*2); c.stroke();
      rect('#ffcc67',185,60,52,8);rect('#ffcc67',275,60,52,8);
      rect('#ffcc67',252,0,8,46);rect('#ffcc67',252,82,8,46);
    });
    for(const key of Object.keys(sectors) as ZoneId[]) {
      tile(key,()=>{
        const z=ZONES[key];
        rect('#0b1014',0,0,512,128);
        rect(z.accentHex,4,4,128,120);
        rect(z.accentHex,139,116,368,7);
        type('0'+z.index,96,68,70,'#101519',110,'center');
        type('R U S T F A L L     /     S E C T O R',20,154,25,z.accentHex,335);
        type(sectors[key],68,153,79,'#f4f2de',340);
      });
    }
    // Slight distress in the paint. Seeded so it stays fixed on a given asset build.
    let seed=481;
    const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    c.globalCompositeOperation='source-atop';
    for(let i=0;i<56000;i++)rect('rgba(3,6,8,0.23)',rnd()*2048,rnd()*1024,rnd()*8,0.4+rnd()*1.6);
    const t=new THREE.CanvasTexture(this.canvas);
    t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8;
    this.material=new THREE.MeshBasicMaterial({map:t,color:new THREE.Color().setScalar(1.65),alphaTest:0.46,side:THREE.DoubleSide});
  }

  mount(parent: THREE.Object3D, name:string, x:number,y:number,z:number,w:number,h:number, tilt=0,yaw=0) {
    const slot=this.slots.get(name);
    if(slot===undefined)throw new Error('Señal desconocida '+name);
    const geo=new THREE.PlaneGeometry(w,h);
    const uv=geo.attributes.uv;
    for(let i=0;i<uv.count;i++) {
      uv.setXY(i,((slot%4)+0.005+uv.getX(i)*0.99)/4,1-(Math.floor(slot/4)+0.018+(1-uv.getY(i))*0.964)/8);
    }
    const plane=new THREE.Mesh(geo,this.material);
    plane.position.set(x,y,z);plane.rotation.order='YXZ';plane.rotation.set(tilt,yaw,0);parent.add(plane);
    return plane;
  }
}
