import {launch,inspectPage} from './browser.mjs';
import {build} from 'esbuild';
import {serve} from '../scripts/serve.mjs';
const {url,close}=await serve();
let browser;
try{
  const code=(await build({entryPoints:['tests/route.ts'],target:'es2022',platform:'browser',format:'iife',bundle:true,globalName:'route',write:false})).outputFiles[0].text;
  browser=await launch();
  const profile=process.argv[2]==='profile';
  const viewport=profile?{width:Number(process.argv[3]||1366),height:Number(process.argv[4]||768)}:{width:1024,height:640};
  const page=await browser.newPage({viewport});
  inspectPage(page);
  await page.goto(url,{timeout:120000});
  await page.waitForFunction(()=>window.game&&window.debugGame,undefined,{timeout:120000});
  await page.addScriptTag({content:code});
  const [runner,zone,detail]=process.argv.slice(2);
  if(profile){
    await page.locator('#btn-open-runners').click();
    await page.waitForTimeout(300);

    const cdp=await browser.newBrowserCDPSession();
    const events=[];
    cdp.on('Tracing.dataCollected',p=>{for(const e of p.value)if((e.dur||0)>9000||e.ph==='M'||e.cat==='blink.user_timing')events.push(e)});
    await cdp.send('Tracing.start',{categories:'devtools.timeline,blink.user_timing,blink,renderer.scheduler,gpu,disabled-by-default-gpu.service,disabled-by-default-gpu.device,disabled-by-default-devtools.timeline,cc,viz,v8,media',transferMode:'ReportEvents',options:'record-as-much-as-possible'});
    const data=await page.evaluate(async short=>{
      const g=debugGame, r=g.renderer,frames=[],spikes=[],step=1000/120;
      g.requestPointerLockSafe=()=>{};
      const run=window.route.traverse('wuschelkopf');
      const next=()=>new Promise(ok=>requestAnimationFrame(ok));

      performance.mark('RUSTSTART');
      let res=run.next(),previous=await next(),remainder=0;
      r.info.autoReset=false;
      while(!res.done&&frames.length<20000){
        const now=await next(),dt=now-previous;
        if(dt>40&&spikes.length<30)spikes.push([+g.elapsed.toFixed(2),+dt.toFixed(1),frames.at(-1)?.slice(2),r.info.programs.length,g.audio.cache.size,performance.getEntriesByType('resource').length]);
        if(short&&g.checkpoint>=3)break;
        const cpu=performance.now();
        previous=now;
        remainder+=Math.min(100,dt);
        while(remainder>=step&&!res.done){res=run.next();remainder-=step}
        if(res.done)break;
        const update=performance.now();
        r.info.reset();
        g.adaptResolution(dt/1000);
        g.render();
        frames.push([res.value,dt,r.info.render.calls,r.info.render.triangles,g.resolution,r.info.memory.geometries,r.info.memory.textures,+(update-cpu).toFixed(1),+(performance.now()-update).toFixed(1)]);
      }
      const summarize=list=>{
        const sorted=list.map(f=>f[1]).sort((a,b)=>a-b);
        const max=i=>Math.max(...list.map(f=>f[i]));
        const ms=sorted.reduce((a,b)=>a+b,0);
        return {frames:list.length,fps:+(list.length*1000/ms).toFixed(1),p95:+sorted[Math.floor(.95*list.length)]?.toFixed(1),over50:sorted.filter(s=>s>50).length,maxMs:+max(1).toFixed(1),calls:max(2),triangles:max(3),minScale:Math.min(...list.map(f=>f[4])),geos:max(5),textures:max(6)};
      };
      return {result:res.value,spikes,all:summarize(frames),areas:Array.from(new Set(frames.map(f=>f[0]))).map(zone=>[zone,summarize(frames.filter(f=>f[0]===zone))])};
    },process.argv[5]==='short');

    const finished=new Promise(r=>cdp.once('Tracing.tracingComplete',r));await cdp.send('Tracing.end');await finished;
    const start=events.find(e=>e.name==='RUSTSTART')?.ts??events[0].ts;
    const labels=Object.fromEntries(events.filter(e=>e.name==='thread_name').map(e=>[e.tid,e.args.name]));
    const heavy=events.filter(e=>e.dur>30000).map(e=>[+((e.ts-start)/1e3).toFixed(1),+(e.dur/1000).toFixed(1),labels[e.tid]||e.tid,e.name,e.args?.data?.functionName||'']);
    console.log('Spikes',JSON.stringify(data.spikes));
    console.log(heavy.slice().sort((a,b)=>b[1]-a[1]).slice(0,54).map(x=>x.join(' ')).join('\n'));
    const fs=await import('node:fs');fs.writeFileSync('E:/Codex/Temp/RustFall-revision/trace.json',JSON.stringify({heavy,events:events.filter(e=>e.dur>30000)}));
    
    if(process.argv[5]!=='short'&&(!data.result?.victory||data.result?.deaths))process.exitCode=1;
  }else if(runner==='matrix'){
    for(const mode of ['trial','practice']){
      for(const [i,zone] of ['foundry','spire','void','reactor','citadel'].entries()){
        for(const id of mode==='practice'?['ospen']:['ospen','wuschelkopf','crisnow','nocode']){
          const r=await page.evaluate(([id,zone,mode])=>window.route.play(id,zone,false,mode),[id,zone,mode]);
          const pass=r.victory&&!r.deaths&&r.points.length===4&&r.points[3]===3*(i+1)&&(mode==='trial'?r.record>0:!r.record&&!r.kills);
          if(!pass){console.error('ERROR',JSON.stringify(r));process.exitCode=1}
          else console.log(mode,zone,id,r.elapsed,'s',r.kills,'bajas');
        }
      }
    }
  } else for (const name of runner&&runner!=='all'?[runner]:['wuschelkopf','ospen','crisnow','nocode']){
    const result=await page.evaluate(([name,zone,detail])=>window.route.play(name,zone||'foundry',!!detail),[name,zone,detail]);
    console.log(JSON.stringify(result));
    if(!result.victory||result.deaths||(!zone&&(result.points.length!==16||result.launches!==7||result.switches!==5)))process.exitCode=1;
  }
} finally {await browser?.close();close()}
