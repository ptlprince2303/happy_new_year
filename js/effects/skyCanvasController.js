import { createFireworkEngine } from './fireworkEngine.js';
import { createLanternRenderer } from './lanternRenderer.js';
import { playLanternRelease } from '../audio/fireworkAudio.js';

export function mountSkyCanvas(canvasEl) {
  const ctx = canvasEl.getContext('2d');
  const fireworks = createFireworkEngine();
  const lanterns = createLanternRenderer(fireworks);

  let width = 0;
  let height = 0;
  let animId = null;
  let tick = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvasEl.width = width * dpr;
    canvasEl.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const render = () => {
    tick += 1;
    ctx.clearRect(0, 0, width, height);
    fireworks.updateAndDraw(ctx);
    lanterns.updateAndDraw(ctx, tick, height);
    animId = requestAnimationFrame(render);
  };

  const onSkyTap = (e) => {
    if (e.target === canvasEl) {
      fireworks.launch(e.clientX, e.clientY, true);
    }
  };

  resize();
  render();
  window.addEventListener('resize', resize);
  canvasEl.addEventListener('click', onSkyTap);

  return {
    releaseWish(wish) {
      lanterns.release(wish);
      playLanternRelease();
      window.setTimeout(() => fireworks.launch(width * 0.26, height * 0.24, false), 220);
      window.setTimeout(() => fireworks.launch(width * 0.74, height * 0.21, false), 550);
      window.setTimeout(() => fireworks.launch(width * 0.5, height * 0.16, false), 920);
      window.setTimeout(() => fireworks.launch(width * 0.34, height * 0.3, true), 1350);
    },
    destroy() {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      canvasEl.removeEventListener('click', onSkyTap);
    },
  };
}
