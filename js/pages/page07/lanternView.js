import { el } from '../../core/dom.js';
import { PAGE07_DATA } from '../../data/config.js';
import { renderIcon } from '../../icons/index.js';

export function renderLanternView() {
  const page = el('div', 'lantern-page');

  const canvas = el('canvas', 'sky-canvas', {
    'aria-label': 'Interactive 2027 Sky Lanterns and Fireworks',
  });

  const header = el('div', 'lantern-header');
  const badge = el('div', 'glass-pill', {
    html: `${renderIcon('flame', 'icon icon-sm icon-gold')}<span>${PAGE07_DATA.eyebrow}</span>`,
  });
  const title = el('h2', 'hero-title text-shimmer', { text: PAGE07_DATA.title });
  const subtitle = el('p', 'hero-subtitle', { text: PAGE07_DATA.subtitle });
  header.append(badge, title, subtitle);

  const formCard = el('div', 'glass-card lantern-form-card');
  const form = el('form');

  const input = el('input', 'wish-input', {
    type: 'text',
    maxlength: '90',
    placeholder: PAGE07_DATA.placeholder,
    'aria-label': 'Your 2027 New Year wish',
  });

  const chipsWrap = el('div', 'wish-chips');
  PAGE07_DATA.quickWishes.forEach((preset) => {
    const chip = el('button', 'wish-chip', { type: 'button', text: preset });
    chip.addEventListener('click', () => {
      input.value = preset;
    });
    chipsWrap.appendChild(chip);
  });

  const submitBtn = el('button', 'btn-primary-romance', {
    type: 'submit',
    style: 'width:100%;',
    html: `${renderIcon('sparkles', 'icon icon-gold')}<span>${PAGE07_DATA.buttonText}</span>`,
  });

  form.append(input, chipsWrap, submitBtn);

  const nextWrap = el('div', 'lantern-next-wrap', { style: 'display:none;' });
  const nextBtn = el('button', 'btn-secondary-rose', {
    type: 'button',
    style: 'width:100%;',
    html: `<span>${PAGE07_DATA.nextButton}</span>${renderIcon('arrowRight', 'icon icon-gold')}`,
  });
  nextWrap.appendChild(nextBtn);

  formCard.append(form, nextWrap);
  page.append(canvas, header, formCard);

  function markReleased() {
    badge.innerHTML = `${renderIcon('flame', 'icon icon-sm icon-gold')}<span>Tap the sky for more fireworks!</span>`;
    subtitle.textContent = PAGE07_DATA.releasedSubtitle;
    nextWrap.style.display = 'block';
  }

  return { page, canvas, form, input, nextBtn, markReleased };
}
