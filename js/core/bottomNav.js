import { el } from './dom.js';
import { getState, subscribeState } from './state.js';
import { goToPage, nextPage, prevPage } from './router.js';
import { renderIcon } from '../icons/index.js';

export function mountBottomNav(rootEl) {
  const prevBtn = el('button', 'nav-arrow-btn', {
    type: 'button',
    'aria-label': 'Previous page',
    html: renderIcon('chevronLeft', 'icon'),
  });

  const dotsWrap = el('div', 'nav-dots');
  const nextBtn = el('button', 'nav-arrow-btn', {
    type: 'button',
    'aria-label': 'Next page',
    html: renderIcon('chevronRight', 'icon'),
  });

  const pill = el('div', 'bottom-nav-pill', {}, [prevBtn, dotsWrap, nextBtn]);
  const nav = el('nav', 'bottom-nav', { 'aria-label': 'Page navigation' }, [pill]);

  prevBtn.addEventListener('click', prevPage);
  nextBtn.addEventListener('click', nextPage);

  const dots = [];
  for (let i = 1; i <= 10; i++) {
    const dot = el('button', 'nav-dot', {
      type: 'button',
      'aria-label': `Go to page ${i}`,
    });
    dot.addEventListener('click', () => goToPage(i));
    dots.push(dot);
    dotsWrap.appendChild(dot);
  }

  const render = (state) => {
    nav.style.display = state.page > 1 ? 'flex' : 'none';
    prevBtn.disabled = state.page <= 1;
    nextBtn.disabled = state.page >= state.totalPages;
    dots.forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx + 1 === state.page);
    });
  };

  render(getState());
  subscribeState(render);
  rootEl.appendChild(nav);
}
