import {createServer} from 'node:http';
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import {spawn} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {resolve,sep,extname} from 'node:path';

const root=fileURLToPath(new URL('..',import.meta.url));
const types={
  '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8',
  '.js':'text/javascript; charset=utf-8','.webp':'image/webp','.png':'image/png',
  '.jpg':'image/jpeg','.woff2':'font/woff2','.ttf':'font/ttf','.otf':'font/otf',
  '.glb':'model/gltf-binary','.mp3':'audio/mpeg','.wav':'audio/wav','.ogg':'audio/ogg',
  '.svg':'image/svg+xml','.ico':'image/x-icon','.json':'application/json',
};

export async function serve(port=0,dev=false) {
  const server=createServer(async(req,res)=>{
    const reject=code=>{res.writeHead(code);res.end()};
    try {
      const host=req.headers.host?.split(':')[0];
      if(host!=='localhost' && host!=='127.0.0.1')return reject(403);
      if(!['GET','HEAD'].includes(req.method))return reject(405);
      let rel=decodeURIComponent(new URL(req.url,'http://127.0.0.1/').pathname).slice(1) || 'index.html';
      if (rel==='favicon.ico')return reject(204);
      if (!/^(?:index\.html|ui\.css|dist\/bundle\.js|assets\/.+)$/.test(rel)||
          rel.includes('..')||/[\\:\0]/.test(rel))return reject(404);
      // Test-only inspection hooks never go into the playable release.
      if(dev && rel==='dist/bundle.js')rel='dist/dev.js';
      const file=resolve(root,rel);
      if(!file.startsWith(root.endsWith(sep)?root:root+sep))return reject(403);
      const info=await stat(file);
      if(!info.isFile())return reject(404);
      const etag='W/"'+info.size.toString(16)+'-'+info.mtimeMs.toString(16)+'"';
      if(!req.headers.range && req.headers['if-none-match']===etag){
        res.writeHead(304,{'ETag':etag,'Cache-Control':'no-cache'});
        res.end();
        return;
      }
      const headers={
        'ETag':etag,
        'Content-Type':types[extname(file).toLowerCase()]??'application/octet-stream',
        'X-Content-Type-Options':'nosniff','Cache-Control':'no-cache',
        'Accept-Ranges':'bytes','Content-Length':info.size
      };
      let start=0, end=info.size-1;
      const range=req.headers.range;
      if (range){
        const m=/^bytes=(\d*)-(\d*)$/.exec(range);
        if(!m||!(m[1]||m[2]))return reject(416);
        start=m[1]?Number(m[1]):Math.max(0,info.size-Number(m[2]));
        end=m[1]&&m[2]?Math.min(end,Number(m[2])):end;
        if(start>end){res.setHeader('Content-Range','bytes */'+info.size);return reject(416)}
        headers['Content-Range']='bytes '+start+'-'+end+'/'+info.size;
        headers['Content-Length']=end-start+1;
      }
      res.writeHead(range?206:200,headers);
      if(req.method==='HEAD'||info.size===0)return res.end();
      const stream=createReadStream(file,{start,end});
      res.on('close',()=>stream.destroy());
      stream.on('error',()=>res.destroy()).pipe(res);
    } catch(err){ if(!res.headersSent)reject(err.code==='ENOENT'?404:400);else res.destroy() }
  });
  await new Promise((ok,fail)=>{
    server.once('error',fail);
    server.listen(port,'127.0.0.1',()=>{server.off('error',fail);ok()});
  });
  return {url:'http://127.0.0.1:'+server.address().port+'/',close:()=>{
    server.close();server.closeAllConnections();
  }};
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  const launch=async(port)=>{
    try{return await serve(port,process.argv.includes('--dev'))}catch(e){
      if(e.code==='EADDRINUSE' && port<4880)return launch(port+1);
      throw e;
    }
  };
  const {url}=await launch(4875);
  console.log('RustFall    '+url+'\nMantén esta ventana abierta mientras juegas. Ctrl+C para detener el servidor.');
  if(process.argv.includes('--open')){
    const [app,...args]=process.platform==='win32'?['rundll32.exe','url.dll,FileProtocolHandler',url]:
      [process.platform==='darwin'?'open':'xdg-open',url];
    const child=spawn(app,args,{stdio:'ignore',windowsHide:true,detached:true});
    child.on('error',()=>console.log('Abre la dirección anterior en un navegador compatible con WebGL 2.'));
    child.unref();
  }
}
