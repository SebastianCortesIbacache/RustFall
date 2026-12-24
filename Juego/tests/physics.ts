import assert from 'node:assert/strict';
import { CollisionGrid, pipeBody, RunnerMotor, STEP, makeBody, advanceBody, touches, type Body } from '../src/motion';
import { RUNNERS, ZONE_START_CHECKPOINT } from '../src/config';
import { LEVEL_BOXES, LEVEL_JUMP_PADS, LEVEL_PORTALS, LEVEL_SWITCHES, LEVEL_ENEMIES, LEVEL_PICKUPS } from '../src/levelData';

const controls = {forward:1,right:0,yaw:0,crouch:false,jumpHeld:false};
const all = LEVEL_BOXES.map(makeBody);
const staticDecks = all.filter(c=>c.kind==='solid' && c.detail==='deck');
const supported = (x:number,y:number,z:number)=>staticDecks.find(c=>Math.abs(c.cy+c.h/2-y)<0.04 && touches(x,z,c,0.1));
function floor(x=0,z=0,top=0,w=20,d=60): Body {
  return makeBody({x,y:top-0.5,z,w,h:1,d,zone:'foundry'},0);
}
function tick(m:RunnerMotor, bodies:Body[], cfg=RUNNERS.wuschelkopf, input=controls, t=0) {
  for(const b of bodies) if(b.moveAxis || b.pulsePeriod)advanceBody(b,t,STEP);
  m.step(STEP,cfg,input,bodies,LEVEL_JUMP_PADS);
}
const checks:string[]=[];
function check(condition:unknown, text:string) {
  if (!condition) checks.push(text);
}
assert.equal(new Set(all.map(c=>c.id)).size, all.length);
assert.equal(LEVEL_PORTALS.length,16);
for (const [i,p] of LEVEL_PORTALS.entries()) {
  assert.equal(i,p.checkpointIndex);
  check(supported(p.x,p.y,p.z),'Checkpoint sin apoyo '+i);
  check(!all.some(c=>c.active && c.cy+c.h/2>p.y+0.24 && c.cy-c.h/2<p.y+1.75 && touches(p.x,p.z,c,0.55)), 'Aparición obstruida '+i);
}
for (const [k,i] of Object.entries(ZONE_START_CHECKPOINT))assert.equal(LEVEL_PORTALS[i].targetZone,k);
for(const sw of LEVEL_SWITCHES)check(all.some(b=>b.triggerId===sw.triggerId),sw.id+' sin mecanismo');
for(const p of [...LEVEL_PICKUPS,...LEVEL_ENEMIES.filter(e=>e.type!=='enforcer')])check(supported(p.x,p.y,p.z),p.id+' sin suelo');
for(const b of all.filter(b=>b.kind==='bridge'||b.triggerId))check(LEVEL_SWITCHES.some(sw=>sw.triggerId===b.triggerId),b.id+' sin interruptor');

const idle={...controls,forward:0};
let landings=0;
for(const cfg of Object.values(RUNNERS)){
  const m=new RunnerMotor();
  const ground=floor();
  m.reset(0,0,12);
  for(let i=0;i<120;i++)tick(m,[ground],cfg);
  assert(Math.abs(Math.hypot(m.vx,m.vz)-cfg.moveSpeed)<0.001);
  m.jump();
  const z0=m.z;
  let apex=0;
  for(let i=0;i<200;i++){
    tick(m,[ground],cfg);
    apex=Math.max(apex,m.y);
    if(m.grounded)break;
  }
  check(m.grounded&&apex>1.85&&z0-m.z>7.8,cfg.id+' salto '+apex+' / '+(z0-m.z));
  console.log(cfg.name+' · '+cfg.moveSpeed+' u/s · salto '+(z0-m.z).toFixed(2)+' m · altura '+apex.toFixed(2)+' m');
  m.reset(0,0,5); m.jump();
  tick(m,[ground],cfg,{...controls,crouch:true});
  assert.equal(m.events.dash,cfg.canSlideJump);
  m.reset(0,0,2);
  const platform=floor(0,4,0,14,8);
  m.vz=-cfg.moveSpeed;
  while(m.grounded)tick(m,[platform],cfg);
  for(let i=0;i<7;i++)tick(m,[platform],cfg);
  m.jump();tick(m,[platform],cfg);
  assert(m.events.jump,'Coyote time');
  m.jump();tick(m,[platform],cfg);
  assert(!m.events.jump,'Sin salto doble al pulsar de nuevo');
  m.reset(0,0.4,0);m.grounded=false;m.vy=-6;m.jump();
  for(let i=0;i<12;i++)tick(m,[ground],cfg,idle);
  assert(m.vy>0,'Salto en búfer');
  for (const pad of LEVEL_JUMP_PADS) {
    for (const side of [-1.05,0,1.05]) {
      for(const forward of [0,1]){
        const boxes=LEVEL_BOXES.map(makeBody);
        m.reset(pad.x+side,pad.y-0.02,pad.z+1.2);
        let launched=false,landed=false;
        for(let i=0;i<300;i++){
          tick(m,boxes,cfg,{...controls,forward},i*STEP);
          if(m.events.pad)launched=true;
          if(m.grounded&&launched){
            const d=Math.hypot(m.x-pad.targetX,m.z-pad.targetZ);
            check(m.support?.detail==='deck' && Math.abs(m.y-pad.targetY)<0.05 && d<3.3,
              [cfg.id,pad.z,side,forward,'destino',m.x,m.y,m.z,'distancia',d].join(' '));
            landed=true;landings++;break;
          }
          if(i>1&&!launched)break;
        }
        check(launched && landed, cfg.id+' propulsor '+pad.z+' fallo '+[side,forward]);
      }
    }
  }
}
for(const axis of ['x','y','z'] as const){
  const c=floor(0,0,2,6,6); c.kind='moving'; c.moveAxis=axis;c.moveAmp=2;c.moveSpeed=2.4;
  const m=new RunnerMotor();m.reset(0,2,0);
  for(let i=0;i<1800;i++){
    tick(m,[c],RUNNERS.ospen,idle,i*STEP);
    assert(m.grounded && Math.abs(m.y-c.cy-0.5)<0.0001 && Math.abs(m.x-c.cx)<0.0001 && Math.abs(m.z-c.cz)<0.0001,'Arrastre '+axis);
  }
}
// Starting just above a lift's old position used to trigger its side solver.
{
  const c=floor(0,0,1.98,6,6);
  c.kind='moving';c.moveAxis='y';c.moveAmp=1;c.moveSpeed=2.4;
  const m=new RunnerMotor();m.reset(0,1.985,0);m.detach();m.vy=-2;
  tick(m,[c],RUNNERS.crisnow,idle,STEP);
  assert(m.grounded && m.support===c && m.x===0 && m.z===0 && Math.abs(m.y-(c.cy+0.5))<1e-5,'Recepción sobre montacargas ascendente');
}
// The four zone entrances must leave enough room to reach a normal jump speed.
for(const i of [3,6,9,12]){
  const p=LEVEL_PORTALS[i];
  const deck=supported(p.x,p.y,p.z-2.05)!;
  const edge=deck.cz-deck.d/2;
  const next=staticDecks.find(d=>Math.abs(d.cz+d.d/2-edge)<0.02 && Math.abs(d.cx-p.x)<d.w*0.5);
  assert(p.z-2.05-edge>=5.75||next,'Carrera inicial demasiado corta en '+p.targetZone);
}
{
  const rail=pipeBody({ax:0,ay:1.0,az:0,bx:0,by:1.0,bz:-18,radius:0.72},77);
  const m=new RunnerMotor();m.reset(0,4,-7);m.detach();
  for(let i=0;i<120;i++)m.step(STEP,RUNNERS.crisnow,idle,[rail],[]);
  assert(m.grounded&&Math.abs(m.y-1.72)<0.001,'Se puede caer sobre un tubo');
  const deck=floor(0,-8,0);
  m.reset(-2,0,-8);
  for(let i=0;i<70;i++)m.step(STEP,RUNNERS.ospen,{...idle,right:1},[rail,deck],[]);
  assert(m.x<=-1.119&&m.x>=-1.13,'Tope lateral de la tubería');
  const grid=new CollisionGrid([...all,rail]);
  for(let z=-665;z<7;z+=0.35){
    const near=grid.at(z);
    for(const c of all){
      if(Math.abs(c.bz-z)<=c.d/2+1)assert(near.includes(c),'Falta '+c.id+' en sector '+z);
    }
    if(z>=-18&&z<=0)assert(near.includes(rail),'Falta la tubería en sector '+z);
  }
}
const gate = floor(0,0,2.24,10,0.3);gate.kind='laser';
const m=new RunnerMotor(), ground=floor();
m.reset(0,0,1.6);
m.vz=-116;
for(let i=0;i<4;i++)tick(m,[gate,ground]);
assert(m.z>0.54 && m.z<0.56 && m.vz===0,'Pared fina a alta velocidad');
m.reset(0,0,2);
for(let i=0;i<60;i++)tick(m,[gate,ground],RUNNERS.wuschelkopf,{...controls,crouch:true});
assert(m.z<-1,'Deslizamiento bajo el túnel');
m.reset(0,0,0);m.sliding=true;
tick(m,[gate,ground],RUNNERS.wuschelkopf,idle);
assert(m.sliding && m.x===0,'Sin levantarse dentro de un obstáculo');
assert(m.eyeLimit(1.54)<gate.cy-gate.h/2-.12,'Cámara por debajo del túnel');
const ceiling=floor(0,0,3.2,8,8);
m.reset(0,0,0);m.jump();
let maxHeight=0;
for(let i=0;i<80;i++){tick(m,[ground,ceiling],RUNNERS.wuschelkopf,idle); maxHeight=Math.max(maxHeight,m.y)}
assert(Math.abs(maxHeight-0.45)<0.0001 && m.grounded,'Techo sin penetración');
console.log(landings+' aterrizajes, '+all.length+' cajas, '+LEVEL_PORTALS.length+' puntos de control.');
if(checks.length){console.error(checks.join('\n'));process.exitCode=1}
else console.log('Física y recorrido correctos.');
