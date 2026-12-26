import { heartIcon } from './heartIcon.js';
import { sparklesIcon } from './sparklesIcon.js';
import { musicIcon } from './musicIcon.js';
import { volumeOnIcon, volumeOffIcon } from './volumeIcons.js';
import { clockIcon } from './clockIcon.js';
import { arrowRightIcon, chevronLeftIcon, chevronRightIcon } from './arrowIcons.js';
import { starIcon } from './starIcon.js';
import { sunIcon, moonIcon } from './sunMoonIcons.js';
import { flameIcon } from './flameIcon.js';
import { wineIcon } from './wineIcon.js';
import { checkCircleIcon } from './checkCircleIcon.js';
import { ticketIcon } from './ticketIcon.js';
import { rotateIcon } from './rotateIcon.js';

const ICON_MAP = {
  heart: heartIcon,
  sparkles: sparklesIcon,
  music: musicIcon,
  volumeOn: volumeOnIcon,
  volumeOff: volumeOffIcon,
  clock: clockIcon,
  arrowRight: arrowRightIcon,
  chevronLeft: chevronLeftIcon,
  chevronRight: chevronRightIcon,
  star: starIcon,
  sun: sunIcon,
  moon: moonIcon,
  flame: flameIcon,
  wine: wineIcon,
  checkCircle: checkCircleIcon,
  ticket: ticketIcon,
  rotate: rotateIcon,
};

export function renderIcon(name, className = 'icon', fill = 'none') {
  const fn = ICON_MAP[name];
  return fn ? fn(className, fill) : '';
}
