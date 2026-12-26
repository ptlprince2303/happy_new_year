import { mountPage01 } from './page01/entranceController.js';
import { mountPage02 } from './page02/countdownController.js';
import { mountPage03 } from './page03/flipCardsController.js';
import { mountPage04 } from './page04/constellationController.js';
import { mountPage05 } from './page05/polaroidController.js';
import { mountPage06 } from './page06/jarController.js';
import { mountPage07 } from './page07/lanternController.js';
import { mountPage08 } from './page08/promisesController.js';
import { mountPage09 } from './page09/letterController.js';
import { mountPage10 } from './page10/keepsakeController.js';

const PAGES = {
  1: { mount: mountPage01 },
  2: { mount: mountPage02 },
  3: { mount: mountPage03 },
  4: { mount: mountPage04 },
  5: { mount: mountPage05 },
  6: { mount: mountPage06 },
  7: { mount: mountPage07 },
  8: { mount: mountPage08 },
  9: { mount: mountPage09 },
  10: { mount: mountPage10 },
};

export function getPageDefinition(pageNumber) {
  return PAGES[pageNumber] || PAGES[1];
}
