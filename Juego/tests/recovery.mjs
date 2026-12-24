import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {serve} from '../scripts/serve.mjs';
import {launch,inspectPage} from './browser.mjs';

const out=process.argv[2];
if(out)await mkdir(out,{recursive:true});
const server=await serve(0,true);
const browser=await launch();
try{
  const page=await browser.newPage({viewport:{width:1024,height:640}});
  const errors=inspectPage(page);
  const glWarnings=[];
  page.on('console',m=>{if(m.type()==='warning'&&/WebGL: INVALID|WebGL: GL_|GL_INVALID/.test(m.text()))glWarnings.push(m.text())});
  page.setDefaultTimeout(70000);
  const shot=async name=>{if(out)await page.screenshot({path:join(out,name+'.jpg'),type:'jpeg',quality:93})};
  await page.addInitScript(()=>{
    window.inputs=[];
    window.saved={rustfall_settings:{musicVolume:0.27,quality:'broken',fov:999,mouseSensitivity:null},rustfall_v2_times:{bad:{time:42},campaign_foundry_ospen:{time:'bad',splits:[]}}};
    window.pillowfort={
      storage:{
        get:async(k,defaultValue)=>{
          if(k==='rustfall_settings'){
            const slider=document.getElementById('opt-effects-title');
            slider.value='59';
            slider.dispatchEvent(new Event('input'));
          }
          return window.saved[k]??defaultValue;
        },
        set:async(k,value)=>{
          // Model a slow write during a continuous slider gesture.
          if(value.fov===71)await new Promise(ok=>setTimeout(ok,135));
          return window.saved[k]=structuredClone(value);
        },
      },
      gamepad:{setControls(c){window.inputs.push(c)}},
    };
  });
  await page.goto(server.url);
  await page.waitForFunction(()=>window.game&&window.debugGame);
  const settings=await page.evaluate(()=>game.state.settings);
  assert.deepEqual([settings.musicVolume,settings.quality,settings.fov,settings.mouseSensitivity],[.27,'auto',100,1]);
  assert.deepEqual(await page.evaluate(()=>debugGame.race.board),{});
  assert.equal(settings.effectsVolume,.59);
  assert.equal(await page.evaluate(()=>saved.rustfall_settings.effectsVolume),.59);
  await page.evaluate(()=>{for(const fov of [71,72,74,76])debugGame.updateSettings({fov})});
  await page.waitForFunction(()=>saved.rustfall_settings.fov===76);
  await page.locator('#btn-start').click();
  await page.waitForFunction(()=>game.state.screen==='playing');
  assert.equal(await page.evaluate(()=>inputs.at(-1).a.key),'Space');
  await page.keyboard.down('w');
  await page.waitForFunction(()=>game.state.elapsed>0.38);
  await page.keyboard.up('w');
  await page.waitForTimeout(340);
  assert.equal(await page.evaluate(()=>saved.rustfall_settings.fov),76);
  // Read pixels in the same frame. WebGL does not preserve its default buffer.
  const probe=()=>page.evaluate(()=>{
    const g=debugGame;
    g.render();
    const gl=g.renderer.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
    const a=new Uint8Array(4*w*h);
    gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a);
    let v=0,count=0;
    for(let i=0;i<a.length;i+=124){v+=a[i]+a[i+1]+a[i+2];count++}
    return {level:+(v/(3*count)).toFixed(2),effects:!g.composerFailed,env:g.scene.environment?.uuid};
  });
  await shot('antes');
  const before=await probe();
  assert.ok(before.level>5&&before.effects&&before.env,JSON.stringify(before));
  await page.evaluate(()=>{
    window.loss=debugGame.renderer.getContext().getExtension('WEBGL_lose_context');
    loss.loseContext();
  });
  await page.waitForFunction(()=>debugGame.contextLost&&game.state.screen==='paused');
  const saved=await page.evaluate(()=>[game.state.elapsed,game.state.checkpoint,game.state.player.z,game.state.hp]);
  assert.equal(await page.evaluate(()=>inputs.at(-1)),null);
  assert.equal(await page.locator('#graphics-recovery').isVisible(),true);
  await page.keyboard.press('p');
  assert.equal(await page.evaluate(()=>game.state.screen),'paused');
  await page.waitForTimeout(180);
  await page.evaluate(()=>loss.restoreContext());
  await page.waitForFunction(()=>!debugGame.contextLost);
  assert.deepEqual(await page.evaluate(()=>[game.state.elapsed,game.state.checkpoint,game.state.player.z,game.state.hp]),saved);
  await page.locator('#btn-resume').click();
  await page.waitForFunction(()=>game.state.screen==='playing'&&game.state.elapsed>0.95);
  await page.waitForTimeout(500);
  const after=await probe();
  await shot('despues');
  console.log({before,after});
  assert.ok(after.level>5&&after.effects&&after.env);
  assert.notEqual(after.env,before.env,'Se deben reconstruir los reflejos del cielo.');
  assert.equal(await page.locator('#graphics-recovery').count(),0);
  assert.equal(glWarnings.length,0,glWarnings[0]);
  await page.keyboard.press('p');
  await page.waitForFunction(()=>game.state.screen==='paused');
  await page.evaluate(()=>{
    pillowfort.storage.set=async()=>{throw new Error('No hay puente de guardado')};
    debugGame.updateSettings({fov:81});
  });
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem('rustfall_settings'))?.fov===81);
  assert.equal(errors.length,0);
  console.log('OK · Puente de Pillowfort simulado, opciones inválidas, guardado local alternativo y recuperación 3D.');
}finally{await browser.close();server.close()}
