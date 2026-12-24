// Check the exact files and HTTP semantics used by the launcher.
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {serve} from '../scripts/serve.mjs';

const root=fileURLToPath(new URL('..',import.meta.url));
process.chdir(root);
const file='assets/audio/mix/void.mp3';
const original=await readFile(file);
const app=await serve();
try{
  const get=(target,opts)=>fetch(app.url+target,opts);
  const index=await get('');
  assert.equal(index.status,200);
  assert.equal(await index.text(),await readFile('index.html','utf8'));
  const code=await (await get('dist/bundle.js')).text();
  assert.ok(code.length>90000&&!code.includes('debugGame')&&!code.includes('sourceMappingURL=data:'));
  const head=await get(file,{method:'HEAD'});
  assert.equal(head.headers.get('content-type'),'audio/mpeg');
  const etag=head.headers.get('etag');
  assert.ok(etag);
  assert.equal((await get(file,{headers:{'If-None-Match':etag}})).status,304);
  assert.equal((await get(file,{method:'HEAD',headers:{'If-None-Match':'old'}})).status,200);
  assert.equal(Number(head.headers.get('content-length')),original.length);
  assert.equal(head.headers.get('accept-ranges'),'bytes');
  assert.equal((await head.arrayBuffer()).byteLength,0);
  for(const [range,a,b] of [['0-7',0,7],['137-440',137,440],['-10',original.length-10,original.length-1],[(original.length-3)+'-',original.length-3,original.length-1]]){
    const response=await get(file,{headers:{Range:'bytes='+range}});
    assert.equal(response.status,206);
    assert.equal(response.headers.get('content-range'),'bytes '+a+'-'+b+'/'+original.length);
    const content=Buffer.from(await response.arrayBuffer());
    assert.deepEqual(content,original.subarray(a,b+1));
  }
  assert.equal((await get(file,{headers:{range:'bytes='+original.length+'-'}})).status,416);
  assert.equal((await get('tests/route.mjs')).status,404);
  assert.equal((await get('dist/dev.js')).status,404);
  assert.equal((await get('assets/fonts/OFL.txt',{method:'POST'})).status,405);
  const model=await get('assets/models/runners.glb',{method:'HEAD'});
  assert.equal(model.headers.get('content-type'),'model/gltf-binary');
  console.log('OK · Servidor local, compilación de juego, modelos, carga parcial de audio y archivos de desarrollo.');
}finally{app.close()}
