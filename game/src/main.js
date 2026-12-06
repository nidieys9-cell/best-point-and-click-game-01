// The Keeper's Lamp: boot and the one loop. The canvas paints the lamp room;
// the dialogue bar above the inventory strip shows who is speaking; the
// inventory strip below it always shows what Wren carries. Clicking a hotspot
// answers at once — no waiting, no walking.
//
// ?seed=N fixes the rain. ?shot=start|search|primed|lit (with &seed=N) stages
// that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.
import { FIELD, ITEM_KEY, ITEM_MATCHES, ITEM_OIL, ITEM_WATCH } from './config.js';
import { createWorld, EVENT_LIT, EVENT_TOOK, EVENT_UNLOCKED } from './world.js';
import { createInput } from './input.js';
import { createRenderer } from './render.js';
import { playChime, playClick, playLampHum } from './audio.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : 1;

const canvas = document.getElementById('game');
const dialogueSpeaker = document.getElementById('dialogue-speaker');
const dialogueText = document.getElementById('dialogue-text');
const inventoryStrip = document.getElementById('inventory');
const status = document.getElementById('status');

const world = createWorld();
const renderer = createRenderer(canvas);

const ITEM_LABELS = {
  [ITEM_MATCHES]: { symbol: '🔥', name: 'Box of Matches' },
  [ITEM_WATCH]: { symbol: '⌚', name: 'Pocket Watch' },
  [ITEM_KEY]: { symbol: '🗝️', name: 'Brass Key' },
  [ITEM_OIL]: { symbol: '🛢️', name: 'Lamp Oil' },
};

/** Redraw the dialogue bar and the inventory strip from the world state. */
function renderPanels() {
  dialogueSpeaker.textContent = world.state.dialogue.speaker;
  dialogueText.textContent = world.state.dialogue.text;
  status.textContent = `${world.state.dialogue.speaker}: ${world.state.dialogue.text}`;
  inventoryStrip.innerHTML = '';
  world.state.inventory.forEach((item, index) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'item' + (world.state.selectedItem === item ? ' selected' : '');
    chip.dataset.item = item;
    const label = ITEM_LABELS[item];
    chip.innerHTML = `<span class="symbol">${label.symbol}</span><span class="name">${index + 1}. ${label.name}</span>`;
    chip.addEventListener('click', () => {
      world.state.selectedItem = world.state.selectedItem === item ? null : item;
      playClick();
      renderPanels();
    });
    inventoryStrip.appendChild(chip);
  });
  const hint = document.createElement('span');
  hint.className = 'hint';
  hint.textContent = world.state.selectedItem
    ? `Using ${ITEM_LABELS[world.state.selectedItem].name} — click somewhere in the room.`
    : 'Click a glowing spot in the room. Click an item, then click where to use it.';
  inventoryStrip.appendChild(hint);
}

function handleClick(id) {
  const events = world.clickHotspot(id);
  if (events & EVENT_LIT) playLampHum();
  else if (events & (EVENT_TOOK | EVENT_UNLOCKED)) playChime();
  else playClick();
  renderPanels();
}

function runShot(name) {
  stageShot(name, world);
  // A fixed moment in the storm, so the rain and the beam never differ run to run.
  const shotTime = 1.25 + seed * 0.01;
  renderPanels();
  let painted = 0;
  function paint() {
    renderer.draw(world.state, shotTime);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  createInput(canvas, world, handleClick);
  renderPanels();
  function frame(now) {
    requestAnimationFrame(frame);
    renderer.draw(world.state, now / 1000);
  }
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
