import { el } from '../../core/dom.js';
import { PAGE02_DATA } from '../../data/config.js';
import { renderIcon } from '../../icons/index.js';

export function renderCountdownView() {
  const section = el('section', 'page-shell');

  const badge = el('div', 'glass-pill');
  const title = el('h2', 'hero-title text-shimmer');
  const subtitle = el('p', 'hero-subtitle');

  const grid = el('div', 'countdown-grid');
  const units = ['Days', 'Hours', 'Minutes', 'Seconds'];
  const valueEls = {};

  units.forEach((label) => {
    const val = el('div', 'countdown-value', { text: '00' });
    const lbl = el('div', 'countdown-label', { text: label });
    const topLine = el('div', 'countdown-topline');
    const tile = el('div', 'countdown-tile', {}, [topLine, val, lbl]);
    valueEls[label.toLowerCase()] = { val, tile };
    grid.appendChild(tile);
  });

  const quote = el('p', 'countdown-quote', { text: PAGE02_DATA.quote });

  const nextBtn = el('button', 'btn-primary-romance', {
    type: 'button',
    style: 'margin-top:1.8rem;',
    html: `<span>${PAGE02_DATA.nextButton}</span>`,
  });

  section.append(badge, title, subtitle, grid, quote, nextBtn);

  function updateDisplay(time, previewMidnight) {
    const showMidnight = previewMidnight || time.isMidnightReached;

    badge.innerHTML = `${renderIcon(
      showMidnight ? 'sparkles' : 'clock',
      'icon icon-sm icon-gold'
    )}<span>${showMidnight ? PAGE02_DATA.badgeMidnight : PAGE02_DATA.badgeWaiting}</span>`;

    title.textContent = showMidnight ? PAGE02_DATA.midnightTitle : PAGE02_DATA.title;
    subtitle.textContent = showMidnight ? PAGE02_DATA.midnightSubtitle : PAGE02_DATA.subtitle;

    const map = {
      days: showMidnight ? '00' : time.days,
      hours: showMidnight ? '00' : time.hours,
      minutes: showMidnight ? '00' : time.minutes,
      seconds: showMidnight ? '00' : time.seconds,
    };

    Object.entries(map).forEach(([key, txt]) => {
      valueEls[key].val.textContent = txt;
      valueEls[key].tile.classList.toggle('is-midnight', showMidnight);
    });
  }

  return { section, nextBtn, updateDisplay };
}
