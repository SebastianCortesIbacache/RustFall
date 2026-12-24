// First input in a fresh browser process, using the release player and actual DOM.
import assert from 'node:assert/strict';
import {launch,inspectPage} from './browser.mjs';
import {serve} from '../scripts/serve.mjs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const server=await serve();
let browser;
try{
  browser=await launch();
  const page=await browser.newPage({viewport:{width:1366,height:768}});
  const errors=inspectPage(page);
  const input=process.argv[2];
  await page.addInitScript(()=>{
    const t=window.timing={long:[],frames:[],open:0,click:0,ready:0};
    new PerformanceObserver(l=>l.getEntries().forEach(e=>t.long.push([Math.round(e.startTime),Math.round(e.duration)]))).observe({type:'longtask'});
    let last=0;
    function sample(now){
      if(window.game&&!t.ready)t.ready=Math.round(performance.now());
      if(last){
        const delta=now-last;
        t.frames.push([Math.round(now),+delta.toFixed(1)]);
      }
      last=now;requestAnimationFrame(sample);
    }
    requestAnimationFrame(sample);
    document.addEventListener('click',e=>{
      if(e.target.closest('#btn-start'))t.click=Math.round(performance.now());
    },true);
  });
  await page.goto(input?pathToFileURL(resolve(input)).href:server.url,{waitUntil:'domcontentloaded',timeout:150000});
  await page.waitForFunction(()=>!!window.game,undefined,{timeout:150000});
  const data=await page.evaluate(()=>{
    const gl=document.querySelector('canvas').getContext('webgl2');
    return {driver:gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL),
      network:+(performance.getEntriesByType('resource').reduce((sum,r)=>sum+r.transferSize,0)/1048576).toFixed(2)};
  });
  await page.click('#btn-start');
  await page.keyboard.down('w');
  await page.keyboard.down('Space');
  await page.keyboard.press('f');
  await page.waitForFunction(()=>game.state.elapsed>=3.0);
  const stats=await page.evaluate(()=>{
    const t=window.timing,run=t.frames.filter(a=>a[0]>=t.click);
    const dt=run.map(a=>a[1]).sort((a,b)=>a-b);
    return {ready:t.ready,start:t.click,view:game.state.screen,
      renderFrames:run.length,p95:dt[Math.floor(dt.length*.95)],worst:dt.at(-1),
      after:run.filter(f=>f[1]>42).map(([time,d])=>[time-t.click,d]),
      before:t.frames.filter(a=>a[0]<t.click&&a[1]>80).slice(-4),
      tasks:t.long.filter(([time,d])=>time+d>t.click-2000).slice(-6)};
  });
  assert.equal(stats.view,'playing');
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({...data,...stats}));
}finally{await browser?.close();server.close()}
