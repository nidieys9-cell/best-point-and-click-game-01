// The Keeper's Lamp: the game's rules and state, with no drawing and no browser
// in it. The puzzle chain is: portrait -> brass key -> locked drawer -> lamp oil
// and logbook page -> oil on the lamp -> matches on the lamp -> the lamp blazes
// and the ship turns away. clickHotspot() answers one click and returns what
// happened as bit flags, so the caller can react (sound, dialogue) without the
// world knowing about screens or sound.
import { HOTSPOTS, ITEM_KEY, ITEM_MATCHES, ITEM_OIL, ITEM_WATCH } from './config.js';
import { LINES, lineForHotspot } from './dialogue.js';

export const EVENT_TOOK = 1;
export const EVENT_UNLOCKED = 2;
export const EVENT_PRIMED = 4;
export const EVENT_LIT = 8;
export const EVENT_DIALOGUE = 16;

export function createWorld() {
  const state = {
    portraitMoved: false,
    hasKey: false,
    drawerOpen: false,
    hasOil: false,
    lampPrimed: false,
    lampLit: false,
    selectedItem: null,
    // What the inventory strip holds, in display order.
    inventory: [ITEM_MATCHES, ITEM_WATCH],
    dialogue: LINES.opening,
    hovered: null,
  };

  function reset() {
    state.portraitMoved = false;
    state.hasKey = false;
    state.drawerOpen = false;
    state.hasOil = false;
    state.lampPrimed = false;
    state.lampLit = false;
    state.selectedItem = null;
    state.inventory = [ITEM_MATCHES, ITEM_WATCH];
    state.dialogue = LINES.opening;
    state.hovered = null;
  }

  function addToInventory(item) {
    if (!state.inventory.includes(item)) state.inventory.push(item);
  }

  function removeFromInventory(item) {
    state.inventory = state.inventory.filter((held) => held !== item);
  }

  /** Use the selected inventory item on a hotspot. Returns event flags. */
  function useItemOn(id) {
    const item = state.selectedItem;
    state.selectedItem = null;
    if (id === 'drawer' && item === ITEM_KEY && !state.drawerOpen) {
      state.drawerOpen = true;
      state.hasOil = true;
      addToInventory(ITEM_OIL);
      removeFromInventory(ITEM_KEY);
      state.dialogue = LINES.drawerOpened;
      return EVENT_UNLOCKED | EVENT_TOOK | EVENT_DIALOGUE;
    }
    if (id === 'lamp' && item === ITEM_OIL && !state.lampPrimed && !state.lampLit) {
      state.lampPrimed = true;
      removeFromInventory(ITEM_OIL);
      state.dialogue = LINES.lampPrimed;
      return EVENT_PRIMED | EVENT_DIALOGUE;
    }
    if (id === 'lamp' && item === ITEM_MATCHES && state.lampPrimed && !state.lampLit) {
      state.lampLit = true;
      state.dialogue = LINES.ending;
      return EVENT_LIT | EVENT_DIALOGUE;
    }
    if (id === 'lamp' && item === ITEM_MATCHES && !state.lampPrimed) {
      state.dialogue = LINES.matchesOnDryLamp;
      return EVENT_DIALOGUE;
    }
    state.dialogue = LINES.wrongItem;
    return EVENT_DIALOGUE;
  }

  /**
   * One click on a hotspot. With an inventory item selected the click uses it
   * there; otherwise it looks, talks, or picks something up.
   */
  function clickHotspot(id) {
    if (state.selectedItem) return useItemOn(id);
    if (id === 'portrait' && !state.portraitMoved) {
      state.portraitMoved = true;
      state.dialogue = LINES.portraitMoved;
      return EVENT_DIALOGUE;
    }
    if (id === 'portrait' && state.portraitMoved && !state.hasKey) {
      state.hasKey = true;
      addToInventory(ITEM_KEY);
      state.dialogue = LINES.keyTaken;
      return EVENT_TOOK | EVENT_DIALOGUE;
    }
    if (id === 'drawer' && state.drawerOpen) {
      state.dialogue = LINES.logbook;
      return EVENT_DIALOGUE;
    }
    state.dialogue = lineForHotspot(id, state);
    return EVENT_DIALOGUE;
  }

  /** Which hotspot, if any, holds the scene point (x, y). */
  function hotspotAt(x, y) {
    for (const [id, rect] of Object.entries(HOTSPOTS)) {
      if (x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h) return id;
    }
    return null;
  }

  /** True once the lamp is lit: the ending has been reached. */
  function isEnding() {
    return state.lampLit;
  }

  return { state, reset, clickHotspot, useItemOn, hotspotAt, isEnding, addToInventory };
}
