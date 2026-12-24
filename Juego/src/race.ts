import {loadState,saveState} from './platform';
import {ZONE_START_CHECKPOINT} from './config';
import type {RunnerId,ZoneId,RunMode} from './types';
import type {RunnerMotor} from './motion';

export interface PersonalBest {
  time:number;
  splits:number[];
}
export interface Results {
  mode: RunMode;
  zone: ZoneId;
  runner: RunnerId;
  elapsed:number;
  kills:number;
  deaths:number;
  restarts:number;
  previous:number;
  improved:boolean;
  valid:boolean;
}
export const MODES={
  campaign:{label:'Campaña',hint:'Desde la zona elegida hasta el núcleo de la Ciudadela.'},
  trial:{label:'Contrarreloj',hint:'Una zona con enemigos. Supera al fantasma de tu mejor carrera.'},
  practice:{label:'Práctica',hint:'Sin enemigos. Elige el tramo que quieras ensayar desde la pausa.'}
};
const key='rustfall_v2_times';
const traceKey='rustfall_v2_ghost_';
const hz=15;
export const sampleHz=hz;
const maxTime=600;
const maxValues=4*hz*maxTime;
const clamp16=(n:number)=>Math.min(32767,Math.max(-32768,Math.round(n)));

// At 15 Hz this stores two minutes of movement in 14.4 kB before base64.
// Coordinates have 2.5 cm resolution. Two flag bits encode the posture.
export class Trace {
  readonly data=new Int16Array(maxValues);
  length=0;
  add(x:number,y:number,z:number,yaw:number,ground:boolean,slide:boolean) {
    if(this.length>=maxValues)return;
    const i=this.length;
    this.data[i]=clamp16(x*40);
    this.data[i+1]=clamp16(y*40);
    this.data[i+2]=clamp16(z*40);
    this.data[i+3]=(Math.round(yaw*16384/(2*Math.PI))&16383)|(ground?16384:0)|(slide?32768:0);
    this.length+=4;
  }
  serialize(){
    const bytes=new Uint8Array(this.data.buffer,0,this.length*2);
    let out='';
    for(let i=0;i<bytes.length;i+=8192)out+=String.fromCharCode(...bytes.subarray(i,i+8192));
    return btoa(out);
  }
  static decode(encoded:string):Int16Array|null{
    if(!encoded||typeof encoded!=='string'||encoded.length>maxValues*3)return null;
    try {
      const bytes=atob(encoded);
      if(bytes.length<16||bytes.length%8!==0||bytes.length>maxValues*2)return null;
      const buffer=new Uint8Array(bytes.length);
      for(let i=0;i<bytes.length;i++)buffer[i]=bytes.charCodeAt(i);
      return new Int16Array(buffer.buffer);
    }catch{return null}
  }
}

type Board=Record<string,PersonalBest>;
export class RaceBook {
  private board:Board={};
  private trace=new Trace();
  private currentKey='';
  private splits:number[]=[];
  private prior:PersonalBest|null=null;
  start=0;
  finish=15;
  mode:RunMode='campaign';
  zone:ZoneId='foundry';
  runner:RunnerId='wuschelkopf';
  started=false;
  valid=true;
  restarts=0;
  async load(){
    const saved=await loadState<Board>(key,{}).catch(()=>({} as Board));
    if(saved&&typeof saved==='object'&&!Array.isArray(saved)){
      for(const [k,v] of Object.entries(saved)){
        if(!/^(campaign|trial)_(foundry|spire|void|reactor|citadel)_(wuschelkopf|ospen|crisnow|nocode)$/.test(k))continue;
        if(Number.isFinite(v?.time)&&v.time>0&&Array.isArray(v.splits)&&v.splits.length<=15&&v.splits.every(Number.isFinite))
          this.board[k]=v;
      }
    }
  }
  best(mode:RunMode,zone:ZoneId,runner:RunnerId){
    return this.board[[mode,zone,runner].join('_')]?.time??0;
  }
  begin(mode:RunMode,zone:ZoneId,runner:RunnerId){
    this.zone=zone;this.runner=runner;this.mode=mode;
    this.currentKey=[mode,zone,runner].join('_');
    this.start=ZONE_START_CHECKPOINT[zone];
    this.finish=mode==='campaign'?15:this.start+3;
    this.trace.length=0;
    this.prior=this.board[this.currentKey]??null;
    this.splits=[];
    this.restarts=0;
    this.started=false;
    this.valid=true;
  }
  async loadGhost(){
    if(this.mode!=='trial'||!this.prior)return null;
    const id=this.currentKey;
    const raw=await loadState<{time:number;frames:string}|null>(traceKey+id,null).catch(()=>null);
    if(!raw||this.currentKey!==id||raw.time!==this.prior?.time)return null;
    return Trace.decode(raw.frames);
  }
  sample(elapsed:number,p:RunnerMotor,yaw:number){
    if(this.mode==='trial' && this.valid && elapsed*hz+1e-5>=this.trace.length/4){
      this.trace.add(p.x,p.y,p.z,yaw,p.grounded,p.sliding);
    }
  }
  mark(checkpoint:number,time:number){
    const i=checkpoint-this.start-1;
    if(i<0||i>=15)return null;
    if(i!==this.splits.length)this.valid=false;
    this.splits[i]=time;
    const prior=this.prior?.splits[i];
    return prior&&this.valid?time-prior:null;
  }
  complete(elapsed:number,kills:number,deaths:number):Results{
    const previous=this.prior?.time??0;
    const valid=this.valid&&this.started&&elapsed>0&&this.splits.length===this.finish-this.start&&this.mode!=='practice';
    const improved=valid&&(!previous||elapsed<previous-0.001);
    if(improved){
      this.board[this.currentKey]={time:elapsed,splits:[...this.splits]};
      void saveState(key,this.board).catch(()=>{});
      if(this.mode==='trial'&&elapsed<maxTime){
        void saveState(traceKey+this.currentKey,{time:elapsed,frames:this.trace.serialize()}).catch(()=>{});
      }
    }
    return {mode:this.mode,zone:this.zone,runner:this.runner,elapsed,kills,deaths,restarts:this.restarts,previous,improved,valid};
  }
}

export function formatTime(sec:number,precise=false):string{
  const decimals=precise?2:1;
  const ticks=Math.floor(Math.max(0,sec)*10**decimals+1e-6);
  const minutes=Math.floor(ticks/(60*10**decimals));
  const seconds=Math.floor(ticks/(10**decimals))%60;
  const fraction=ticks%10**decimals;
  return String(minutes).padStart(2,'0')+':'+String(seconds).padStart(2,'0')+'.'+String(fraction).padStart(decimals,'0');
}
