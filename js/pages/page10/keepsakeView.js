import { el } from '../../core/dom.js';
import { PAGE10_DATA, PROFILE } from '../../data/config.js';
import { renderIcon } from '../../icons/index.js';

export function renderKeepsakeView(savedWish) {
  const section = el('section', 'page-shell');
  const card = el('div', 'glass-card keepsake-card');

  const orb = el('div', 'keepsake-orb animate-pulse-soft', {
    html: renderIcon('sparkles', 'icon icon-xl icon-gold'),
  });

  const title = el('h2', 'hero-title text-shimmer', {
    text: PAGE10_DATA.celebrationTitle,
  });

  const subtitle = el('p', 'hero-subtitle', {
    text: PAGE10_DATA.celebrationSubtitle,
  });

  const ticket = el('div', 'keepsake-ticket');
  const ticketHead = el('div', '', {
    style:
      'display:flex;align-items:center;justify-content:space-between;padding-bottom:0.6rem;border-bottom:1px solid rgba(255,255,255,0.14);',
  });
  ticketHead.innerHTML = `
    <span style="display:inline-flex;align-items:center;gap:0.4rem;font-size:0.68rem;font-weight:600;letter-spacing:0.18em;color:#FFD700;">
      ${renderIcon('ticket', 'icon icon-sm icon-gold')}
      <span>${PAGE10_DATA.ticketBadge}</span>
    </span>
    ${renderIcon('heart', 'icon icon-rose', '#F4C2C2')}
  `;

  const ticketBody = el('div', '', {
    style: 'margin-top:0.75rem;font-size:0.86rem;line-height:1.7;color:#CBD5E1;',
  });
  const wishLine = savedWish
    ? `<p style="margin:0.25rem 0 0;"><span style="color:#F4C2C2;">2027 Sky Wish:</span> <span style="font-style:italic;color:#FFD700;">“${savedWish}”</span></p>`
    : '';

  ticketBody.innerHTML = `
    <p style="margin:0;"><span style="color:#F4C2C2;">Issued To:</span> <strong style="color:#FFF8EE;">${PROFILE.crushName}</strong></p>
    <p style="margin:0.25rem 0 0;"><span style="color:#F4C2C2;">Date:</span> January 1, 2027</p>
    ${wishLine}
    <p style="margin:0.45rem 0 0;font-size:0.75rem;color:#94A3B8;">${PAGE10_DATA.ticketPromise}</p>
  `;

  ticket.append(ticketHead, ticketBody);

  const actions = el('div', '', {
    style: 'display:flex;flex-wrap:wrap;justify-content:center;gap:0.75rem;margin-top:1.75rem;',
  });

  const encoreBtn = el('button', 'btn-secondary-rose', {
    type: 'button',
    style: 'border-color:rgba(255,215,0,0.55);background:rgba(255,215,0,0.2);font-size:0.84rem;',
    html: `${renderIcon('sparkles', 'icon icon-sm icon-gold')}<span>${PAGE10_DATA.encoreButton}</span>`,
  });

  const replayBtn = el('button', 'glass-pill', {
    type: 'button',
    style: 'padding:0.65rem 1.25rem;font-size:0.84rem;',
    html: `${renderIcon('rotate', 'icon icon-sm')}<span>${PAGE10_DATA.replayButton}</span>`,
  });

  actions.append(encoreBtn, replayBtn);
  card.append(orb, title, subtitle, ticket, actions);
  section.appendChild(card);

  return { section, encoreBtn, replayBtn };
}
