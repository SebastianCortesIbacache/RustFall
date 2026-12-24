import type { BoxDef, JumpPadDef, RunnerConfig, RuntimeCollider } from './types';

export const STEP = 1 / 120;
export const RADIUS = 0.4;
export const STANDING = 1.75;
export const CROUCHED = 0.94;
const STEP_UP = 0.235;
const EPS = 1e-5;
const GRACE = 0.115;
const BUFFER = 0.15;
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(v, hi));

interface Pipe {
  ax:number;ay:number;az:number;dx:number;dy:number;dz:number;r:number;invLengthSq:number;
}
export type Body = Omit<RuntimeCollider, 'mesh'> & {pipe?:Pipe};

export function pipeBody(a:{ax:number;ay:number;az:number;bx:number;by:number;bz:number;radius:number},id:number):Body{
  const {ax,ay,az,bx,by,bz,radius:r}=a;
  const dx=bx-ax,dy=by-ay,dz=bz-az;
  const body=makeBody({id:'pipe_'+id,x:(ax+bx)/2,y:(ay+by)/2,z:(az+bz)/2,w:0,h:2*r,d:0,zone:'foundry'},id);
  body.pipe={ax,ay,az,dx,dy,dz,r,invLengthSq:1/Math.max(EPS,dx*dx+dz*dz)};
  return body;
}

/** Static depth bins include the entire travel of sliding gates and patrols. */
export class CollisionGrid {
  private cells=new Map<number,Body[]>();
  private empty:Body[]=[];
  constructor(solids:Body[]){
    for(const b of solids){
      const span=b.pipe?Math.abs(b.pipe.dz)/2+b.pipe.r:b.d/2;
      const motion=b.id.startsWith('hull_')?7:b.moveAxis==='z'?(b.moveAmp??0):0;
      const range=span+motion+2;
      const lo=Math.floor((b.bz-range)/16),hi=Math.floor((b.bz+range)/16);
      for(let i=lo;i<=hi;i++){
        let cell=this.cells.get(i);
        if(!cell){cell=[];this.cells.set(i,cell)}
        cell.push(b);
      }
    }
  }
  at(z:number){return this.cells.get(Math.floor(z/16))??this.empty}
}

export function makeBody(b: BoxDef, index: number): Body {
  const {x, y, z, w, h, d, kind = 'solid'} = b;
  return {
    id: b.id ?? 'box_' + index, kind, detail:b.detail, active:kind !== 'bridge',
    disabledBySwitch:false, triggerId:b.triggerId, hp:b.hp ?? 9999, maxHp:b.hp ?? 9999,
    bx:x, by:y, bz:z, cx:x, cy:y, cz:z, w, h, d, vx:0, vy:0, vz:0,
    moveAxis:b.moveAxis, moveAmp:b.moveAmp, moveSpeed:b.moveSpeed, movePhase:b.movePhase,
    pulsePeriod:b.pulsePeriod, pulseDuty:b.pulseDuty, pulsePhase:b.pulsePhase
  };
}

/** A platform and its rider must advance by the exact same displacement, including after a pause. */
export function advanceBody(c: Body, time: number, dt: number) {
  if (c.moveAxis) {
    const d = Math.sin(time * (c.moveSpeed ?? 0) + (c.movePhase ?? 0)) * (c.moveAmp ?? 0);
    const x = c.bx + (c.moveAxis === 'x' ? d : 0);
    const y = c.by + (c.moveAxis === 'y' ? d : 0);
    const z = c.bz + (c.moveAxis === 'z' ? d : 0);
    c.vx = dt > 0 ? (x - c.cx) / dt : 0;
    c.vy = dt > 0 ? (y - c.cy) / dt : 0;
    c.vz = dt > 0 ? (z - c.cz) / dt : 0;
    c.cx = x; c.cy = y; c.cz = z;
  }
  if (c.pulsePeriod && !c.disabledBySwitch) {
    c.active = (time + (c.pulsePhase ?? 0)) % c.pulsePeriod < c.pulsePeriod * (c.pulseDuty ?? 0.45);
  }
}

export function touches(x: number, z: number, c: Body, radius = RADIUS): boolean {
  if(c.pipe)radius+=c.pipe.r;
  const dx = Math.max(Math.abs(x - c.cx) - c.w * 0.5, 0);
  const dz = Math.max(Math.abs(z - c.cz) - c.d * 0.5, 0);
  return dx * dx + dz * dz < radius * radius - EPS;
}

export interface Controls {
  forward: number;
  right: number;
  yaw: number;
  crouch: boolean;
  jumpHeld: boolean;
}

export class RunnerMotor {
  x=0; y=0; z=0;
  vx=0; vy=0; vz=0;
  grounded=false;
  sliding=false;
  support: Body | null = null;
  slideTime=0;
  slideCooldown=0;
  private slideLatch=false;
  private grace=0;
  private buffer=0;
  private padTime=0;
  private readonly near: Body[] = [];
  // Edge events are consumed after each fixed step. No DOM, sound or GPU work in the solver.
  readonly events = {jump:false, dash:false, slide:false, landing:0, hazard:null as Body|null, pad:false, bump:0};

  reset(x: number, y: number, z: number) {
    this.x=x; this.y=y; this.z=z;
    this.vx=this.vy=this.vz=0;
    this.support=null;
    this.grounded=true;
    this.sliding=this.slideLatch=false;
    this.slideCooldown=this.slideTime=this.buffer=this.padTime=0;
    this.grace=GRACE;
  }

  jump() { this.buffer = BUFFER; }
  clearInput() { this.buffer = 0; this.slideLatch=false; }

  detach() {
    this.grounded = this.sliding = false;
    this.grace = this.buffer = this.slideTime = 0;
    this.support=null;
  }

  step(dt: number, cfg: RunnerConfig, input: Controls, world: readonly Body[], pads: readonly JumpPadDef[]) {
    const e = this.events;
    e.jump = e.dash = e.slide = e.pad = false;
    e.landing = e.bump = 0;
    e.hazard = null;
    const near = this.near;
    near.length = 0;
    for (const c of world) {
      if(c.pipe){
        const p=c.pipe;
        const t=clamp(((this.x-p.ax)*p.dx+(this.z-p.az)*p.dz)*p.invLengthSq,0,1);
        c.cx=p.ax+p.dx*t;c.cy=p.ay+p.dy*t;c.cz=p.az+p.dz*t;
        // Cross-section at the outside of the player's footprint.
        const q=Math.max(0,Math.hypot(this.x-c.cx,this.z-c.cz)-RADIUS);
        c.h=2*Math.sqrt(Math.max(0,p.r*p.r-q*q));
      }
      if (!c.active || Math.abs(this.z-c.cz)>c.d*0.5+2 || Math.abs(this.x-c.cx)>c.w*0.5+2 ||
          c.cy+c.h*0.5<this.y-2 || c.cy-c.h*0.5>this.y+3) continue;
      near.push(c);
    }
    const base = this.support;
    if (base && base.active && this.grounded && base.kind === 'moving') {
      this.x += base.vx*dt;
      this.y = base.cy+base.h*0.5;
      this.z += base.vz*dt;
    }
    // A lift can catch the soles between two steps. Reconstruct its previous
    // face before resolving side contacts, otherwise a rider gets pushed out.
    if(!this.grounded){
      for(const c of near){
        if(c.kind!=='moving'||c.vy<=0||c.vy<this.vy)continue;
        const top=c.cy+c.h/2;
        if(this.y<top-c.vy*dt-EPS||this.y>=top||!touches(this.x,this.z,c))continue;
        if(this.headroom(top,this.sliding?CROUCHED:STANDING))this.y=top;
      }
    }
    const len = Math.hypot(input.forward,input.right);
    const scale = Math.max(1,len);
    const sin=Math.sin(input.yaw), cos=Math.cos(input.yaw);
    const wx = (-sin*input.forward + cos*input.right)/scale;
    const wz = (-cos*input.forward - sin*input.right)/scale;
    const mag = Math.min(1,len);
    const speed = Math.hypot(this.vx,this.vz);
    this.slideCooldown=Math.max(0,this.slideCooldown-dt);
    this.slideTime=Math.max(0,this.slideTime-dt);
    this.padTime=Math.max(0,this.padTime-dt);
    this.grace = this.grounded ? GRACE : Math.max(0,this.grace-dt);
    if (input.jumpHeld) this.buffer=BUFFER;
    if (!input.crouch) this.slideLatch=false;

    if (input.crouch && !this.slideLatch && this.grounded && this.slideCooldown===0 && (speed>2.6 || mag>0.35)) {
      this.slideLatch = true;
      this.slideTime = cfg.canSlideJump ? 0.59 : 0.38;
      this.slideCooldown = cfg.canSlideJump ? 0.66 : 0.82;
      const launch = clamp(speed*1.03,cfg.slideBoost,cfg.slideBoost*1.25);
      this.vx = launch*(mag>0.01 ? wx/mag : this.vx/speed);
      this.vz = launch*(mag>0.01 ? wz/mag : this.vz/speed);
      e.slide=true;
    }
    // Keep the short hull under low ceilings even if the key is released mid-tunnel.
    const blocked = this.sliding && !this.headroom(this.y, STANDING);
    this.sliding = this.slideTime>0 || (input.crouch && this.grounded) || blocked;
    const canLaunch = this.buffer>0 && this.grace>0 && !blocked;
    if (this.grounded) {
      if (this.slideTime>0) {
        const friction=Math.exp(-dt*1.08);
        this.vx *= friction; this.vz *= friction;
      } else {
        // Accelerate to a speed, rather than fighting proportional drag every tick.
        const limit = cfg.moveSpeed*(this.sliding ? 0.67 : 1);
        const dx=wx*limit-this.vx, dz=wz*limit-this.vz;
        const amount = mag>0.01 ? cfg.groundAccel : cfg.moveSpeed*cfg.groundFriction;
        const alpha = Math.min(1, amount*dt/Math.max(EPS,Math.hypot(dx,dz)));
        if (!canLaunch || speed<limit || wx*this.vx+wz*this.vz<0) {
          this.vx += dx*alpha;
          this.vz += dz*alpha;
        }
      }
    } else if (mag>0.01) {
      const ux=wx/mag, uz=wz/mag;
      const projection=this.vx*ux+this.vz*uz;
      // Small corrections while looking into a bend. Keep total air speed unchanged
      // and leave pad launches, braking and perpendicular strafes to the normal solver.
      if(speed>3 && projection>0 && !this.padTime){
        const side=(this.vx*uz-this.vz*ux)/speed;
        const turn=side*Math.min(1,dt*cfg.airAccel*0.076)*mag*clamp(projection/(speed*0.3),0,1);
        const c=Math.cos(turn),s=Math.sin(turn);
        const x=this.vx*c-this.vz*s;
        this.vz=this.vx*s+this.vz*c;this.vx=x;
      }
      // Preserve forward momentum. Opposite input brakes, perpendicular input air-strafes.
      const cap = Math.min(cfg.moveSpeed, cfg.airSpeedCap+Math.max(0,cfg.moveSpeed-speed)*0.64)*mag;
      const control = this.padTime>0 ? 0.32 : 1;
      const accel = Math.max(0, Math.min(cap-projection, cfg.airAccel*dt*control*(projection<0 ? 1.8 : 1.15)));
      this.vx+=ux*accel; this.vz+=uz*accel;
      const v=Math.hypot(this.vx,this.vz);
      const max=Math.max(speed,cfg.moveSpeed*1.38);
      if (v>max) { this.vx*=max/v; this.vz*=max/v; }
    }

    if (canLaunch) {
      const dash = this.slideTime>0 && cfg.canSlideJump;
      if (dash || this.slideTime>0) {
        const v=Math.hypot(this.vx,this.vz);
        const goal = dash ? cfg.slideJumpBoost : Math.min(v,cfg.moveSpeed*1.06);
        this.vx = v>0.01 ? this.vx*goal/v : -sin*goal;
        this.vz = v>0.01 ? this.vz*goal/v : -cos*goal;
      }
      this.vy=cfg.jumpSpeed*(dash?1.04:1);
      this.detach();
      e.dash=dash; e.jump=true;
    }
    this.buffer = Math.max(0,this.buffer-dt);
    const wasGrounded=this.grounded;
    this.vy=Math.max(-55,this.vy-dt*cfg.gravity*(this.vy<0 ? cfg.fallGravityMult : 1));
    const fallingSpeed=-this.vy;
    const height = this.sliding ? CROUCHED : STANDING;
    // Bound travel even for combined rocket impulses and very thin hazards.
    const count = Math.max(1, Math.ceil(dt*Math.max(Math.abs(this.vx),Math.abs(this.vz),Math.abs(this.vy))/0.21));
    const sub=dt/count;
    for (let i=0;i<count;i++) {
      this.x+=this.vx*sub; this.z+=this.vz*sub;
      this.resolveSides(height);
      this.resolveVertical(height,sub);
    }
    if (!wasGrounded && this.grounded && fallingSpeed>3) e.landing=clamp((fallingSpeed-3)/14,0.18,1);
    if (!this.padTime && this.grounded) {
      for (const pad of pads) {
        if (Math.abs(pad.z-this.z)>pad.radius || Math.abs(pad.y-this.y)>0.26 ||
            (this.x-pad.x)**2+(this.z-pad.z)**2>pad.radius**2) continue;
        this.launch(pad,cfg,dt);
        e.pad=true;
        break;
      }
    }
  }

  private launch(pad: JumpPadDef, cfg: RunnerConfig, dt: number) {
    // Solve the two parts of the parabola using the runner's actual ascent/descent gravity.
    const v=pad.boostY*Math.sqrt(cfg.gravity/24);
    const ascent=v/cfg.gravity;
    const rise=v*v/(2*cfg.gravity)-v*dt*0.5;
    const drop=Math.max(0, this.y+rise-pad.targetY);
    const flight=Math.max(dt,ascent+Math.sqrt(2*drop/(cfg.gravity*cfg.fallGravityMult)));
    this.vx=(pad.targetX-this.x)/flight;
    this.vz=(pad.targetZ-this.z)/flight;
    this.vy=v;
    this.padTime=flight*0.83;
    this.detach();
  }

  // Allow smooth crouch transitions in open space, but keep the camera and the
  // firing origin clear of beams even when the slide starts at the last instant.
  eyeLimit(eye:number):number {
    if(!this.sliding || eye<=CROUCHED-.15)return eye;
    for(const b of this.near){
      const below=b.cy-b.h*.5-this.y;
      if(below<CROUCHED-EPS||below>=eye+.15||!touches(this.x,this.z,b))continue;
      eye=below-.15;
    }
    return eye;
  }

  private headroom(y: number, height: number): boolean {
    for (const c of this.near) {
      if (c.cy+c.h/2<=y+EPS || c.cy-c.h/2>=y+height-EPS) continue;
      if (touches(this.x,this.z,c)) return false;
    }
    return true;
  }

  private resolveSides(height: number) {
    for (const c of this.near) {
      const top=c.cy+c.h*0.5;
      if (top<=this.y+EPS || c.cy-c.h*0.5>=this.y+height-EPS) continue;
      const dx=this.x-c.cx, dz=this.z-c.cz;
      const hw=c.w*0.5, hd=c.d*0.5;
      let nx=dx-clamp(dx,-hw,hw), nz=dz-clamp(dz,-hd,hd);
      const dd=nx*nx+nz*nz;
      const radius=RADIUS+(c.pipe?.r??0);
      if (dd>=radius*radius-EPS) continue;
      const hazard=c.kind==='laser'||c.kind==='crusher';
      if (hazard) this.events.hazard=c;
      if (!hazard && this.grounded && top-this.y<=STEP_UP && this.headroom(top,height)) {
        this.y=top;
        continue;
      }
      let depth: number;
      if (dd>EPS*EPS) {
        const d=Math.sqrt(dd); nx/=d; nz/=d; depth=radius-d;
      } else {
        // A cycling panel or moving press can close around the runner. Exit by its nearest face.
        const ax=hw-Math.abs(dx), az=hd-Math.abs(dz);
        nx=ax<az ? (dx<0?-1:1) : 0;
        nz=ax<az ? 0 : (dz<0?-1:1);
        depth=radius+Math.min(ax,az);
      }
      this.x+=nx*(depth+EPS); this.z+=nz*(depth+EPS);
      const incoming=(this.vx-c.vx)*nx+(this.vz-c.vz)*nz;
      if (incoming<0) {
        this.events.bump=Math.max(this.events.bump,-incoming);
        this.vx-=incoming*nx; this.vz-=incoming*nz;
      }
    }
  }

  private resolveVertical(height: number, dt: number) {
    const old=this.y;
    let next=old+this.vy*dt;
    this.grounded=false;
    this.support=null;
    for (const c of this.near) {
      if (!touches(this.x,this.z,c)) continue;
      const top=c.cy+c.h*0.5, bottom=c.cy-c.h*0.5;
      const hazard=c.kind==='laser'||c.kind==='crusher';
      if (this.vy<=0 && old>=top-EPS && next<=top+EPS) {
        if (hazard) this.events.hazard=c;
        next=top; this.vy=0;
        this.support=c; this.grounded=true;
      } else if (this.vy>0 && old+height<=bottom+EPS && next+height>=bottom-EPS) {
        if (hazard) this.events.hazard=c;
        next=bottom-height; this.vy=0;
      }
    }
    this.y=next;
  }
}
