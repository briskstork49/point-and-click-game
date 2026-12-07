// world.js — the scene's data and the puzzle state for
// "Mabel and the Midnight Lighthouse".
// One clear job: hold what is true about the world right now
// (which items Mabel carries, what is open, what is lit) and
// the ship's log that records what happened.

export const HOTSPOTS = {
  key: { label: 'Brass key by the door', needs: null },
  chest: { label: 'Locked sea-chest', needs: 'key' },
  lamp: { label: 'The great lamp', needs: 'oil' },
};

export const ITEM_NAMES = {
  key: 'Brass key',
  oil: 'Oil can',
};

export function createState() {
  return {
    hasKey: false,
    chestOpen: false,
    hasOil: false,
    lampLit: false,
    ended: false,
    selected: null,
    log: ['Dusk. The lamp is dark, and the Merriweather is still out at sea.'],
  };
}

export function resetState(state) {
  const fresh = createState();
  for (const k of Object.keys(fresh)) state[k] = fresh[k];
}

export function logEvent(state, text) {
  state.log.push(text);
  if (state.log.length > 4) state.log.shift();
}
