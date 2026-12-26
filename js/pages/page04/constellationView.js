import { el } from '../../core/dom.js';
import { PAGE04_DATA } from '../../data/config.js';
import { renderIcon } from '../../icons/index.js';

export function renderConstellationView() {
  const section = el('section', 'page-shell');

  const eyebrow = el('p', 'eyebrow-label', { text: PAGE04_DATA.eyebrow });
  const title = el('h2', 'hero-title text-shimmer', { text: PAGE04_DATA.title });
  const subtitle = el('p', 'hero-subtitle', { text: PAGE04_DATA.subtitle });

  const mapEl = el('div', 'constellation-map');
  const svgLines = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svgLines.setAttribute('viewBox', '0 0 100 100');
  svgLines.setAttribute('preserveAspectRatio', 'none');
  svgLines.classList.add('constellation-svg');
  mapEl.appendChild(svgLines);

  const starButtons = [];
  PAGE04_DATA.stars.forEach((star) => {
    const btn = el('button', 'star-node-btn', {
      type: 'button',
      style: `left:${star.x}%;top:${star.y}%;`,
      'aria-label': `Reveal memory star: ${star.label}`,
    });
    const orb = el('div', 'star-node-orb', {
      html: renderIcon('star', 'icon icon-gold'),
    });
    const lbl = el('span', 'star-node-label', { text: star.label });
    btn.append(orb, lbl);
    mapEl.appendChild(btn);
    starButtons.push({ star, btn, orb });
  });

  const noteBox = el('div', 'constellation-note-box');
  const noteLabel = el('div', '', {
    style:
      'display:flex;align-items:center;justify-content:center;gap:0.4rem;font-size:0.75rem;font-weight:600;letter-spacing:0.15em;text-transform:uppercase;color:#FFD700;',
  });
  const noteText = el('p', '', {
    style: 'margin:0.4rem 0 0;font-size:0.95rem;line-height:1.6;color:#FFF8EE;',
  });
  noteBox.append(noteLabel, noteText);

  const nextBtn = el('button', 'btn-primary-romance', {
    type: 'button',
    style: 'margin-top:1.5rem;',
    html: `<span>${PAGE04_DATA.nextButton}</span>${renderIcon('arrowRight', 'icon icon-gold')}`,
  });

  const progress = el('p', 'cards-progress');

  section.append(eyebrow, title, subtitle, mapEl, noteBox, nextBtn, progress);

  function syncUI({ litStarIds, activeStarId }) {
    const orderedLit = PAGE04_DATA.stars.filter((s) => litStarIds.includes(s.id));
    svgLines.innerHTML = '';

    for (let i = 1; i < orderedLit.length; i++) {
      const prev = orderedLit[i - 1];
      const curr = orderedLit[i];
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', String(prev.x));
      line.setAttribute('y1', String(prev.y));
      line.setAttribute('x2', String(curr.x));
      line.setAttribute('y2', String(curr.y));
      line.setAttribute('stroke', '#FFD700');
      line.setAttribute('stroke-width', '0.6');
      line.setAttribute('stroke-dasharray', '1.8 1.2');
      line.setAttribute('opacity', '0.75');
      svgLines.appendChild(line);
    }

    starButtons.forEach(({ star, btn, orb }) => {
      const isLit = litStarIds.includes(star.id);
      const isSelected = activeStarId === star.id;
      btn.classList.toggle('is-lit', isLit);
      btn.classList.toggle('is-selected', isSelected);
      orb.innerHTML = renderIcon(
        'star',
        isLit ? 'icon icon-gold' : 'icon',
        isLit ? '#FFD700' : 'none'
      );
    });

    const activeStar = PAGE04_DATA.stars.find((s) => s.id === activeStarId) || PAGE04_DATA.stars[0];
    noteLabel.innerHTML = `${renderIcon('sparkles', 'icon icon-sm icon-gold')}<span>${activeStar.label}</span>`;
    noteText.textContent = `“${activeStar.note}”`;
    progress.textContent = `${litStarIds.length}/${PAGE04_DATA.stars.length} stars connected`;
  }

  return { section, starButtons, nextBtn, syncUI };
}
