import { getState, setState } from './state.js';
import { runPageTransition } from './transitionManager.js';
import { getPageDefinition } from '../pages/registry.js';
import { clearNode } from './dom.js';
import { updateStarfieldMode } from '../effects/starfieldCanvas.js';

let stageEl = null;
let activeCleanup = null;

export function initRouter(stageElement) {
  stageEl = stageElement;
  renderCurrentPage(false);

  window.addEventListener('keydown', (e) => {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight') nextPage();
    if (e.key === 'ArrowLeft') prevPage();
  });
}

export function goToPage(targetPage) {
  const state = getState();
  const clamped = Math.max(1, Math.min(state.totalPages, targetPage));
  if (clamped === state.page) return;

  const direction = clamped > state.page ? 1 : -1;
  setState({ page: clamped, direction });

  runPageTransition({
    stageEl,
    direction,
    onSwap: () => {
      renderCurrentPage(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
  });
}

export function nextPage() {
  const { page, totalPages } = getState();
  if (page < totalPages) goToPage(page + 1);
}

export function prevPage() {
  const { page } = getState();
  if (page > 1) goToPage(page - 1);
}

export function renderCurrentPage() {
  if (!stageEl) return;

  if (typeof activeCleanup === 'function') {
    activeCleanup();
    activeCleanup = null;
  }

  const state = getState();
  updateStarfieldMode(state.previewMidnight || state.realMidnightReached || state.page >= 7);

  clearNode(stageEl);
  const pageModule = getPageDefinition(state.page);
  if (pageModule && typeof pageModule.mount === 'function') {
    activeCleanup = pageModule.mount(stageEl, { goToPage, nextPage, prevPage });
  }
}
