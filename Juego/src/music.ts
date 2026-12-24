import {resource} from './resources';
import {volumeGain,type AudioManager} from './audio';
import type {ZoneId} from './types';

type TrackId='menu'|ZoneId;
interface Deck {
  track:TrackId;
  element:HTMLAudioElement;
  source:MediaElementAudioSourceNode;
  gain:GainNode;
}
const files:Record<TrackId,string>={
  menu:'bgm_menu.mp3',foundry:'mix/foundry.mp3',spire:'mix/spire.mp3',
  void:'mix/void.mp3',reactor:'mix/reactor.mp3',citadel:'mix/citadel.mp3'
};

/** Stream just the active song and its outgoing crossfade. The Web Audio timeline
 * drives the envelopes so a slow animation frame doesn't cause a click.
 */
export class IndustrialMusicEngine {
  private current:TrackId='menu';
  private deck:Deck|null=null;
  private volume=0.55;
  private muted=false;
  private paused=false;
  private intensity=0.38;
  private master:GainNode|null=null;
  private tone:BiquadFilterNode|null=null;
  private nextMix=0;
  private lastIntensity=-1;
  constructor(private audio:AudioManager){}

  getTrackId(){return this.current}
  getIntensity(){return this.intensity}
  setMuted(v:boolean){this.muted=v;this.mix()}
  setVolume(v:number){this.volume=v;this.mix()}
  setPaused(v:boolean){this.paused=v;this.mix()}
  setIntensity(v:number,dt:number){
    this.intensity+=(v-this.intensity)*(1-Math.exp(-dt*2.9));
    const now=this.audio.context?.currentTime??0;
    if (now>this.nextMix && Math.abs(this.lastIntensity-this.intensity)>0.009) {
      this.nextMix=now+0.12;
      this.mix();
    }
  }
  private mix(){
    const now=this.audio.context?.currentTime??0;
    if(!this.master||!this.tone)return;
    this.lastIntensity=this.intensity;
    const gain=this.muted?0:volumeGain(this.volume)*(this.paused?0.32:0.93+0.37*this.intensity);
    this.master.gain.setTargetAtTime(gain,now,0.075);
    this.tone.frequency.setTargetAtTime(this.paused?1100:11200+this.intensity*8000,now,0.16);
  }
  startIfUnlocked(){
    const ctx=this.audio.context;
    if(!ctx || !this.audio.bgmGain)return;
    if(!this.master){
      this.master=ctx.createGain();
      this.master.gain.value=0;
      this.tone=ctx.createBiquadFilter();this.tone.type='lowpass';this.tone.Q.value=0.24;
      this.tone.connect(this.master).connect(this.audio.bgmGain);
      this.mix();
    }
    if(!this.deck)this.transition(this.current);
    else if(this.deck.element.paused)void this.deck.element.play().catch(()=>{});
  }
  setTrack(id:TrackId){
    if(id===this.current && this.deck)return;
    this.current=id;
    this.intensity=id==='menu'?0.38:0.56;
    if(this.master)this.transition(id);
    this.mix();
  }
  private transition(id:TrackId){
    const ctx=this.audio.context;
    if(!ctx || !this.tone)return;
    const media=new Audio();
    media.preload='auto';media.loop=true;
    const source=ctx.createMediaElementSource(media);
    const gain=ctx.createGain();
    gain.gain.value=0;
    source.connect(gain).connect(this.tone);
    const prev=this.deck;
    const deck=this.deck={track:id,element:media,source,gain};
    const duration=id==='menu'||prev?.track==='menu'?0.8:1.55;
    const now=ctx.currentTime;
    gain.gain.setValueAtTime(0,now);
    gain.gain.linearRampToValueAtTime(1,now+duration);
    if(prev){
      const out=prev.gain.gain;
      const current=out.value;
      out.cancelScheduledValues(now);
      out.setValueAtTime(current,now);
      out.linearRampToValueAtTime(0,now+duration);
      window.setTimeout(()=>{
        prev.element.pause();
        prev.element.removeAttribute('src');prev.element.load();
        prev.source.disconnect();prev.gain.disconnect();
      }, duration*1000+90);
    }
    const start=(fallback=false)=>{
      if(this.deck!==deck)return;
      media.src=resource('assets/audio/'+(fallback?'bgm_arena.mp3':files[id]));
      void media.play().catch((err:DOMException)=>{
        if(this.deck!==deck || err.name==='AbortError' || err.name==='NotAllowedError')return;
        if(!fallback && id!=='menu')start(true);
        else console.warn('Pista sin reproducir',id,err.message);
      });
    };
    start();
  }
}
