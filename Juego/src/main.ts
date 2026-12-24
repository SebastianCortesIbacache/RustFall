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
  const button = document.getElementById('btn-start') as HTMLButtonElement;
  if (button) {
    button.textContent = 'ERROR AL CARGAR · REINTENTAR';
    button.disabled = false;
    button.onclick = () => location.reload();
  }
  const status = document.getElementById('load-status');
  if (status) status.textContent = location.protocol === 'file:' ? 'Inicia el juego con Jugar RustFall.cmd' : 'Comprueba WebGL 2 y vuelve a intentarlo.';
});
