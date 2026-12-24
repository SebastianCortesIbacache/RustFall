import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { extname,resolve,join } from 'node:path';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..',import.meta.url)));
const out=resolve(process.argv[2]||'dist/portable');
await mkdir(out,{recursive:true});

const mime={'.webp':'image/webp','.glb':'model/gltf-binary','.mp3':'audio/mpeg','.wav':'audio/wav','.ttf':'font/ttf'};
const loadText=f=>readFile(f,'utf8');
const [css,source,bundle,world,ghost,three,fonts]=await Promise.all([
  'ui.css','index.html','dist/bundle.js','src/worldBuilder.ts','src/ghost.ts','node_modules/three/LICENSE','assets/fonts/OFL.txt'
].map(loadText));
if(bundle.includes('sourceMappingURL=data:')||bundle.includes('debugGame'))throw new Error('La edición portátil requiere npm run build.');

let html=source.replace('<link rel="stylesheet" href="ui.css">',()=>'<style>\n'+css+'\n</style>');
const domPaths=new Set([...html.matchAll(/(?:src=|href=|url\()["'](assets\/[^"']+\.(?:ttf|webp))["']/g)].map(m=>m[1]));
for(const path of domPaths){
  const data=(await readFile(path)).toString('base64');
  html=html.replaceAll(path,'data:'+mime[extname(path)]+';base64,'+data);
}

// The map contains the exact runtime models and textures, plus all mixed sounds.
const paths=new Set([...(world+'\n'+ghost).matchAll(/['"](assets\/[^'"]+\.(?:glb|webp))['"]/g)].map(m=>m[1]));
for(const name of await readdir('assets/audio/mix')){
  if(/\.(mp3|wav)$/i.test(name))paths.add('assets/audio/mix/'+name);
}
for(const name of await readdir('assets/audio')){
  if(name.endsWith('.mp3'))paths.add('assets/audio/'+name);
}
const legacy=/const legacy=new Set\(\[([^\]]+)\]/.exec(await loadText('src/audio.ts'));
if(!legacy)throw new Error('No se ha reconocido la lista de efectos.');
for(const [,id] of legacy[1].matchAll(/'([^']+)'/g))paths.add('assets/audio/'+id+'.wav');

const files={};
for(const path of [...paths].sort()){
  const bytes=await readFile(path);
  if(!bytes.length)throw new Error('Recurso vacío '+path);
  files[path]=[mime[extname(path)],bytes.toString('base64')];
}

function unpack(){
  const element=document.getElementById('rustfall-pack');
  const data=JSON.parse(element.textContent);
  element.remove();
  const cache=new Map();
  window.rustfallResource=path=>{
    const entry=data[path];
    if(cache.has(path))return cache.get(path);
    if(!entry){
      if(path.startsWith('assets/'))throw new Error('Falta el recurso '+path);
      return path;
    }
    const [type,encoded]=entry;
    let bytes;
    if(Uint8Array.fromBase64)bytes=Uint8Array.fromBase64(encoded);
    else{
      const binary=atob(encoded);
      bytes=new Uint8Array(binary.length);
      for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
    }
    delete data[path];
    const url=URL.createObjectURL(new Blob([bytes],{type}));
    cache.set(path,url);
    return url;
  };
}

const licenses=['RustFall','Three.js',three,'Chakra Petch · Space Mono',fonts].join('\n\n');
const scripts=[
  '<script type="application/json" id="rustfall-pack">'+JSON.stringify(files)+'</script>',
  '<script>('+unpack.toString()+')();</script>',
  '<script type="module">'+bundle.replace(/<\/script/gi,'<\\/script')+'</script>',
  '<template id="licenses"><pre>'+licenses.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</pre></template>'
].join('\n');
html=html.replace(/<script id="rustfall-host" type="module">[\s\S]*?<\/script>/,()=>scripts);
if(!html.includes('id="rustfall-pack"')||/(?:src|href)="(?:assets|dist)\//.test(html))throw new Error('Referencias externas en el HTML');
await writeFile(join(out,'RustFall.html'),html);
await writeFile(join(out,'LICENCIAS.txt'),licenses);
console.log(join(out,'RustFall.html'),(Buffer.byteLength(html)/1048576).toFixed(1),'MiB',new Set([...domPaths,...paths]).size,'recursos locales.');
