// The Keeper's Lamp: every spoken line. Barnacle the cat is the narrator and the
// only company in the lamp room; what he says changes with what the player has
// already done, so he remembers the whole evening.

export const SPEAKER_CAT = 'Barnacle';
export const SPEAKER_WREN = 'Wren';
export const SPEAKER_LOG = 'Logbook Page';

export const LINES = {
  opening: {
    speaker: SPEAKER_CAT,
    text: 'So the new keeper finally came. The lamp is dark, the ship is coming, and Anselm is gone. Mind the rain, Wren.',
  },
  portraitFirst: {
    speaker: SPEAKER_CAT,
    text: 'That is Anselm, the old keeper. He always tapped that portrait twice before he went up the stairs. Twice, mind you.',
  },
  portraitMoved: {
    speaker: SPEAKER_WREN,
    text: 'The portrait swings aside on a hinge! Behind it — a small brass key, hanging on a nail.',
  },
  keyTaken: {
    speaker: SPEAKER_CAT,
    text: 'A key! Anselm hid his spares where only a cat could watch them. I watched. I always watch.',
  },
  drawerLocked: {
    speaker: SPEAKER_WREN,
    text: 'Locked. The drawer will not budge — it needs a key.',
  },
  drawerOpened: {
    speaker: SPEAKER_WREN,
    text: 'It opens! A can of lamp oil — and a torn page from Anselm\u2019s logbook.',
  },
  logbook: {
    speaker: SPEAKER_LOG,
    text: '\u201cThe lamp drinks oil, not wishes. Fill her, then strike the match. Never the other way round.\u201d — A.',
  },
  lampDry: {
    speaker: SPEAKER_CAT,
    text: 'The lamp is dry as a bone. No oil, no light, no ship saved. You have seen the drawer, haven\u2019t you?',
  },
  lampPrimed: {
    speaker: SPEAKER_CAT,
    text: 'Oil in the lamp — good. Now a match, Wren. One match, steady paws, and mind your whiskers.',
  },
  lampLit: {
    speaker: SPEAKER_CAT,
    text: 'Light! The beam is turning! Look — the ship is turning away from the rocks. You did it, keeper.',
  },
  windowShip: {
    speaker: SPEAKER_WREN,
    text: 'Through the rain — a ship, close to the rocks. Her lights are low. She cannot see the shore without our lamp.',
  },
  windowSafe: {
    speaker: SPEAKER_CAT,
    text: 'The ship is safe now, sailing past the rocks. The storm can howl all it likes.',
  },
  bookshelf: {
    speaker: SPEAKER_CAT,
    text: 'Anselm\u2019s books. Tide tables, star charts, and one very boring book about lamp wicks. The wick book is the useful one.',
  },
  bookshelfAfterOil: {
    speaker: SPEAKER_CAT,
    text: 'The wick book says a trimmed wick burns twice as bright. Anselm trimmed his every dusk. I supervised.',
  },
  catIdle: {
    speaker: SPEAKER_CAT,
    text: 'I am Barnacle, keeper of this rug. I have kept it warm for nine winters. Petting is permitted. Saving ships is your job.',
  },
  catAfterKey: {
    speaker: SPEAKER_CAT,
    text: 'You found his key. Anselm would have liked you, Wren. He liked anyone who looked behind the portrait.',
  },
  wrongItem: {
    speaker: SPEAKER_CAT,
    text: 'That will not work there. Think, Wren — what does a lamp drink, and what does a lock want?',
  },
  matchesOnDryLamp: {
    speaker: SPEAKER_CAT,
    text: 'A match on a dry lamp? You would only singe your fingers. Oil first, then fire. The logbook said so.',
  },
  ending: {
    speaker: SPEAKER_CAT,
    text: 'The lamp burns, the ship is safe, and the storm is only weather now. Welcome home, Keeper Wren.',
  },
};

/** Pick the line Barnacle (or Wren) says when a hotspot is clicked with no item in hand. */
export function lineForHotspot(id, state) {
  if (id === 'portrait') return state.portraitMoved ? LINES.portraitMoved : LINES.portraitFirst;
  if (id === 'window') return state.lampLit ? LINES.windowSafe : LINES.windowShip;
  if (id === 'lamp') {
    if (state.lampLit) return LINES.lampLit;
    if (state.lampPrimed) return LINES.lampPrimed;
    return LINES.lampDry;
  }
  if (id === 'bookshelf') return state.hasOil ? LINES.bookshelfAfterOil : LINES.bookshelf;
  if (id === 'cat') return state.hasKey ? LINES.catAfterKey : LINES.catIdle;
  if (id === 'drawer') {
    if (state.drawerOpen) return LINES.logbook;
    return LINES.drawerLocked;
  }
  return LINES.opening;
}
