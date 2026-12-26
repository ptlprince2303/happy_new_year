import { el } from '../../core/dom.js';
import { PAGE05_DATA } from '../../data/config.js';
import { renderIcon } from '../../icons/index.js';

export function renderPolaroidView() {
  const section = el('section', 'page-shell');

  const eyebrow = el('p', 'eyebrow-label', { text: PAGE05_DATA.eyebrow });
  const title = el('h2', 'hero-title text-shimmer', { text: PAGE05_DATA.title });
  const subtitle = el('p', 'hero-subtitle', { text: PAGE05_DATA.subtitle });

  const stack = el('div', 'polaroid-stack');
  const backOne = el('div', 'polaroid-back-one');
  const backTwo = el('div', 'polaroid-back-two');
  const card = el('div', 'polaroid-card', {
    role: 'button',
    tabindex: '0',
    'aria-label': 'Flip Polaroid memory card',
  });

  stack.append(backOne, backTwo, card);

  const nextBtn = el('button', 'btn-primary-romance', {
    type: 'button',
    style: 'margin-top:2rem;',
    html: `<span>${PAGE05_DATA.nextButton}</span>${renderIcon('arrowRight', 'icon icon-gold')}`,
  });

  section.append(eyebrow, title, subtitle, stack, nextBtn);

  function updateCard(idx) {
    const item = PAGE05_DATA.items[idx % PAGE05_DATA.items.length];
    card.innerHTML = `
      <div class="polaroid-frame">
        <div class="polaroid-icon-orb">${renderIcon(item.icon, 'icon icon-xl icon-gold')}</div>
        <span class="polaroid-mood">${item.mood}</span>
      </div>
      <div style="padding:0.5rem 0.35rem 0.2rem;text-align:center;">
        <p style="margin:0;font-size:0.68rem;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:#FFD700;">${item.date}</p>
        <p class="font-romantic" style="margin:0.35rem 0 0;font-size:1.12rem;line-height:1.35;color:#FFF8EE;">“${item.caption}”</p>
        <p style="margin:0.45rem 0 0;font-size:0.7rem;color:#CBD5E1;">Tap card for next memory (${idx + 1}/${PAGE05_DATA.items.length})</p>
      </div>
    `;
  }

  return { section, card, nextBtn, updateCard };
}
