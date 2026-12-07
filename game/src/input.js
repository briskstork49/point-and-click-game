// input.js — clicks, taps and tooltips.
// One clear job: turn pointer input into puzzle moves —
// take the key, open the chest with the key, light the lamp
// with the oil — and tell Mabel what to say about each try.

import { HOTSPOTS } from './world.js';
import { mabelLine } from './dialogue.js';
import { logEvent } from './world.js';

export function bindInput(state, els, refresh) {
  document.querySelectorAll('.hotspot').forEach((spot) => {
    spot.addEventListener('click', () => useHotspot(state, els, spot.dataset.hotspot, refresh));
    spot.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); useHotspot(state, els, spot.dataset.hotspot, refresh); }
    });
    spot.addEventListener('mousemove', (e) => showTooltip(els, spot, e));
    spot.addEventListener('mouseleave', () => { els.tooltip.hidden = true; });
  });

  els.slotKey.addEventListener('click', () => selectItem(state, els, 'key', refresh));
  els.slotOil.addEventListener('click', () => selectItem(state, els, 'oil', refresh));
  els.slotKey.addEventListener('keydown', (e) => { if (e.key === 'Enter') selectItem(state, els, 'key', refresh); });
  els.slotOil.addEventListener('keydown', (e) => { if (e.key === 'Enter') selectItem(state, els, 'oil', refresh); });

  document.getElementById('againBtn').addEventListener('click', () => {
    refresh('restart');
  });
}

function selectItem(state, els, item, refresh) {
  const has = item === 'key' ? state.hasKey : state.hasOil;
  if (!has) return;
  state.selected = state.selected === item ? null : item;
  refresh('select');
}

function useHotspot(state, els, name, refresh) {
  const spot = HOTSPOTS[name];
  if (state.ended) { refresh('lamp-lit-again'); return; }

  if (name === 'key') {
    if (state.hasKey) { refresh('key-again'); return; }
    state.hasKey = true;
    state.selected = 'key';
    logEvent(state, 'Took the brass key from its hook by the door.');
    refresh('took-key');
    return;
  }

  if (name === 'chest') {
    if (state.chestOpen) { refresh('chest-open-again'); return; }
    if (!state.hasKey) { refresh('chest-locked'); return; }
    if (state.selected !== 'key') {
      // Forgiving play: holding the key is enough; selecting it first also works.
      state.selected = 'key';
    }
    state.chestOpen = true;
    state.hasOil = true;
    state.selected = 'oil';
    logEvent(state, 'Unlocked the sea-chest and found the oil can inside.');
    refresh('chest-open');
    return;
  }

  if (name === 'lamp') {
    if (state.lampLit) { refresh('lamp-lit-again'); return; }
    if (!state.hasOil) { refresh('lamp-thirsty'); return; }
    if (state.selected !== 'oil') {
      state.selected = 'oil';
    }
    state.lampLit = true;
    state.ended = true;
    logEvent(state, 'Poured oil into the great lamp and lit her. The Merriweather turns for home.');
    refresh('lamp-lit');
    return;
  }

  refresh('wrong-item');
}

function showTooltip(els, spot, event) {
  const rect = els.stage.getBoundingClientRect();
  els.tooltip.textContent = spot.dataset.label;
  els.tooltip.hidden = false;
  els.tooltip.style.left = Math.min(event.clientX - rect.left + 14, rect.width - 190) + 'px';
  els.tooltip.style.top = Math.max(event.clientY - rect.top - 34, 6) + 'px';
}
