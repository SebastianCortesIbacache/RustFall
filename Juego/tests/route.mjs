import {launch,inspectPage} from './browser.mjs';
import {build} from 'esbuild';
import {serve} from '../scripts/serve.mjs';
const {url,close}=await serve(0,true);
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
    const data=await page.evaluate(async short=>{
      const g=debugGame, r=g.renderer,frames=[],spikes=[],step=1000/120;
      g.requestPointerLockSafe=()=>{};
      const run=window.route.traverse('wuschelkopf');
      const next=()=>new Promise(ok=>requestAnimationFrame(ok));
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
    console.log(JSON.stringify({viewport,...data}));
    if(process.argv[5]!=='short'&&(!data.result?.victory||data.result?.deaths))process.exitCode=1;
  }else if(runner==='inputs'){
    console.log("Teclado y puntería con una cámara a 60 Hz");
    for(const name of detail&&detail!=='all'?[detail]:['wuschelkopf','ospen','crisnow','nocode']){
      const result=await page.evaluate(([id,area])=>window.route.play(id,area,false,'campaign',0,true),[name,zone||'foundry']);
      console.log(JSON.stringify(result));
      if(!result.victory||result.deaths||(!zone&&(result.points.length!==16||result.launches!==7||result.switches!==5)))process.exitCode=1;
    }
  }else if(runner==='matrix'){
    for(const mode of ['trial','practice']){
      for(const [i,zone] of ['foundry','spire','void','reactor','citadel'].entries()){
        if(mode==='practice')for(const offset of [1,2]){
          const r=await page.evaluate(([zone,offset])=>window.route.play('ospen',zone,false,'practice',offset),[zone,offset]);
          const ok=r.victory&&!r.deaths&&!r.record&&!r.kills&&r.points.length===4-offset&&r.points[0]===3*i+offset;
          if(!ok){console.error('ERROR',JSON.stringify(r));process.exitCode=1}
          else console.log('Práctica',zone,'desde el tramo',offset+1,r.elapsed,'s');
        }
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
