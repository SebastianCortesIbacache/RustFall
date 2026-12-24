import {pathToFileURL} from 'node:url';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {launch,inspectPage} from './browser.mjs';

const browser=await launch();
const input=resolve(process.argv[2]||'dist/portable/RustFall.html');
const out=process.argv[3]??'';
if(out)await mkdir(out,{recursive:true});
try{
  const context=await browser.newContext({viewport:{width:1366,height:768},offline:true});
  const page=await context.newPage();
  const shot=async name=>{if(out)await page.screenshot({path:join(out,name+'.jpg'),type:'jpeg',quality:90})};
  const errors=inspectPage(page,true);
  page.setDefaultTimeout(50000);
  // Capture the actual signal after the limiter, plus HTMLAudioElement playback.
  await page.addInitScript(()=>{
    const connect=AudioNode.prototype.connect;
    AudioNode.prototype.connect=function(dest,...args){
      if(dest instanceof AudioDestinationNode){
        const meter=this.context.createAnalyser();meter.fftSize=4096;
        connect.call(this,meter);window.meter=meter;
      }
      return connect.call(this,dest,...args);
    };
    window.audioClips=[];
    const play=HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play=function(){
      if(!window.audioClips.includes(this))window.audioClips.push(this);
      return play.call(this);
    };
    window.volume=()=>{
      if(!window.meter)return -1;
      const a=new Float32Array(4096);
      window.meter.getFloatTimeDomainData(a);
      return +Math.max(...a.map(Math.abs)).toFixed(5);
    };
    window.decodeCount=0;
    const decode=BaseAudioContext.prototype.decodeAudioData;
    BaseAudioContext.prototype.decodeAudioData=async function(...args){
      const data=await decode.apply(this,args);window.decodeCount++;return data;
    };
  });
  const start=Date.now();
  await page.goto(pathToFileURL(input).href,{waitUntil:'domcontentloaded',timeout:180000});
  await page.waitForFunction(()=>!!window.game,undefined,{timeout:180000});
  assert.ok(await page.evaluate(()=>!navigator.onLine&&!window.debugGame&&Array.from(document.images).every(i=>i.complete&&i.naturalWidth)));
  console.log('Inicio sin red',Date.now()-start,'ms');
  await shot('inicio');
  await page.locator('#btn-open-worlds').click();
  await page.waitForTimeout(320);await shot('mundos');
  await page.locator('#btn-worlds-to-runners').click();
  await page.locator('[data-runner=crisnow]').click();
  await page.waitForTimeout(220);await shot('corredores');
  await page.locator('#btn-runners-play').click();
  await page.waitForFunction(()=>game.state.screen==='playing');
  await page.waitForTimeout(1100);
  assert.equal(await page.evaluate(()=>game.state.elapsed),0);
  await shot('salida');
  await page.keyboard.down('w');await page.waitForTimeout(300);await page.keyboard.up('w');
  await page.waitForFunction(()=>game.state.player.z<-2.05);
  await page.keyboard.press('z');
  await page.mouse.wheel(0,-80);
  await page.waitForFunction(()=>game.state.zoomed&&game.state.zoomLevel===1);
  await page.keyboard.press('z');
  await page.keyboard.press('3');
  await page.waitForFunction(()=>game.state.weapon==='railgun');
  await page.keyboard.press('f');await page.waitForTimeout(150);
  await page.keyboard.press('r');
  await page.keyboard.press('p');
  await page.waitForFunction(()=>game.state.screen==='paused');
  await shot('pausa');
  const paused=await page.evaluate(()=>game.state.elapsed);
  await page.waitForTimeout(220);
  assert.equal(await page.evaluate(()=>game.state.elapsed),paused);
  await page.locator('#settings-pause .cfg-tab').nth(1).click();
  await page.locator('#opt-fov-pause').fill('84');
  await page.locator('#btn-resume').click();
  await page.waitForFunction(()=>game.state.screen==='playing'&&game.state.settings.fov===84);
  await page.waitForFunction(()=>volume()>0.002);
  const levels=[await page.evaluate(()=>volume())];
  await page.keyboard.press('m');await page.waitForTimeout(550);
  levels.push(await page.evaluate(()=>volume()));
  await page.keyboard.press('m');await page.waitForTimeout(550);
  levels.push(await page.evaluate(()=>volume()));
  console.log('Salida · silencio · salida',levels);
  assert.ok(levels[1]<0.0003&&levels[2]>0.001);
  for(const [i,name] of ['foundry','spire','void','reactor','citadel'].entries()){
    await page.evaluate(i=>game.teleportToCheckpoint(i*3),i);
    await page.waitForFunction(name=>{
      const song=window.audioClips.at(-1);
      return game.state.musicTrack===name&&game.state.zone===name&&!song?.paused&&song?.currentTime>0.22;
    },name);
    await page.waitForTimeout(450);
    const stats=await page.evaluate(()=>[game.state.zone,window.volume(),window.audioClips.at(-1).currentTime,window.decodeCount]);
    console.log('Música',...stats);
    await shot(name);
  }
  assert.ok(await page.evaluate(()=>window.decodeCount)>48);
  await page.evaluate(()=>window.dispatchEvent(new Event('blur')));
  await page.waitForFunction(()=>game.state.screen==='paused');
  await page.locator('#btn-respawn').click();
  await page.waitForFunction(()=>game.state.screen==='playing');
  assert.equal(await page.evaluate(()=>game.state.checkpoint),12);
  await page.reload({waitUntil:'domcontentloaded',timeout:180000});
  await page.waitForFunction(()=>!!window.game,undefined,{timeout:180000});
  assert.equal(await page.evaluate(()=>game.state.settings.fov),84);
  assert.equal(errors.length,0);
  console.log('Carga local, pausa, teclado, zoom, mezcla, zonas, reaparición y persistencia correctas.');
} finally {await browser.close()}
