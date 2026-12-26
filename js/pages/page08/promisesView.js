import { el } from '../../core/dom.js';
import { PAGE08_DATA } from '../../data/config.js';
import { renderIcon } from '../../icons/index.js';

export function renderPromisesView(alreadyToasted) {
  const section = el('section', 'page-shell');

  const eyebrow = el('p', 'eyebrow-label', { text: PAGE08_DATA.eyebrow });
  const title = el('h2', 'hero-title text-shimmer', { text: PAGE08_DATA.title });
  const subtitle = el('p', 'hero-subtitle', { text: PAGE08_DATA.subtitle });

  const card = el('div', 'glass-card promises-card');
  PAGE08_DATA.list.forEach((promiseText) => {
    const item = el('div', 'promise-item');
    item.innerHTML = `${renderIcon(
      'checkCircle',
      'icon icon-gold'
    )}<p style="margin:0;font-size:0.95rem;line-height:1.65;color:#FFF8EE;">${promiseText}</p>`;
    card.appendChild(item);
  });

  const toastBtn = el('button', 'btn-secondary-rose', {
    type: 'button',
    style: 'width:100%;margin-top:0.5rem;',
  });

  const syncToastButton = (isToasted) => {
    toastBtn.innerHTML = `${renderIcon(
      isToasted ? 'sparkles' : 'wine',
      'icon icon-gold'
    )}<span>${isToasted ? PAGE08_DATA.toastedLabel : PAGE08_DATA.toastButton}</span>`;
    toastBtn.style.borderColor = isToasted ? 'var(--champagne)' : '';
    toastBtn.style.background = isToasted ? 'rgba(255, 215, 0, 0.24)' : '';
  };

  syncToastButton(alreadyToasted);
  card.appendChild(toastBtn);

  const nextBtn = el('button', 'btn-primary-romance', {
    type: 'button',
    style: 'margin-top:1.75rem;',
    html: `<span>${PAGE08_DATA.nextButton}</span>${renderIcon('arrowRight', 'icon icon-gold')}`,
  });

  section.append(eyebrow, title, subtitle, card, nextBtn);
  return { section, toastBtn, nextBtn, syncToastButton };
}
