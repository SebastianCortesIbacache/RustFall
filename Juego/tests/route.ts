// Browser-level traversal using the real motor, projectiles, enemies and checkpoint logic.
// The precise route isolates geometry and damage. In the input run, key events
// and a bounded look delta share one camera for steering and firing.
import {trackCurveX} from '../src/levelData';
import {RUNNERS} from '../src/config';
import {STEP} from '../src/motion';
import type {RunnerId} from '../src/types';

const gaps=[14,23.8,33.7,141,183.4,208,229.1,244.6,256,267.7,315.3,339.8,358.5,382.7,394.7,407.2,420.4,496.8,528.2,539.3,552.9,575.5];
export function play(id:RunnerId, start='foundry', debug=false, mode='campaign',offset=0,inputs=false){
  return traverse(id,start,debug,mode,false,offset,inputs).next().value;
}
export function* traverse(id:RunnerId, start='foundry', debug=false, mode='campaign',render=true,offset=0,inputs=false){
  const g=(window as any).debugGame;
  const cfg=RUNNERS[id];
  cancelAnimationFrame(g.rafId);
  g.returnToMenu();
  g.selectMode(mode);g.selectRunner(id);g.selectZone(start);g.startGame();
  if(offset){
    g.pause();
    document.querySelector<HTMLButtonElement>('#practice-stages button[data-stage="'+offset+'"]')!.click();
    if(g.checkpoint!==g.race.start+offset||g.screen!=='playing')throw Error('Tramo de práctica incorrecto');
  }
  const slot=cfg.weapons.indexOf(id==='wuschelkopf'?'chaingun':'blaster');
  const key=(code:string,down:boolean)=>{
    if(g.keys.has(code)!==down)window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,cancelable:true}));
  };
  if(inputs){
    key('Digit'+(slot+1),true);
    key('Digit'+(slot+1),false);
  }else g.switchWeapon(slot);
  const p=g.motion;
  const log:string[]=[],points:number[]=[g.checkpoint];
  const history=(msg:string)=>{
    log.push(g.elapsed.toFixed(2)+' · '+(-p.z).toFixed(1)+' ('+p.x.toFixed(1)+','+p.y.toFixed(1)+') '+msg);
  };
  let prev=-p.z,stuck=0, lastJump=prev-8,launches=0, lastHP=g.hp;
  let blocked='', crash=false;
  for(let tick=0;tick<120*120&&g.screen==='playing';tick++){
    const s=-p.z;
    const v=cfg.moveSpeed;
    let desired=trackCurveX(-s-4.5);
    if (s>380&&s<393) desired=trackCurveX(-390.5)-1.38;
    if (s>=393&&s<404) desired=trackCurveX(-402.5)+1.55;
    if (s>=404&&s<417) desired=trackCurveX(-415.5)+1.25;
    if (s>558&&s<572) desired=6.1;
    // Enter the middle of the moving landing, independent of its initial phase.
    for (const c of g.world.colliders){
      if(c.kind!=='moving'||c.moveAxis!=='x')continue;
      const d=-c.cz-s;
      if(d>0&&d<11.4){
        const future=g.worldTime+Math.max(0,(d-1)/v);
        desired=c.bx+Math.sin(future*c.moveSpeed+c.movePhase)*c.moveAmp*0.65;
        break;
      }
    }
    const dx=desired-p.x;
    let yaw=-Math.atan2(Math.min(3.9,Math.max(-3.9,dx-p.vx*0.13)),p.grounded?3.1:1.7);
    let wait=false;
    let crouch=(s>119.7&&s<136.1)||(s>506.3&&s<511);
    for(const col of g.world.colliders){
      const d=-col.cz-s;
      if(d<-0.08||d>4.6)continue;
      if(col.pulsePeriod && (col.active||col.pulsePeriod-(g.worldTime+(col.pulsePhase??0))%col.pulsePeriod < (d+1.7)/v)){
        if(d>0.86 && d<3.1)wait=true;
      }
      if(col.kind==='crusher' && d<3.3 && d>1.36){
        if(Math.abs(Math.sin((g.worldTime+d/v+0.08)*col.moveSpeed))<0.87)wait=true;
      }
      if(col.kind==='laser'&&col.moveAxis==='y'){
        crouch=true;
        if(d<3 && d>1.15 && Math.sin((g.worldTime+d/v+0.06)*col.moveSpeed)<0.12) wait=true;
      }
    }
    let aim:number[]|null=null;
    const wall=g.world.colliders.find((c:any)=>c.kind==='destructible'&&c.active&&-c.cz-s<26&&-c.cz>s);
    const sw=g.world.switches.find((sw:any)=>!sw.activated&&-sw.def.z-s<26&&-sw.def.z>s-1);
    if(wall)aim=[wall.cx,wall.cy,wall.cz];
    else if(sw)aim=[sw.def.x,sw.def.y,sw.def.z];
    if(sw&&!wall){
      const stop=sw.def.z===-202.65?196.9:-sw.def.z-(sw.def.z===-473?13.6:10.1);
      if(s>stop&&p.grounded) wait=true;
    }
    if(!aim){
      let near=28;
      for(const en of g.world.enemies){
        const distance=Math.hypot(p.x-en.x,p.z-en.z,p.y-en.y);
        if(!en.alive||-en.z<s-0.2||distance>near)continue;
        aim=[en.hull.cx,en.hull.cy,en.hull.cz];near=distance;
      }
    }
    const gap=gaps.find(e=>e-s>-0.25&&e-s<(v>13?3.7:v>11?2.55:1.85));
    const jump=p.grounded&&s-lastJump>4.4&&(gap!==undefined||(s>513.35&&s<516.25));
    if(inputs){
      // Send controls at 60 Hz through the same handlers used by the player.
      if(tick%2===0){
        let view=yaw,pitch=-.1,shoot=false;
        if(aim){
          const x=aim[0]-p.x,z=p.z-aim[2],y=aim[1]-p.y-g.currentEyeHeight+.08;
          const angle=-Math.atan2(x,z);
          if(wall||sw||Math.abs(yaw-angle)<.36){
            view=angle;
            pitch=Math.atan2(y,Math.hypot(x,z));
            shoot=Math.abs(g.yaw-view)<.029&&Math.abs(g.pitch-pitch)<.034;
          }
        }
        const delta=(x:number)=>Math.max(-46,Math.min(46,Math.round(x/.002)));
        g.applyLookDelta(delta(g.targetYaw-view),delta(g.targetPitch-pitch),.002);
        const diff=g.yaw-yaw;
        key('KeyW',!wait&&Math.cos(diff)>.3827);
        key('KeyS',!wait&&Math.cos(diff)<-.3827);
        key('KeyD',!wait&&Math.sin(diff)>.3827);
        key('KeyA',!wait&&Math.sin(diff)<-.3827);
        key('KeyC',crouch);
        key('Space',jump);
        key('KeyF',shoot);
        if(jump)lastJump=s;
      }
    }else{
      if(aim&&g.weapons.canFire()){
        const x=aim[0]-p.x,z=p.z-aim[2],y=aim[1]-p.y-g.currentEyeHeight+0.08;
        g.camera.rotation.set(Math.atan2(y,Math.hypot(x,z)),-Math.atan2(x,z),0);
        g.fireWeapon();
      }
      if(jump){p.jump();lastJump=s}
      g.keys.clear();
      if(!wait)g.keys.add('KeyW');
      if(crouch)g.keys.add('KeyC');
      g.targetYaw=g.yaw=yaw;g.targetPitch=g.pitch=0;
    }
    if(render)g.advance(STEP);
    else g.stepSimulation(STEP);
    if(p.events.jump)history('jump');
    if(p.events.pad){history('launch');launches++}
    if(p.events.landing) history('land '+p.support?.id);
    if(lastHP>g.hp)history('damage '+(lastHP-g.hp)+' '+(p.events.hazard?.id??'enemy'));
    if(g.checkpoint!==points.at(-1)){points.push(g.checkpoint);history('cp '+g.checkpoint)}
    lastHP=g.hp;
    if(!Number.isFinite(p.y+p.x+p.z)||p.y<g.world.portals?.[0]?.y-3||g.deaths>0){
      history('death or invalid position');crash=true;break;
    }
    if(s-prev<0.004)stuck++;else stuck=0;
    if(stuck>500){
      blocked=g.solids.filter((c:any)=>c.active&&Math.abs(c.cz-p.z)-c.d/2<2&&Math.abs(c.cx-p.x)-c.w/2<1.5).map((c:any)=>[c.id,c.kind,c.cy+c.h/2]);
      history('blocked '+(wait?'waiting':'moving')+' '+(sw?.def?.id??''));
      break;
    }
    prev=s;
    if(render)yield g.currentZone;
  }
  const victory=g.victory && !crash;
  return {id,start,mode,record:g.race.best(mode,start,id),victory,elapsed:+g.elapsed.toFixed(2),hp:g.hp,kills:g.kills,deaths:g.deaths,launches,points,
    switches:g.world.switches.filter((s:any)=>s.activated).length,blocked,log:debug?log:victory?[]:log.slice(-8)};
}
