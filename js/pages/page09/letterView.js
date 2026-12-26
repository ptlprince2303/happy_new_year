import { el } from '../../core/dom.js';
import { PAGE09_DATA, PROFILE } from '../../data/config.js';
import { renderIcon } from '../../icons/index.js';

export function renderLetterView() {
  const section = el('section', 'page-shell');
  const card = el('div', 'glass-card letter-card');

  const header = el('div', 'letter-header');
  const headerLeft = el('div');
  headerLeft.append(
    el('p', 'eyebrow-label', { text: PAGE09_DATA.letterDate }),
    el('h2', 'font-romantic', {
      style: 'margin:0.3rem 0 0;font-size:1.75rem;color:#FFF8EE;',
      text: PAGE09_DATA.letterGreeting,
    })
  );

  const heartBadge = el('div', 'flip-icon-ring', {
    html: renderIcon('heart', 'icon icon-rose', '#F4C2C2'),
  });
  header.append(headerLeft, heartBadge);

  const letterBody = el('div', 'letter-body');
  const letterText = el('span');
  const cursor = el('span', 'typewriter-cursor');
  letterBody.append(letterText, cursor);

  const skipWrap = el('div', '', { style: 'margin-top:0.9rem;text-align:right;' });
  const skipBtn = el('button', '', {
    type: 'button',
    style:
      'font-size:0.78rem;color:rgba(244,194,194,0.85);text-decoration:underline;text-underline-offset:4px;',
    text: 'Reveal full letter ✨',
  });
  skipWrap.appendChild(skipBtn);

  const footerSection = el('div', 'animate-fade-up', {
    style: 'display:none;margin-top:1.5rem;padding-top:1.5rem;border-top:1px solid rgba(255,255,255,0.15);',
  });

  const signOff = el('p', 'font-romantic', {
    style: 'margin:0;font-style:italic;font-size:1.22rem;color:#F4C2C2;',
    text: PAGE09_DATA.letterSignOff,
  });
  const fromLine = el('p', '', {
    style:
      'margin:0.35rem 0 0;font-size:0.72rem;letter-spacing:0.2em;text-transform:uppercase;color:#CBD5E1;',
    text: `— ${PROFILE.yourName}`,
  });

  const questionBox = el('div', 'question-box');
  const questionTitle = el('h3', 'font-romantic text-shimmer', {
    style: 'margin:0;font-size:clamp(1.45rem,4vw,1.95rem);',
    text: PAGE09_DATA.question,
  });

  const actions = el('div', 'question-actions');
  const yesBtn = el('button', 'btn-primary-romance', {
    type: 'button',
    text: PAGE09_DATA.yesButton,
  });

  const dodgeWrap = el('div', 'dodge-wrap');
  const tooltip = el('div', 'dodge-tooltip', { style: 'display:none;' });
  const dodgeBtn = el('button', 'btn-dodge', {
    type: 'button',
    text: PAGE09_DATA.noButtonInitial,
  });
  dodgeWrap.append(tooltip, dodgeBtn);

  actions.append(yesBtn, dodgeWrap);
  questionBox.append(questionTitle, actions);
  footerSection.append(signOff, fromLine, questionBox);

  card.append(header, letterBody, skipWrap, footerSection);
  section.appendChild(card);

  return {
    section,
    letterText,
    cursor,
    skipWrap,
    skipBtn,
    footerSection,
    yesBtn,
    dodgeBtn,
    tooltip,
  };
}
