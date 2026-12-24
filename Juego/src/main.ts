import { RustFallGame } from './game';

declare const __DEV__: boolean;

async function bootstrap(): Promise<void> {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement | null;
  if (!canvas) throw new Error('Missing #game-canvas');

  try {
    await document.fonts.ready;
  } catch {
    // Continue if font readiness rejects
  }

  const game = new RustFallGame(canvas);
  if (__DEV__) Object.assign(window, {debugGame: game});
  await game.init();
}

bootstrap().catch((err) => {
  console.error('Error al iniciar RustFall:', err);
  const panel=document.querySelector<HTMLElement>('#menu-view-home .industrial-hub');
  if(!panel)return;
  document.querySelectorAll('.overlay').forEach(o=>o.classList.toggle('visible',o.id==='title-overlay'));
  const title=document.getElementById('title-overlay')!;
  title.inert=false;
  title.dataset.view='home';
  panel.setAttribute('role','alert');
  const retry=document.createElement('button');
  retry.className='hub-btn-primary';
  retry.textContent='REINTENTAR';
  retry.onclick=()=>location.reload();
  const status=document.createElement('p');
  status.textContent=String(err).toLowerCase().includes('webgl')?
    'No se pudo iniciar el motor 3D. Comprueba que WebGL 2 y la aceleración gráfica están disponibles.':
    'La carga de RustFall se interrumpió. Comprueba los archivos del juego y vuelve a intentarlo.';
  panel.replaceChildren(status,retry);
});
