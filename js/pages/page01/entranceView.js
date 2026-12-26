import { el } from '../../core/dom.js';
import { PAGE01_DATA } from '../../data/config.js';
import { renderIcon } from '../../icons/index.js';
import { buildEnvelopeMarkup } from './envelopeSvg.js';

export function renderEntranceView() {
  const section = el('section', 'page-shell');

  const soundBadge = el('div', 'sound-badge', {
    html: `${renderIcon('music', 'icon icon-sm icon-gold')}<span>${PAGE01_DATA.soundHint}</span>`,
  });

  const eyebrow = el('p', 'eyebrow-label', { text: PAGE01_DATA.eyebrow });
  const title = el('h1', 'hero-title text-shimmer', { text: PAGE01_DATA.headline });
  const subtitle = el('p', 'hero-subtitle', { text: PAGE01_DATA.subheadline });

  const envelopeWrap = el('div', 'envelope-wrap animate-float-slow', {
    role: 'button',
    tabindex: '0',
    'aria-label': 'Open New Year envelope for Bhakti',
    html: buildEnvelopeMarkup(),
  });

  const openBtn = el('button', 'btn-primary-romance', {
    type: 'button',
    html: `${renderIcon('sparkles', 'icon icon-gold')}<span>${PAGE01_DATA.buttonText}</span>`,
  });

  section.append(soundBadge, eyebrow, title, subtitle, envelopeWrap, openBtn);

  return { section, envelopeWrap, openBtn };
}
