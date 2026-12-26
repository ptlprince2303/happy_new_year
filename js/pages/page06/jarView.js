import { el } from '../../core/dom.js';
import { PAGE06_DATA } from '../../data/config.js';
import { renderIcon } from '../../icons/index.js';

export function renderJarView() {
  const section = el('section', 'page-shell');

  const eyebrow = el('p', 'eyebrow-label', { text: PAGE06_DATA.eyebrow });
  const title = el('h2', 'hero-title text-shimmer', { text: PAGE06_DATA.title });
  const subtitle = el('p', 'hero-subtitle', { text: PAGE06_DATA.subtitle });

  const card = el('div', 'glass-card jar-card');
  const vessel = el('div', 'jar-vessel animate-float-slow', {
    role: 'button',
    tabindex: '0',
    'aria-label': 'Draw a note from the Starlight Jar',
    html: `${renderIcon('heart', 'icon icon-xl icon-rose', '#F4C2C2')}${renderIcon('sparkles', 'icon icon-gold')}`,
  });

  const noteBox = el('div', 'jar-note-box');
  const noteText = el('p', 'font-romantic', {
    style: 'margin:0;font-size:1.15rem;line-height:1.6;color:#FFF8EE;',
  });
  noteBox.appendChild(noteText);

  const meterHeader = el('div', '', {
    style: 'display:flex;justify-content:space-between;font-size:0.75rem;color:#F4C2C2;margin:1rem 0 0.35rem;',
  });
  const meterTitle = el('span', '', { text: '2027 Smile Meter' });
  const meterValue = el('span', '', { text: '20%' });
  meterHeader.append(meterTitle, meterValue);

  const meterTrack = el('div', 'meter-track');
  const meterFill = el('div', 'meter-fill', { style: 'width:20%;' });
  meterTrack.appendChild(meterFill);

  const drawBtn = el('button', 'btn-secondary-rose', {
    type: 'button',
    style: 'width:100%;margin-top:1.25rem;',
    html: `${renderIcon('sparkles', 'icon icon-gold')}<span>${PAGE06_DATA.buttonText}</span>`,
  });

  card.append(vessel, noteBox, meterHeader, meterTrack, drawBtn);

  const nextBtn = el('button', 'btn-primary-romance', {
    type: 'button',
    style: 'margin-top:1.75rem;',
    html: `<span>${PAGE06_DATA.nextButton}</span>${renderIcon('arrowRight', 'icon icon-gold')}`,
  });

  section.append(eyebrow, title, subtitle, card, nextBtn);

  function syncJar(drawCount) {
    const note = PAGE06_DATA.notes[(drawCount - 1) % PAGE06_DATA.notes.length];
    const pct = Math.min(100, Math.round((drawCount / PAGE06_DATA.notes.length) * 100));
    noteText.textContent = `“${note}”`;
    meterValue.textContent = `${pct}%`;
    meterFill.style.width = `${pct}%`;
  }

  return { section, vessel, drawBtn, nextBtn, syncJar };
}
