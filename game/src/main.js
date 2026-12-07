// main.js — bootstrap for "Mabel and the Midnight Lighthouse".
// One clear job: start the game — build the state, gather the
// page's elements, wire the input, and say Mabel's first line.

import { createState, resetState } from './world.js';
import { mabelLine } from './dialogue.js';
import { collectElements, renderAll, sayLine } from './render.js';
import { bindInput } from './input.js';

const state = createState();
const els = collectElements();

function refresh(context) {
  if (context === 'restart') {
    resetState(state);
    sayLine(els, mabelLine(state, 'greet'));
    renderAll(state, els);
    return;
  }
  if (context && context !== 'select') {
    sayLine(els, mabelLine(state, context));
  }
  renderAll(state, els);
}

bindInput(state, els, refresh);
sayLine(els, mabelLine(state, 'greet'));
renderAll(state, els);
