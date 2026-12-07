// render.js — drawing the scene's current truth.
// One clear job: take the puzzle state and paint it onto the
// page — the key on its hook, the chest lid, the lamp and its
// beam, the satchel, the ship's log, Mabel's words, the ending.

import { ITEM_NAMES } from './world.js';

export function collectElements() {
  return {
    scene: document.getElementById('scene'),
    line: document.getElementById('line'),
    logList: document.getElementById('logList'),
    ending: document.getElementById('ending'),
    tooltip: document.getElementById('tooltip'),
    stage: document.getElementById('stage'),
    slotKey: document.getElementById('slot-key'),
    slotOil: document.getElementById('slot-oil'),
    pulseKey: document.getElementById('pulse-key'),
    pulseChest: document.getElementById('pulse-chest'),
    pulseLamp: document.getElementById('pulse-lamp'),
  };
}

const KEY_SVG = '<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><g stroke="#ffd76a" stroke-width="3" fill="none" stroke-linecap="round"><circle cx="9" cy="9" r="5"/><line x1="13" y1="13" x2="22" y2="22"/><line x1="18" y1="18" x2="22" y2="14"/><line x1="21" y1="21" x2="24" y2="18"/></g></svg>';
const OIL_SVG = '<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><g fill="#ffd76a"><rect x="7" y="10" width="12" height="12" rx="2"/><path d="M17 8 L23 4 L22 10 Z"/><rect x="9" y="4" width="6" height="6" rx="1"/></g></svg>';

export function renderScene(state, els) {
  els.scene.classList.toggle('key-taken', state.hasKey);
  els.scene.classList.toggle('chest-open', state.chestOpen);
  els.scene.classList.toggle('lit', state.lampLit);
  els.pulseKey.style.display = state.hasKey ? 'none' : '';
  els.pulseChest.style.display = state.chestOpen ? 'none' : '';
  els.pulseLamp.style.display = state.lampLit ? 'none' : '';
}

export function renderSatchel(state, els) {
  renderSlot(els.slotKey, state.hasKey, 'key', state);
  renderSlot(els.slotOil, state.hasOil, 'oil', state);
}

function renderSlot(slot, filled, item, state) {
  slot.classList.toggle('filled', filled);
  slot.classList.toggle('selected', filled && state.selected === item);
  slot.innerHTML = filled
    ? (item === 'key' ? KEY_SVG : OIL_SVG) + '<span>' + ITEM_NAMES[item] + '</span>'
    : '<span>empty</span>';
}

export function renderLog(state, els) {
  els.logList.innerHTML = state.log.map((entry) => '<li>&mdash; ' + escapeHtml(entry) + '</li>').join('');
}

export function renderEnding(state, els) {
  els.ending.hidden = !state.ended;
}

export function sayLine(els, text) {
  els.line.textContent = text;
}

export function renderAll(state, els) {
  renderScene(state, els);
  renderSatchel(state, els);
  renderLog(state, els);
  renderEnding(state, els);
}

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
