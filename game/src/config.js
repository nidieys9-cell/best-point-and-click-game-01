// The Keeper's Lamp: every tuning number, colour and hotspot rect in one place.
// The scene is a fixed 1280x620 logical area; the renderer scales it to the window,
// so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 620 };

export const PALETTE = {
  night: '#0a1e2e',
  nightDeep: '#06121f',
  wall: '#123043',
  wallDark: '#0d2636',
  floor: '#1a2f3d',
  rug: '#5a2e2e',
  rugEdge: '#8a4a3a',
  brass: '#c9973f',
  brassDark: '#8a6a24',
  brassBright: '#f2c94c',
  glass: '#9fc6d8',
  storm: '#7fa8bd',
  amber: '#ffb347',
  amberHot: '#ffd97a',
  flame: '#ff9d2e',
  ink: '#e8e0c8',
  muted: '#9db8c4',
  dialogueBg: '#0d1f2c',
  dialogueEdge: '#c9973f',
  inventoryBg: '#0a1822',
  hotspotGlow: '#ffd97a',
  text: '#f2ead2',
};

export const FONT = 'Georgia, "Times New Roman", serif';
export const UI_FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

// Hotspots, in scene coordinates. Each one is a place the player can click;
// hovered ones glow and the cursor turns into a pointer.
export const HOTSPOTS = {
  portrait: { x: 96, y: 78, w: 128, h: 168, label: 'Portrait of Anselm' },
  window: { x: 520, y: 46, w: 240, h: 240, label: 'Round Window' },
  lamp: { x: 596, y: 268, w: 128, h: 210, label: 'Brass Lamp' },
  drawer: { x: 236, y: 452, w: 200, h: 88, label: 'Desk Drawer' },
  bookshelf: { x: 1024, y: 66, w: 176, h: 300, label: 'Bookshelf' },
  cat: { x: 60, y: 516, w: 190, h: 76, label: 'Barnacle the Cat' },
};

// Inventory item ids, in the order they appear in the strip.
export const ITEM_MATCHES = 'matches';
export const ITEM_WATCH = 'watch';
export const ITEM_KEY = 'key';
export const ITEM_OIL = 'oil';

// How long the lamp beam takes to sweep across the window, in seconds.
export const BEAM_SWEEP_SECONDS = 6;
