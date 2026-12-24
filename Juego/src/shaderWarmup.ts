import * as THREE from 'three';
import type { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';

export interface WarmupOptions {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.Camera;
  composer: EffectComposer;
  deferredObjects: THREE.Object3D[];
  status?:(label:string)=>void;
  lowMemory?:boolean;
}

const frame=()=>new Promise<void>(ok=>requestAnimationFrame(()=>ok()));

async function waitForGPU(renderer:THREE.WebGLRenderer) {
  const gl=renderer.getContext() as WebGL2RenderingContext;
  if(!gl.fenceSync)return;
  const fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
  if(!fence)return;
  const start=performance.now();
  gl.flush();
  try{
    while(!gl.isContextLost() && performance.now()-start<12000){
      if(gl.clientWaitSync(fence,0,0)!==gl.TIMEOUT_EXPIRED)break;
      await frame();
    }
  }finally{gl.deleteSync(fence)}
}

/** Link shaders, then submit one small draw for each distinct material/geometry.
 * On ANGLE, linking alone leaves pipeline creation and the first texture uploads
 * on the critical path of the first shot. Keep the original shadow atlas intact.
 */
export async function warmupShaders({renderer,scene,camera,composer,deferredObjects,status,lowMemory}:WarmupOptions) {
  const templates=new THREE.Group();
  for(const object of deferredObjects){
    if(object.parent)continue;
    object.position.set(0,2.25,-2);
    templates.add(object);
  }
  templates.visible=false;
  scene.add(templates);
  const previous=renderer.getRenderTarget();
  const thumbnail=new THREE.WebGLRenderTarget(96,64,{type:composer.readBuffer.texture.type});
  const shadowUpdate=renderer.shadowMap.autoUpdate;
  const saved:[THREE.Object3D,boolean,boolean][]=[];
  const warmed=new Set<string>();
  try {
    renderer.setRenderTarget(composer.readBuffer);
    await renderer.compileAsync(scene,camera);
    renderer.setRenderTarget(previous);
    composer.render();
    status?.('Preparando arsenal');
    await frame();
    renderer.shadowMap.autoUpdate=false;
    scene.traverse(o=>{
      saved.push([o,o.visible,o.frustumCulled]);
      const mesh=o as THREE.Mesh;
      o.visible=true;
      if(!mesh.material)return;
      const mats=Array.isArray(mesh.material)?mesh.material:[mesh.material];
      const id=mats.map(m=>m.uuid).join(',')+'/'+mesh.geometry?.id;
      if(warmed.has(id)){o.visible=false;return}
      warmed.add(id);
      if(lowMemory && Math.abs(o.position.z)>110){o.visible=false;return}
      o.frustumCulled=false;
    });
    renderer.setRenderTarget(thumbnail);
    renderer.render(scene,camera);
    status?.('Ajustando sistemas');
    await waitForGPU(renderer);
  }finally{
    for(const [obj,visible,cull] of saved){obj.visible=visible;obj.frustumCulled=cull}
    renderer.shadowMap.autoUpdate=shadowUpdate;
    renderer.setRenderTarget(previous);
    scene.remove(templates);
    templates.clear();
    thumbnail.dispose();

  }
}
