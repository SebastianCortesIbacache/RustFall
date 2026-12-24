import assert from 'node:assert/strict';
import {join} from 'node:path';
import {mkdir} from 'node:fs/promises';
import {build} from 'esbuild';
import {launch,inspectPage} from './browser.mjs';
import {serve} from '../scripts/serve.mjs';

const out=process.argv[2];
const server=await serve(0,true);
let browser;
try{
  browser=await launch();
  if(out)await mkdir(out,{recursive:true});
  const page=await browser.newPage({viewport:{width:1366,height:768}});
  const errors=inspectPage(page);
  const code=(await build({entryPoints:['tests/route.ts'],format:'iife',bundle:true,globalName:'route',write:false})).outputFiles[0].text;
  const open=async()=>{
    await page.goto(server.url,{timeout:120000});
    await page.waitForFunction(()=>window.game&&window.debugGame,undefined,{timeout:120000});
    await page.addScriptTag({content:code});
    await page.evaluate(()=>{
      const g=debugGame;
      cancelAnimationFrame(g.rafId);
      g.requestPointerLockSafe=()=>{};
    });
  };
  const shot=async label=>{
    if(!out)return;
    await page.waitForTimeout(160);
    await page.screenshot({path:join(out,label+'.jpg'),type:'jpeg',quality:94});
  };
  await open();
  await page.locator('#btn-open-worlds').click();
  await shot('zonas');
  const result=await page.evaluate(()=>window.route.play('wuschelkopf','foundry',false,'trial'));
  assert.ok(result.victory&&result.record>0);
  await shot('fin-contrarreloj');
  await page.locator('#btn-continue-route').click();
  assert.deepEqual(await page.evaluate(()=>[debugGame.currentZone,debugGame.race.mode,debugGame.elapsed]),['spire','trial',0]);
  await page.evaluate(()=>debugGame.returnToMenu());
  // A new document must resolve a fresh set of GPU resources from the persisted run.
  await open();
  const pb=await page.evaluate(()=>debugGame.race.best('trial','foundry','wuschelkopf'));
  assert.equal(pb,result.record);
  await page.locator('[id=btn-open-worlds]').click();
  await page.locator('[data-mode=trial]').click();
  await page.locator('#btn-worlds-play').click();
  await page.waitForFunction(()=>!!debugGame.ghost.rig,undefined,{timeout:30000});
  const ghost=await page.evaluate(()=>{
    const g=debugGame;
    g.race.started=true;g.advance(.74);g.render();
    const rig=g.ghost.rig;
    const shown=rig.root.visible;
    g.updateSettings({ghost:false});g.advance(1/30);
    const hidden=!rig.root.visible;
    g.updateSettings({ghost:true});g.advance(1/30);g.render();
    return {shown,hidden,restored:rig.root.visible};
  });
  assert.deepEqual(ghost,{shown:true,hidden:true,restored:true});
  await shot('fantasma');
  await page.evaluate(()=>{
    const g=debugGame;
    g.returnToMenu();g.selectMode('practice');
    game.startGame('ospen','citadel');g.pause();
  });
  await shot('tramos');
  await page.setViewportSize({width:844,height:390});
  await shot('tramos-movil');
  await page.locator('#practice-stages button[data-stage="2"]').click();
  assert.deepEqual(await page.evaluate(()=>[debugGame.checkpoint,debugGame.elapsed,debugGame.world.enemies.some(e=>e.alive)]),[14,0,false]);
  await page.keyboard.press('t');
  assert.equal(await page.evaluate(()=>debugGame.checkpoint),14);
  const finish=await page.evaluate(()=>{
    const g=debugGame;
    const screens=[];
    // Flank, too high, behind the doorway, back through the aperture.
    for(const [x,y,z] of [[-1.5,41.2,-653.1],[-5,45.7,-653.1],[-5,41.2,-654.7],[-5,41.2,-653.75]]){
      g.motion.reset(x,y,z);
      g.checkPortalsAndHazards();
      screens.push(g.screen);
    }
    return screens;
  });
  assert.deepEqual(finish,['playing','playing','playing','gameover']);
  await shot('practica-fin');
  await page.locator('#btn-continue-route').click();
  const next=await page.evaluate(()=>[debugGame.race.mode,debugGame.currentZone,debugGame.checkpoint,
    debugGame.world.enemies.some(e=>e.alive),debugGame.race.best('practice','citadel','ospen')]);
  assert.deepEqual(next,['trial','citadel',12,true,0]);
  assert.equal(await page.locator('#practice-tab').isVisible(),false);
  assert.deepEqual(errors,[]);
  console.log('OK · Marcas y fantasma tras recargar, pausa por tramos, paso a contrarreloj y llegada por el interior del arco.');
}finally{await browser?.close();server.close()}
