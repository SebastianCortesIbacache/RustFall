import {join} from 'node:path';
import {mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {launch,inspectPage} from './browser.mjs';
import {serve} from '../scripts/serve.mjs';
const server=await serve(0,true);
let browser;
const output=process.argv[2];
try{
  browser=await launch();
  if(output)await mkdir(output,{recursive:true});
  const page=await browser.newPage({viewport:{width:1366,height:768}});
  const errors=inspectPage(page);
  const capture=async name=>{if(output)await page.screenshot({path:join(output,name+'.jpg'),type:'jpeg',quality:91})};
  await page.goto(server.url,{timeout:120000});
  await page.waitForFunction(()=>window.game&&window.debugGame,undefined,{timeout:120000});
  await page.locator('#btn-start').click();
  await page.waitForTimeout(350);
  await page.evaluate(()=>{
    const g=window.debugGame;
    cancelAnimationFrame(g.rafId);
    g.requestPointerLockSafe=()=>{};
    window.stats=()=>{
      const r=g.renderer;
      r.info.autoReset=false;r.info.reset();g.render();
      const result={calls:r.info.render.calls,tris:r.info.render.triangles,programs:r.info.programs.length,...r.info.memory};
      r.info.autoReset=true;
      return result;
    };
    window.place=(x,y,z,pitch=0,yaw=0)=>{
      g.motion.reset(x,y,z);
      g.camera.position.set(x,y+1.54,z);
      g.yaw=g.targetYaw=yaw;g.pitch=g.targetPitch=pitch;
      g.camera.rotation.set(pitch,yaw,0);
      g.advance(1/60);
    };
  });
  const baseline=await page.evaluate(()=>stats());
  console.log('Salida',baseline);
  for(const [runner,index,weapon] of [
    ['wuschelkopf',0,'rocket'],['wuschelkopf',1,'grenade'],['wuschelkopf',2,'chaingun'],
    ['ospen',0,'shotgun'],['crisnow',0,'blaster'],['crisnow',2,'railgun']
  ]){
    const r=await page.evaluate(([runner,index])=>{
      const g=debugGame;
      game.startGame(runner,'foundry');
      g.race.valid=false;g.switchWeapon(index);
      place(2.9,1,-36.9,.09);
      const a=g.weapons.activeAmmo, before=a.mag;
      g.fireWeapon();
      const fired=before-a.mag, weapon=g.weapons.activeWeapon.id;
      const p=g.world.colliders.find(c=>c.id==='wall_foundry_1');
      g.advance(.13);
      const fx=stats(),damaged=p.hp<p.maxHp||!p.active;
      g.reload();
      const reload=a.reloadTimer;
      return {weapon,fired,damaged,fx,reload};
    },[runner,index]);
    console.log(r.weapon,'cargador',r.fired,'impacto',r.damaged,'dibujos',r.fx.calls);
    assert.equal(r.weapon,weapon);assert.equal(r.fired,1);
    if(weapon!=='grenade')assert.equal(r.damaged,true,weapon);
    await capture(weapon);
    const after=await page.evaluate(()=>{
      const g=debugGame;g.advance(2.7);
      const a=g.weapons.activeAmmo;
      return {mag:a.mag,max:a.maxMag,projs:g.weapons.projectiles.length};
    });
    assert.equal(after.mag,after.max,weapon+' recarga');
  }
  for(const name of ['wuschelkopf','ospen','crisnow','nocode']){
    const data=await page.evaluate(runner=>{
      const g=debugGame;game.startGame(runner,'foundry');
      g.race.valid=false;g.switchWeapon(g.weapons.loadout.indexOf('rocket'));
      place(0,0,-6,-1.44);
      g.fireWeapon();g.advance(0.17);
      return [g.motion.vy,g.maxHp-g.hp];
    },name);
    console.log(name,'salto',data[0].toFixed(2),'daño',data[1]);
    if(name==='ospen')assert.equal(data[0],0);else assert.ok(data[0]>4);
    if(name==='nocode')assert.equal(data[1],0);else assert.ok(data[1]>0);
  }
  const cover=await page.evaluate(()=>{
    const g=debugGame;
    game.startGame('wuschelkopf','foundry');
    g.race.valid=false;
    place(3,1,-43);
    const wall=g.world.colliders.find(c=>c.id==='wall_foundry_1');
    const point=g.camera.position.clone().set(wall.cx,1.9,wall.cz+wall.d*.5);
    const normal=point.clone().set(0,0,1);
    const burst=()=>g.detonateExplosive(point,6.8,96,true,normal);
    burst();
    const covered=g.hp===g.maxHp && g.motion.vy===0 && !wall.active;
    burst();
    return [covered,g.hp<g.maxHp,g.motion.vy>0];
  });
  assert.deepEqual(cover,[true,true,true],'El blindaje debe detener el daño y el impulso hasta su destrucción');
  const destruction=await page.evaluate(()=>{
    const g=debugGame;
    game.startGame('wuschelkopf','foundry');
    place(2.8,1,-36.2,.03);
    const wall=g.world.colliders.find(c=>c.id==='wall_foundry_1');
    const lift=g.world.colliders.find(c=>c.id==='mov_foundry_1');
    const t=g.camera.position.clone();
    const ray=g.raycastWorld(t,t.clone().set(0,0,-1),10);
    const up=t.clone().set(0,1,0);
    const point=t.clone().set(lift.cx,lift.cy+lift.h*.5,lift.cz);
    const decals=g.decals;
    const bullet=()=>decals.bulletPool[(decals.bulletIdx-1)%decals.bulletPool.length].mesh;
    decals.spawn(point,up,'bullet',.32,lift);
    const mark=bullet();
    const start=mark.getWorldPosition(t.clone());
    const before=lift.cx;
    g.worldTime+=.42;
    g.updateDynamicColliders(1/120);
    const end=mark.getWorldPosition(t.clone());
    const followed=Math.abs(lift.cx-before)>.001&&Math.abs((end.x-start.x)-(lift.cx-before))<1e-6;
    decals.spawn(ray.point,ray.normal,'bullet',.4,ray.surface);
    const scar=bullet();
    const parent=scar.parent===wall.mesh;
    g.damageDestructible(wall,wall.maxHp);
    g.race.started=true;
    g.advance(.17);
    g.render();
    return {followed,parent,removed:!wall.mesh.visible&&!wall.active,
      open:!g.raycastWorld(t,t.clone().set(0,0,-1),5),debris:g.fragments.debris.count};
  });
  assert.deepEqual(destruction,{followed:true,parent:true,removed:true,open:true,debris:55});
  await capture('blindaje');
  const clear=await page.evaluate(()=>{
    const g=debugGame;
    g.advance(1.5);
    const settled=!g.fragments.debris.visible;
    game.startGame('wuschelkopf','foundry');
    const wall=g.world.colliders.find(c=>c.id==='wall_foundry_1');
    return settled && wall.mesh.visible && wall.active && wall.hp===wall.maxHp &&
     g.decals.bulletPool.every(d=>!d.mesh.visible);
  });
  assert.ok(clear,'Fragmentos y marcas al reiniciar');
  console.log('OK · Blindaje destruido sin colisión residual. Marcas ancladas al montacargas.');
  const signals=await page.evaluate(()=>{
    const g=debugGame;
    game.startGame('crisnow','spire');
    game.teleportToCheckpoint(5);
    place(-6.2,15.2,-198,0);
    const switches=g.world.switches.filter(s=>s.def.triggerId.startsWith('spire_gate_'));
    const segments=g.world.colliders.filter(c=>c.id.startsWith('laser_gate_'));
    const test=()=>segments.filter(c=>c.active).length;
    window.pair=[test()];
    g.render();
    return [switches.length,document.querySelectorAll('.aim-guide:not([hidden])').length];
  });
  assert.deepEqual(signals,[2,2]);
  await capture('cierres');
  const pair=await page.evaluate(()=>{
    const g=debugGame;
    const segments=g.world.colliders.filter(c=>c.id.startsWith('laser_gate_'));
    for(const sw of g.world.switches.filter(s=>s.def.triggerId.startsWith('spire_gate_'))){
      g.activateSwitch(sw);
      window.pair.push(segments.filter(c=>c.active).length);
    }
    return window.pair;
  });
  assert.deepEqual(pair,[2,2,0]);
  const stress=await page.evaluate(()=>{
    const g=debugGame;
    game.startGame('wuschelkopf','foundry');g.race.valid=false;g.switchWeapon(2);
    const metrics=[];
    for(let pass=0;pass<6;pass++){
      g.teleportToCheckpoint(0,false);
      place(0,0,-7,-.25);
      g.firingHeld=true;
      let peak=0;
      for(let i=0;i<20;i++){
        g.advance(.1);
        if(i%5===0)peak=Math.max(peak,stats().calls);
      }
      g.firingHeld=false;
      g.advance(3);
      g.teleportToCheckpoint(0,false);
      g.decals.clear();
      metrics.push({...stats(),peak,scene:g.scene.children.length});
    }
    return metrics;
  });
  console.log('Seis ráfagas y reinicios',stress[0],stress.at(-1));
  const a=stress[1],b=stress.at(-1);
  assert.ok(b.scene<=a.scene+1&&b.geometries<=a.geometries+1&&b.textures<=a.textures+1,'Fuga de recursos');
  assert.equal(errors.length,0);
}finally{await browser?.close();server.close()}
