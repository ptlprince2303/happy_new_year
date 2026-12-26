import { mountStarfieldCanvas } from './effects/starfieldCanvas.js';
import { mountSparkleSweep } from './effects/sparkleSweep.js';
import { mountCursorGlow } from './effects/cursorGlow.js';
import { mountHeaderBar } from './core/headerBar.js';
import { mountBottomNav } from './core/bottomNav.js';
import { initRouter } from './core/router.js';
import { el } from './core/dom.js';

function bootstrap() {
  const rootEl = document.getElementById('app');
  if (!rootEl) return;

  rootEl.className = 'app-root';

  mountStarfieldCanvas(rootEl);
  mountCursorGlow(rootEl);
  mountSparkleSweep(rootEl);
  mountHeaderBar(rootEl);

  const stageWrap = el('main', 'stage-main');
  const stageEl = el('div', 'page-stage');
  stageWrap.appendChild(stageEl);
  rootEl.appendChild(stageWrap);

  mountBottomNav(rootEl);
  initRouter(stageEl);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
