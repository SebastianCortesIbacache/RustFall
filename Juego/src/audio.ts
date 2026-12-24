import {loadState,saveState} from './platform';
import type { RunnerId, ZoneId } from './types';

interface Cue {
  volume?: number;
  rate?: number;
  jitter?: number;
  minGapMs?: number;
  pan?: number;
  delay?: number;
  voice?: boolean;
}
type Options = { bgmVolume:number; sfxVolume:number; muteStorageKey:string };
const clamp=(n:number)=>Math.max(0,Math.min(n,1));
export const volumeGain=(value:number)=>value<=0 ? 0 : Math.pow(10, 30*(clamp(value)-1)/20);
const legacy=new Set(['blaster_reload','weapon_switch','weapon_ready','zoom','pickup','portal','switch','hurt','hit','crit_hit','victory','explosion']);
const mixes:Record<string,string>={blaster:'blaster_fire',shotgun:'shotgun_fire',railgun:'railgun_fire',chaingun:'chain'};
import {resource} from './resources';
const pathFor=(key:string)=>'assets/audio/'+(legacy.has(key)?'':'mix/')+(mixes[key]??key)+'.wav';
const menu=['ui_click','ui_hover','ui_select','ui_menu_open','ui_menu_close','ui_back','ui_play_start','ui_character_confirm','ui_slider_tick','ui_notification','ui_error'];
const core=['blaster','shotgun','rocket_fire','grenade_fire','railgun','chaingun','shotgun_reload','rocket_reload','railgun_reload','grenade_reload','chaingun_reload',
  'pulse_warn','press','gate','launch','dash','laser_lock','laser_burst','bolt','beast','dry','recovery','collapse','relay',
  'bullet_impact_metal','bullet_ricochet','railgun_impact_metal','blaster_impact_metal','hit_armor',
  'shotgun_shell_drop','chaingun_shell_drop','chaingun_spin_up','chaingun_spin_down','grenade_bounce','rocket_explosion','grenade_explosion'];
const runnerClips=['step0','step1','land','slide','takeoff','hurt','critical','death','fall','effort','dash'];

/** One unlocked Web Audio graph. Music streams through a separate ducking bus.
 * Short effects are decoded once. Two recorded loops track airspeed and machinery.
 */
export class AudioManager {
  context:AudioContext|null=null;
  bgmGain:GainNode|null=null;
  sfxGain:GainNode|null=null;
  voiceGain:GainNode|null=null;
  private master:GainNode|null=null;
  private wind:GainNode|null=null;
  private machinery:GainNode|null=null;
  private airFilter:BiquadFilterNode|null=null;
  private muted=false;
  private touchedMute=false;
  private settings={effects:0.88,voices:0.89};
  private cache=new Map<string,Promise<AudioBuffer|null>>();
  private last=new Map<string,number>();
  private playing=new Set<AudioBufferSourceNode>();
  private speech:AudioBufferSourceNode|null=null;
  private voiceAfter=0;
  private duckEnd=0;
  private listener={x:0,y:0,z:0,c:1,s:0};
  private ambienceAt=0;
  private resetSerial=0;

  constructor(private options:Options) {
    void loadState(options.muteStorageKey,false).then(v=>{
      if(!this.touchedMute) {this.muted=v===true;this.sync();}
    });
  }

  unlock() {
    if (!this.context) {
      if(typeof AudioContext==='undefined')return;
      try {
        const ctx=this.context=new AudioContext({latencyHint:'interactive'});
        this.master=ctx.createGain();
        const compressor=ctx.createDynamicsCompressor();
        compressor.threshold.value=-9;compressor.knee.value=6;compressor.ratio.value=10;
        compressor.attack.value=0.002;compressor.release.value=0.17;
        const ceiling=ctx.createGain();ceiling.gain.value=0.84;
        this.master.connect(compressor).connect(ceiling).connect(ctx.destination);
        this.bgmGain=ctx.createGain();
        this.sfxGain=ctx.createGain();
        this.voiceGain=ctx.createGain();
        for(const n of [this.bgmGain,this.sfxGain,this.voiceGain])n.connect(this.master);
        this.sync();
        this.buildAmbience(ctx);
        this.prime(menu);
      } catch(error) {
        console.warn('No se ha podido abrir el dispositivo de sonido.',error);
        return;
      }
    }
    if(this.context.state==='suspended')void this.context.resume().catch(()=>{});
  }

  private sync() {
    if(!this.context || !this.master || !this.sfxGain || !this.voiceGain)return;
    const t=this.context.currentTime;
    this.master.gain.setTargetAtTime(this.muted?0:1,t,0.009);
    this.sfxGain.gain.setTargetAtTime(this.options.sfxVolume*volumeGain(this.settings.effects),t,0.018);
    this.voiceGain.gain.setTargetAtTime(0.93*volumeGain(this.settings.voices),t,0.018);
    if(this.bgmGain && this.duckEnd===0)this.bgmGain.gain.value=this.options.bgmVolume;
  }

  setMix(effects:number,voices:number) {
    this.settings={effects,voices};
    this.sync();
  }
  toggleMute() {
    this.touchedMute=true;
    this.muted=!this.muted;
    this.sync();
    void saveState(this.options.muteStorageKey,this.muted);
    return this.muted;
  }
  isMuted() { return this.muted; }
  duck(seconds:number,depth=0.49) {
    const ctx=this.context;
    if(!ctx || !this.bgmGain || this.muted)return;
    const now=ctx.currentTime;
    const end=now+seconds;
    if(this.duckEnd>end && depth>0.5)return;
    this.duckEnd=Math.max(end,this.duckEnd);
    const gain=this.bgmGain.gain;
    gain.cancelScheduledValues(now);
    gain.setTargetAtTime(this.options.bgmVolume*depth,now,0.032);
    gain.setTargetAtTime(this.options.bgmVolume,this.duckEnd,0.26);
  }
  radio(seconds:number) {
    if(this.settings.voices===0)return;
    this.speech?.stop();
    this.voiceAfter=performance.now()+seconds*1000;
    this.duck(seconds,0.42);
  }

  /** Decode the first loadout during world construction. No output device is opened
   * until the player acts. Bounded parallelism leaves room for the texture requests.
   */
  async prepare(id:RunnerId) {
    if(typeof OfflineAudioContext==='undefined')return;
    try{
      const decoder=new OfflineAudioContext(1,1,32000);
      const queue=[...menu,'radio','wind','factory',...runnerClips.map(clip=>id+'_'+clip),...legacy,...core];
      const worker=async()=>{
        for(let key=queue.shift();key;key=queue.shift())await this.resolve(key,decoder);
      };
      await Promise.all(Array.from({length:4},worker));
    }catch{/* A live AudioContext can still decode on demand. */}
  }
  resolve(key:string,ctx:BaseAudioContext|null=this.context) {
    const prev=this.cache.get(key);
    if(prev)return prev;
    if(!ctx)return Promise.resolve(null);
    const url=pathFor(key);
    const p=fetch(resource(url)).then(r=>{
      if(!r.ok)throw new Error(String(r.status));
      return r.arrayBuffer();
    }).then(bytes=>ctx.decodeAudioData(bytes)).catch(error=>{
      console.warn('Efecto sin cargar',url,error);
      this.cache.delete(key);
      return null;
    });
    this.cache.set(key,p);
    return p;
  }
  private prime(keys:string[]) {
    for (const key of keys)void this.resolve(key);
  }
  primeRunner(id:RunnerId) {
    this.prime(runnerClips.map(clip=>id+'_'+clip));
    this.prime([...legacy,...core]);
  }
  reset() {
    this.resetSerial++;
    for(const source of this.playing)source.stop();
    this.playing.clear();
    this.speech=null;
    if(this.context && this.bgmGain) {
      const now=this.context.currentTime;
      this.bgmGain.gain.cancelScheduledValues(now);
      this.bgmGain.gain.setTargetAtTime(this.options.bgmVolume,now,0.08);
    }
    this.duckEnd=0;
    this.voiceAfter=0;
    this.last.clear();
  }
  playSfx(key:string,options:Cue={}) {
    if(this.muted||!this.context)return;
    const now=performance.now();
    const period=options.minGapMs??45;
    if(now-(this.last.get(key)??-Infinity)<period || (options.voice && now<this.voiceAfter))return;
    this.last.set(key,now);
    const serial=this.resetSerial;
    void this.resolve(key).then(buffer=>{
      const ctx=this.context;
      if(!ctx||this.muted||!buffer||!this.sfxGain||!this.voiceGain||serial!==this.resetSerial)return;
      if(options.voice && performance.now()<this.voiceAfter)return;
      if (this.playing.size>=36 && !options.voice)return;
      const source=ctx.createBufferSource();
      source.buffer=buffer;
      source.playbackRate.value=Math.max(0.25,(options.rate??1)+(Math.random()*2-1)*(options.jitter??0));
      const gain=ctx.createGain();
      gain.gain.value=clamp(options.volume??0.7);
      source.connect(gain);
      const dest=options.voice?this.voiceGain:this.sfxGain;
      let pan:StereoPannerNode|undefined;
      if(options.pan && ctx.createStereoPanner){
        pan=ctx.createStereoPanner();
        pan.pan.value=Math.max(-1,Math.min(1,options.pan));
        gain.connect(pan).connect(dest);
      }else gain.connect(dest);
      if(options.voice) {
        this.speech=source;
        this.voiceAfter=performance.now()+buffer.duration*1000+380;
        if(this.settings.voices>0)this.duck(buffer.duration,0.7);
      }
      this.playing.add(source);
      source.onended=()=>{
        this.playing.delete(source);
        if(this.speech===source)this.speech=null;
        source.disconnect();gain.disconnect();pan?.disconnect();
      };
      source.start(ctx.currentTime+(options.delay??0));
    });
  }
  at(key:string,x:number,y:number,z:number,volume:number,opts:Cue={}) {
    const pos=this.listener;
    const dx=x-pos.x,dy=y-pos.y,dz=z-pos.z;
    const d=Math.hypot(dx,dy,dz);
    if(d>66)return;
    const pan=(dx*pos.c-dz*pos.s)/Math.max(d,2);
    const falloff=Math.min(1,10/(7+d)) * Math.min(1,(66-d)/12);
    this.playSfx(key,{...opts,volume:volume*falloff,pan:pan*0.93});
  }

  private buildAmbience(ctx:AudioContext) {
    this.wind=ctx.createGain();
    this.machinery=ctx.createGain();
    this.wind.gain.value=this.machinery.gain.value=0;
    this.wind.connect(this.sfxGain!);
    this.machinery.connect(this.sfxGain!);
    const air=this.airFilter=ctx.createBiquadFilter();
    air.type='lowpass';
    air.Q.value=0.41;
    air.frequency.value=710;
    air.connect(this.wind);
    const loop=(key:string,destination:AudioNode)=>{
      void this.resolve(key).then(buffer=>{
        if(!buffer||this.context!==ctx||ctx.state==='closed')return;
        const source=ctx.createBufferSource();
        source.buffer=buffer;
        source.loop=true;
        source.connect(destination);
        source.start();
      });
    };
    loop('wind',air);
    loop('factory',this.machinery);
  }
  listen(x:number,y:number,z:number,yaw:number,speed:number,zone:ZoneId,active=true) {
    const pos=this.listener;
    pos.x=x;pos.y=y;pos.z=z;pos.c=Math.cos(yaw);pos.s=Math.sin(yaw);
    if(!this.context||!this.machinery||!this.wind||!this.airFilter)return;
    const t=this.context.currentTime;
    if(active && t<this.ambienceAt)return;
    this.ambienceAt=t+0.05;
    const rush=clamp((speed-6)/18);
    this.wind.gain.setTargetAtTime(active?(zone==='void'?0.23:0.105)+0.54*rush*rush:0,t,0.14);
    this.airFilter.frequency.setTargetAtTime(1100+4700*rush,t,0.1);
    this.machinery.gain.setTargetAtTime(active?(zone==='void'?0.04:zone==='reactor'?0.21:0.14):0,t,0.24);
  }
}
export function createAudio(options:Options) { return new AudioManager(options); }
