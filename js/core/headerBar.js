import { el } from './dom.js';
import { getState, setState, subscribeState } from './state.js';
import { toggleAmbientMusic } from '../audio/ambientLoop.js';
import { playSparkleBurst } from '../audio/soundEffects.js';
import { launchConfettiBurst } from '../effects/confettiBursts.js';
import { updateStarfieldMode } from '../effects/starfieldCanvas.js';
import { renderIcon } from '../icons/index.js';

export function mountHeaderBar(rootEl) {
  const soundBtn = el('button', 'glass-pill', {
    type: 'button',
    'aria-label': 'Toggle ambient music',
  });
  const counterPill = el('span', 'page-counter-pill');
  const previewBtn = el('button', 'glass-pill', { type: 'button' });

  const leftGroup = el('div', 'top-header-group', {}, [soundBtn, counterPill]);
  const rightGroup = el('div', 'top-header-group', {}, [previewBtn]);
  const header = el('header', 'top-header', {}, [leftGroup, rightGroup]);

  soundBtn.addEventListener('click', () => {
    const playing = toggleAmbientMusic();
    setState({ isMusicPlaying: playing });
  });

  previewBtn.addEventListener('click', () => {
    const { previewMidnight, page, realMidnightReached } = getState();
    const next = !previewMidnight;
    setState({ previewMidnight: next });
    updateStarfieldMode(next || realMidnightReached || page >= 7);

    if (next) {
      playSparkleBurst();
      launchConfettiBurst({ count: 70, originY: 0.25 });
    }
  });

  const render = (state) => {
    soundBtn.innerHTML = `${renderIcon(
      state.isMusicPlaying ? 'volumeOn' : 'volumeOff',
      state.isMusicPlaying ? 'icon icon-sm icon-gold' : 'icon icon-sm'
    )}<span class="sound-label-desktop">${state.isMusicPlaying ? 'Sound On' : 'Sound Off'}</span>`;

    counterPill.textContent = `Page ${state.page} / ${state.totalPages}`;

    previewBtn.style.display = state.page >= 2 ? 'inline-flex' : 'none';
    previewBtn.classList.toggle('is-active', state.previewMidnight);
    previewBtn.innerHTML = `${renderIcon('sparkles', 'icon icon-sm icon-gold')}<span>Preview Midnight Magic 🎆</span>`;
  };

  render(getState());
  subscribeState(render);
  rootEl.appendChild(header);
}
