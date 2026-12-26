import { el } from '../../core/dom.js';
import { PAGE03_DATA } from '../../data/config.js';
import { renderIcon } from '../../icons/index.js';

export function renderFlipCardsView(flippedCards) {
  const section = el('section', 'page-shell page-shell-wide');

  const eyebrow = el('p', 'eyebrow-label', { text: PAGE03_DATA.eyebrow });
  const heading = el('h2', 'hero-title text-shimmer', { text: PAGE03_DATA.heading });
  const instruction = el('p', 'hero-subtitle', { text: PAGE03_DATA.instruction });

  const grid = el('div', 'cards-grid');
  const cardEls = [];

  PAGE03_DATA.cards.forEach((card) => {
    const isFlipped = Boolean(flippedCards[card.id]);
    const cardRoot = el('div', `flip-card${isFlipped ? ' is-flipped' : ''}`, {
      role: 'button',
      tabindex: '0',
      'aria-pressed': String(isFlipped),
    });

    cardRoot.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-face flip-front">
          <span class="eyebrow-label" style="font-size:0.68rem;">${card.tag}</span>
          <div style="display:flex;flex-direction:column;align-items:center;">
            <div class="flip-icon-ring">${renderIcon('heart', 'icon icon-lg icon-rose')}</div>
            <h3 class="flip-title">${card.title}</h3>
          </div>
          <span style="display:inline-flex;align-items:center;gap:0.35rem;font-size:0.76rem;color:#CBD5E1;">
            ${renderIcon('sparkles', 'icon icon-sm icon-gold')}
            <span>${card.frontHint}</span>
          </span>
        </div>
        <div class="flip-face flip-back">
          <div style="display:flex;width:100%;align-items:center;justify-content:space-between;font-size:0.68rem;letter-spacing:0.12em;text-transform:uppercase;color:#FFD700;">
            <span>${card.title}</span>
            ${renderIcon('rotate', 'icon icon-sm')}
          </div>
          <p class="flip-message">“${card.message}”</p>
          <span style="display:inline-flex;align-items:center;gap:0.35rem;font-size:0.75rem;color:#F4C2C2;">
            ${renderIcon('heart', 'icon icon-sm icon-rose', '#F4C2C2')}
            <span>2026 Highlight</span>
          </span>
        </div>
      </div>
    `;

    cardEls.push({ card, cardRoot });
    grid.appendChild(cardRoot);
  });

  const nextBtn = el('button', 'btn-primary-romance', {
    type: 'button',
    style: 'margin-top:2rem;',
    html: `<span>${PAGE03_DATA.continueButton}</span>`,
  });

  const progress = el('p', 'cards-progress');

  section.append(eyebrow, heading, instruction, grid, nextBtn, progress);
  return { section, cardEls, nextBtn, progress };
}
