import { resource } from './resources';
import type { AudioManager } from './audio';

export type RadioVoiceKey =
  | 'portal_active'
  | 'portal_sector'
  | 'portal_jump'
  | 'crit_damage'
  | 'crit_integrity'
  | 'crit_armor';

interface VoiceMeta {
  url: string;
  transcript: string;
}

const VOICE_MANIFEST: Record<RadioVoiceKey, VoiceMeta> = {
  portal_active: {
    url: 'assets/audio/vo_portal_1.mp3',
    transcript: '¡Portal activado!',
  },
  portal_sector: {
    url: 'assets/audio/vo_portal_2.mp3',
    transcript: '¡Sector completado!',
  },
  portal_jump: {
    url: 'assets/audio/vo_portal_3.mp3',
    transcript: '¡Salto dimensional!',
  },
  crit_damage: {
    url: 'assets/audio/vo_crit_1.mp3',
    transcript: '¡Daño crítico!',
  },
  crit_integrity: {
    url: 'assets/audio/vo_crit_2.mp3',
    transcript: '¡Integridad baja!',
  },
  crit_armor: {
    url: 'assets/audio/vo_crit_3.mp3',
    transcript: '¡Alerta de blindaje!',
  },
};

const PORTAL_STANDARD_ORDER: RadioVoiceKey[] = ['portal_active', 'portal_jump', 'portal_sector'];
const PORTAL_ZONE_ORDER: RadioVoiceKey[] = ['portal_sector', 'portal_jump'];
const CRIT_ORDER: RadioVoiceKey[] = ['crit_damage', 'crit_integrity', 'crit_armor'];

const PORTAL_COOLDOWN_MS = 2200;
const CRIT_COOLDOWN_MS = 6500;

/**
 * 90s industrial arcade tactical radio & command voice system.
 * Recorded squelch and Spanish voice clips share a narrow-band radio mix
 * with its own voice volume. A new transmission cancels pending decodes.
 */
export class RadioCommsSystem {
  private audio: AudioManager;
  private ctx: AudioContext | null = null;
  private graphReady = false;

  // Persistent Radio Comms DSP chain
  private radioInput: GainNode | null = null;
  private highpass: BiquadFilterNode | null = null;
  private lowpass: BiquadFilterNode | null = null;
  private presencePeak: BiquadFilterNode | null = null;
  private gritShaper: WaveShaperNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private masterGain: GainNode | null = null;
  private serial = 0;
  private active = new Set<AudioBufferSourceNode>();

  // Raw fetched bytes & decoded AudioBuffers
  private rawBytes = new Map<RadioVoiceKey, ArrayBuffer>();
  private decoding = new Map<RadioVoiceKey,Promise<AudioBuffer|null>>();

  // Rotation & cooldown tracking
  private portalIdx = 0;
  private zoneIdx = 0;
  private critIdx = 0;
  private lastPortalAt = -Infinity;
  private lastCritAt = -Infinity;
  private lastTranscript = '';

  constructor(audio: AudioManager) {
    this.audio = audio;
  }

  public getLastTranscript(): string {
    return this.lastTranscript;
  }

  /** Pre-fetch voice files during init (works before AudioContext unlock). */
  public async preload(): Promise<void> {
    const entries = Object.entries(VOICE_MANIFEST) as Array<[RadioVoiceKey, VoiceMeta]>;
    await Promise.all(
      entries.map(async ([key, meta]) => {
        try {
          const res = await fetch(resource(meta.url));
          if (!res.ok) return;
          const buf = await res.arrayBuffer();
          this.rawBytes.set(key, buf);
          if(this.ctx)void this.decodeVoice(key);
        } catch {
          // Graceful fallback: radio beep/squelch still works if fetch fails
        }
      })
    );
  }

  /** Warm up DSP graph and decode buffers once AudioContext is unlocked. */
  public warmDecode(): void {
    this.ensureGraph();
    if (!this.ctx) return;
    void this.audio.resolve('radio');
    for (const key of this.rawBytes.keys()) {
      void this.decodeVoice(key);
    }
  }

  public stop(): void {
    this.serial++;
    for(const source of this.active)source.stop();
    this.active.clear();
    this.lastTranscript='';
  }

  public resetCooldowns(): void {
    this.stop();
    this.lastPortalAt = -Infinity;
    this.lastCritAt = -Infinity;
  }

  /** Triggered when player activates or reaches a dimensional portal. */
  public playPortalAlert(zoneChanged: boolean): void {
    const now = performance.now();
    if (now - this.lastPortalAt < PORTAL_COOLDOWN_MS) return;
    this.lastPortalAt = now;

    const key = zoneChanged
      ? PORTAL_ZONE_ORDER[this.zoneIdx++ % PORTAL_ZONE_ORDER.length]
      : PORTAL_STANDARD_ORDER[this.portalIdx++ % PORTAL_STANDARD_ORDER.length];

    this.transmit(key, 'portal');
  }

  /** Triggered when player takes critical damage or drops to low health. */
  public playCriticalDamageAlert(): void {
    const now = performance.now();
    if (now - this.lastCritAt < CRIT_COOLDOWN_MS) return;
    this.lastCritAt = now;

    const key = CRIT_ORDER[this.critIdx++ % CRIT_ORDER.length];
    this.transmit(key, 'critical');
  }

  private transmit(key: RadioVoiceKey, kind: 'portal' | 'critical'): void {
    this.stop();
    const serial=this.serial;
    this.lastTranscript=VOICE_MANIFEST[key].transcript;
    if(this.audio.isMuted())return;
    this.ensureGraph();
    const ctx=this.ctx;
    const input=this.radioInput;
    if(!ctx||!input)return;

    void Promise.all([this.decodeVoice(key),this.audio.resolve('radio')]).then(([speech,click])=>{
      if(this.serial!==serial||this.audio.isMuted()||ctx.state==='closed')return;
      const now=ctx.currentTime+0.01;
      const play=(buffer:AudioBuffer,when:number,volume:number,rate:number,offset=0,length=buffer.duration)=>{
        const source=ctx.createBufferSource();
        const gain=ctx.createGain();
        source.buffer=buffer;
        source.playbackRate.value=rate;
        gain.gain.setValueAtTime(volume,when);
        const end=when+Math.min(length,buffer.duration-offset)/rate;
        gain.gain.setValueAtTime(volume,Math.max(when,end-0.016));
        gain.gain.linearRampToValueAtTime(0,end);
        source.connect(gain).connect(input);
        this.active.add(source);
        source.onended=()=>{this.active.delete(source);source.disconnect();gain.disconnect()};
        source.start(when,offset,length);
        return end;
      };
      if(click)play(click,now,0.34,kind==='critical'?1.22:1,0,0.126);
      if(!speech)return;
      const end=play(speech,now+0.09,0.84,kind==='critical'?1.04:1.01);
      this.audio.radio(end-now+0.12);
      if(click)play(click,end-0.02,0.27,1.1,0.25,0.14);
    });
  }

  private decodeVoice(key: RadioVoiceKey): Promise<AudioBuffer | null> {
    const existing=this.decoding.get(key);
    if(existing)return existing;
    const raw=this.rawBytes.get(key);
    if(!this.ctx||!raw)return Promise.resolve(null);
    const result=this.ctx.decodeAudioData(raw.slice(0)).catch(()=>null);
    this.decoding.set(key,result);
    return result;
  }

  private ensureGraph(): void {
    if (this.graphReady) return;
    const ctx = this.audio.context;
    const sfxGain = this.audio.voiceGain;
    if (!ctx || !sfxGain) return;

    this.ctx = ctx;

    this.radioInput = ctx.createGain();
    this.radioInput.gain.value = 1.0;

    // Classic 90s tactical radio bandpass (360Hz - 2850Hz) with vocal midrange punch
    this.highpass = ctx.createBiquadFilter();
    this.highpass.type = 'highpass';
    this.highpass.frequency.value = 360;
    this.highpass.Q.value = 0.85;

    this.lowpass = ctx.createBiquadFilter();
    this.lowpass.type = 'lowpass';
    this.lowpass.frequency.value = 2850;
    this.lowpass.Q.value = 1.1;

    this.presencePeak = ctx.createBiquadFilter();
    this.presencePeak.type = 'peaking';
    this.presencePeak.frequency.value = 1550;
    this.presencePeak.Q.value = 1.4;
    this.presencePeak.gain.value = 5.5;

    // Subtle industrial radio overdrive/grit
    this.gritShaper = ctx.createWaveShaper();
    this.gritShaper.oversample = '2x';
    this.gritShaper.curve = makeRadioGritCurve(6.5);

    this.compressor = ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -18;
    this.compressor.knee.value = 8;
    this.compressor.ratio.value = 6;
    this.compressor.attack.value = 0.004;
    this.compressor.release.value = 0.12;

    this.masterGain = ctx.createGain();
    this.masterGain.gain.value = 0.96;

    this.radioInput.connect(this.highpass);
    this.highpass.connect(this.lowpass);
    this.lowpass.connect(this.presencePeak);
    this.presencePeak.connect(this.gritShaper);
    this.gritShaper.connect(this.compressor);
    this.compressor.connect(this.masterGain);
    this.masterGain.connect(sfxGain);

    this.graphReady = true;
  }

  public dispose(): void {
    this.stop();
    try {
      this.radioInput?.disconnect();
      this.highpass?.disconnect();
      this.lowpass?.disconnect();
      this.presencePeak?.disconnect();
      this.gritShaper?.disconnect();
      this.compressor?.disconnect();
      this.masterGain?.disconnect();
    } catch {
      // Ignore
    }
    this.graphReady = false;
  }
}

function makeRadioGritCurve(drive: number): Float32Array<ArrayBuffer> {
  const n = 256;
  const curve = new Float32Array(new ArrayBuffer(n * 4));
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / n - 1;
    // Mild asymmetric saturation for vintage industrial comms crunch while keeping speech crisp
    curve[i] = Math.tanh((x + 0.06 * x * x) * drive) / Math.tanh(drive);
  }
  return curve;
}
