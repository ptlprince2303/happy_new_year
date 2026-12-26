import { renderLanternView } from './lanternView.js';
import { PAGE07_DATA } from '../../data/config.js';
import { getState, setState } from '../../core/state.js';
import { mountSkyCanvas } from '../../effects/skyCanvasController.js';

export function mountPage07(stageEl, { goToPage }) {
  const { page, canvas, form, input, nextBtn, markReleased } = renderLanternView();
  stageEl.appendChild(page);

  const skyController = mountSkyCanvas(canvas);

  if (getState().savedWish) {
    markReleased();
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const wish = input.value.trim() || PAGE07_DATA.defaultWish;
    setState({ savedWish: wish });
    skyController.releaseWish(wish);
    markReleased();
    input.value = '';
  });

  nextBtn.addEventListener('click', () => goToPage(8));

  return () => {
    skyController.destroy();
  };
}
