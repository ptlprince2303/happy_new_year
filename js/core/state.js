const initialState = {
  page: 1,
  direction: 1,
  totalPages: 10,
  isMusicPlaying: false,
  previewMidnight: false,
  realMidnightReached: false,
  savedWish: '',
  flippedCards: {},
  litStarIds: ['star-1'],
  activeStarId: 'star-1',
  polaroidIndex: 0,
  jarDrawCount: 1,
  toasted: false,
  dodgeCount: 0,
  accepted: false,
};

const state = { ...initialState };
const listeners = new Set();

export function getState() {
  return state;
}

export function setState(patch) {
  Object.assign(state, patch);
  listeners.forEach((fn) => fn(state));
}

export function resetProgressState() {
  setState({
    previewMidnight: false,
    flippedCards: {},
    litStarIds: ['star-1'],
    activeStarId: 'star-1',
    polaroidIndex: 0,
    jarDrawCount: 1,
    toasted: false,
    dodgeCount: 0,
    accepted: false,
  });
}

export function subscribeState(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
