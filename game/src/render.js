// The Keeper's Lamp: every pixel of the lamp room is painted here in code —
// no images, no assets. Deep teal storm night outside a round rain-streaked
// window, warm amber lamplight inside, and every character reading by silhouette.
import { BEAM_SWEEP_SECONDS, FIELD, HOTSPOTS, PALETTE } from './config.js';

const TWO_PI = Math.PI * 2;

/** Deterministic pseudo-random from an integer, so rain looks the same per shot. */
function hash(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawWallAndFloor(ctx) {
  const wall = ctx.createLinearGradient(0, 0, 0, FIELD.height);
  wall.addColorStop(0, PALETTE.wall);
  wall.addColorStop(0.72, PALETTE.wallDark);
  wall.addColorStop(0.72, PALETTE.floor);
  wall.addColorStop(1, '#12242f');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  // Wainscot line and floorboards.
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 446);
  ctx.lineTo(FIELD.width, 446);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.04)';
  for (let y = 470; y < FIELD.height; y += 26) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(FIELD.width, y);
    ctx.stroke();
  }
  // The rug Barnacle sleeps on.
  ctx.fillStyle = PALETTE.rug;
  roundedRect(ctx, 40, 520, 300, 84, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.rugEdge;
  ctx.lineWidth = 4;
  roundedRect(ctx, 52, 530, 276, 64, 8);
  ctx.stroke();
}

function drawWindow(ctx, state, time) {
  const cx = 640;
  const cy = 166;
  const r = 108;
  // Brass ring and the storm sky inside it.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 12, 0, TWO_PI);
  ctx.fill();
  const sky = ctx.createRadialGradient(cx, cy - 30, 10, cx, cy, r);
  sky.addColorStop(0, '#274b63');
  sky.addColorStop(1, '#0a1e2e');
  ctx.fillStyle = sky;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, TWO_PI);
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, TWO_PI);
  ctx.clip();
  // Jagged rocks below the ship, drawn first so the ship rides above them.
  ctx.fillStyle = '#050d14';
  ctx.beginPath();
  ctx.moveTo(cx - r, cy + r);
  ctx.lineTo(cx - 70, cy + 44);
  ctx.lineTo(cx - 30, cy + 74);
  ctx.lineTo(cx + 10, cy + 50);
  ctx.lineTo(cx + 60, cy + 80);
  ctx.lineTo(cx + r, cy + 58);
  ctx.lineTo(cx + r, cy + r);
  ctx.closePath();
  ctx.fill();
  // Distant ship: hull, mast and two lights, riding low above the rocks.
  const shipX = state.lampLit ? cx + 118 : cx - 96;
  const shipY = cy + 44;
  ctx.fillStyle = '#0b1520';
  ctx.beginPath();
  ctx.moveTo(shipX - 52, shipY);
  ctx.lineTo(shipX + 52, shipY);
  ctx.lineTo(shipX + 38, shipY + 14);
  ctx.lineTo(shipX - 38, shipY + 14);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(shipX - 4, shipY - 34, 8, 36);
  ctx.fillStyle = state.lampLit ? '#9fe8a8' : PALETTE.amberHot;
  ctx.beginPath();
  ctx.arc(shipX - 34, shipY - 6, 5, 0, TWO_PI);
  ctx.arc(shipX + 34, shipY - 6, 5, 0, TWO_PI);
  ctx.fill();
  ctx.fillStyle = state.lampLit ? 'rgba(159,232,168,0.25)' : 'rgba(255,217,122,0.25)';
  ctx.beginPath();
  ctx.arc(shipX - 34, shipY - 6, 12, 0, TWO_PI);
  ctx.arc(shipX + 34, shipY - 6, 12, 0, TWO_PI);
  ctx.fill();
  // The lamp beam sweeps out of the window once the lamp burns.
  if (state.lampLit) {
    const angle = -0.5 + 0.5 * Math.sin((time / BEAM_SWEEP_SECONDS) * TWO_PI);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle * 0.5);
    const beam = ctx.createLinearGradient(0, 0, 0, -r * 2.2);
    beam.addColorStop(0, 'rgba(255,217,122,0.55)');
    beam.addColorStop(1, 'rgba(255,217,122,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(-14, 0);
    ctx.lineTo(14, 0);
    ctx.lineTo(70, -r * 2.2);
    ctx.lineTo(-70, -r * 2.2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // Rain streaks on the glass.
  ctx.strokeStyle = 'rgba(200,230,240,0.35)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 26; i += 1) {
    const rx = cx - r + hash(i) * r * 2;
    const ry = cy - r + hash(i + 40) * r * 2;
    const len = 10 + hash(i + 80) * 16;
    const fall = ((time * 90 + hash(i + 120) * 60) % 140) - 20;
    ctx.beginPath();
    ctx.moveTo(rx, ry + fall - len);
    ctx.lineTo(rx - 3, ry + fall);
    ctx.stroke();
  }
  // Window crossbars.
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.stroke();
  ctx.restore();
}

function drawPortrait(ctx, state) {
  const rect = HOTSPOTS.portrait;
  if (state.portraitMoved) {
    // Swung aside on its hinge: a dark gap and the brass key on its nail.
    ctx.fillStyle = '#050d14';
    ctx.fillRect(rect.x + 8, rect.y + 8, rect.w - 16, rect.h - 16);
    ctx.strokeStyle = PALETTE.brassDark;
    ctx.lineWidth = 3;
    ctx.strokeRect(rect.x + 8, rect.y + 8, rect.w - 16, rect.h - 16);
    const kx = rect.x + rect.w / 2;
    const ky = rect.y + rect.h / 2;
    ctx.strokeStyle = PALETTE.brassBright;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(kx, ky - 14, 11, 0, TWO_PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(kx, ky - 3);
    ctx.lineTo(kx, ky + 26);
    ctx.moveTo(kx, ky + 18);
    ctx.lineTo(kx + 10, ky + 18);
    ctx.moveTo(kx, ky + 26);
    ctx.lineTo(kx + 10, ky + 26);
    ctx.stroke();
    // The portrait itself, hanging askew to the right.
    ctx.save();
    ctx.translate(rect.x + rect.w + 6, rect.y + 20);
    ctx.rotate(0.16);
    drawPortraitFrame(ctx, 0, 0, rect.w, rect.h);
    ctx.restore();
    return;
  }
  drawPortraitFrame(ctx, rect.x, rect.y, rect.w, rect.h);
}

function drawPortraitFrame(ctx, x, y, w, h) {
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(x - 6, y - 6, w + 12, h + 12);
  ctx.fillStyle = '#2c1f14';
  ctx.fillRect(x, y, w, h);
  // Anselm, in silhouette: white beard, oilskin coat, keeper's cap.
  ctx.fillStyle = '#d8c9a3';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h * 0.42, 26, 30, 0, 0, TWO_PI);
  ctx.fill();
  // Two dark eyes, so the old keeper reads as a person, not a pale blob.
  ctx.fillStyle = '#1c1410';
  ctx.beginPath();
  ctx.arc(x + w / 2 - 9, y + h * 0.38, 3, 0, TWO_PI);
  ctx.arc(x + w / 2 + 9, y + h * 0.38, 3, 0, TWO_PI);
  ctx.fill();
  ctx.fillStyle = '#3a2c1c';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h * 0.30, 24, 22, 0, Math.PI, TWO_PI);
  ctx.fill();
  ctx.fillRect(x + w / 2 - 30, y + h * 0.24, 60, 8);
  ctx.fillStyle = '#e8e0c8';
  ctx.beginPath();
  ctx.moveTo(x + w / 2 - 16, y + h * 0.52);
  ctx.lineTo(x + w / 2 + 16, y + h * 0.52);
  ctx.lineTo(x + w / 2 + 8, y + h * 0.86);
  ctx.lineTo(x + w / 2 - 8, y + h * 0.86);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4a3620';
  ctx.beginPath();
  ctx.moveTo(x + w / 2 - 34, y + h * 0.62);
  ctx.lineTo(x + w / 2 + 34, y + h * 0.62);
  ctx.lineTo(x + w / 2 + 44, y + h);
  ctx.lineTo(x + w / 2 - 44, y + h);
  ctx.closePath();
  ctx.fill();
}

function drawBookshelf(ctx) {
  const rect = HOTSPOTS.bookshelf;
  ctx.fillStyle = '#3a2416';
  ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
  const bookColors = ['#7a3b2e', '#2e5a6e', '#6e7a2e', '#54423a', '#8a6a24', '#33523a'];
  for (let shelf = 0; shelf < 3; shelf += 1) {
    const sy = rect.y + 14 + shelf * 92;
    for (let i = 0; i < 7; i += 1) {
      const bw = 18 + hash(shelf * 10 + i) * 8;
      const bx = rect.x + 10 + i * 24;
      ctx.fillStyle = bookColors[(shelf * 3 + i) % bookColors.length];
      ctx.fillRect(bx, sy, bw, 78);
      ctx.fillStyle = 'rgba(232,224,200,0.7)';
      ctx.fillRect(bx + 3, sy + 12, bw - 6, 3);
    }
    ctx.fillStyle = '#241608';
    ctx.fillRect(rect.x, sy + 78, rect.w, 8);
  }
}

function drawDeskAndLamp(ctx, state, time) {
  // The desk spans the lower middle of the room.
  ctx.fillStyle = '#4a2f1c';
  ctx.fillRect(200, 452, 880, 22);
  ctx.fillStyle = '#3a2416';
  ctx.fillRect(216, 474, 26, 146);
  ctx.fillRect(1038, 474, 26, 146);
  // The locked drawer, with its brass knob — or open, showing oil and paper.
  const drawer = HOTSPOTS.drawer;
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(drawer.x, drawer.y, drawer.w, drawer.h);
  ctx.strokeStyle = '#2c1a0c';
  ctx.lineWidth = 3;
  ctx.strokeRect(drawer.x, drawer.y, drawer.w, drawer.h);
  if (state.drawerOpen) {
    ctx.fillStyle = '#1c1208';
    ctx.fillRect(drawer.x + 10, drawer.y + 10, drawer.w - 20, drawer.h - 20);
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(drawer.x + 24, drawer.y + 34, 52, 30);
    ctx.fillStyle = '#e8e0c8';
    ctx.fillRect(drawer.x + 96, drawer.y + 26, 76, 48);
    ctx.strokeStyle = '#8a7a5a';
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i += 1) {
      ctx.beginPath();
      ctx.moveTo(drawer.x + 102, drawer.y + 34 + i * 9);
      ctx.lineTo(drawer.x + 166, drawer.y + 34 + i * 9);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = PALETTE.brassBright;
    ctx.beginPath();
    ctx.arc(drawer.x + drawer.w / 2, drawer.y + drawer.h / 2, 9, 0, TWO_PI);
    ctx.fill();
    ctx.fillStyle = '#2c1a0c';
    ctx.beginPath();
    ctx.arc(drawer.x + drawer.w / 2, drawer.y + drawer.h / 2 + 2, 3.5, 0, TWO_PI);
    ctx.fill();
  }
  drawLamp(ctx, state, time);
}

function drawLamp(ctx, state, time) {
  const lamp = HOTSPOTS.lamp;
  const cx = lamp.x + lamp.w / 2;
  const baseY = lamp.y + lamp.h;
  // Warm pool of light on the desk once the lamp burns.
  if (state.lampLit) {
    const glow = ctx.createRadialGradient(cx, baseY - 60, 10, cx, baseY - 60, 260);
    glow.addColorStop(0, 'rgba(255,179,71,0.5)');
    glow.addColorStop(1, 'rgba(255,179,71,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(cx - 260, baseY - 320, 520, 340);
  } else if (state.lampPrimed) {
    ctx.fillStyle = 'rgba(255,179,71,0.08)';
    ctx.beginPath();
    ctx.arc(cx, baseY - 60, 120, 0, TWO_PI);
    ctx.fill();
  }
  // Brass body, stem and chimney.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.ellipse(cx, baseY, 52, 12, 0, 0, TWO_PI);
  ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(cx - 8, baseY - 96, 16, 96);
  ctx.beginPath();
  ctx.ellipse(cx, baseY - 96, 44, 26, 0, 0, TWO_PI);
  ctx.fill();
  ctx.fillStyle = 'rgba(180,220,235,0.35)';
  ctx.beginPath();
  ctx.moveTo(cx - 20, baseY - 116);
  ctx.lineTo(cx + 20, baseY - 116);
  ctx.lineTo(cx + 13, baseY - 178);
  ctx.lineTo(cx - 13, baseY - 178);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx - 20, baseY - 116);
  ctx.lineTo(cx + 20, baseY - 116);
  ctx.lineTo(cx + 13, baseY - 178);
  ctx.lineTo(cx - 13, baseY - 178);
  ctx.closePath();
  ctx.stroke();
  // The wick, dark against the glass.
  ctx.strokeStyle = '#2c1a0c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx, baseY - 118);
  ctx.lineTo(cx, baseY - 132);
  ctx.stroke();
  // The flame, flickering when lit.
  if (state.lampLit) {
    const flicker = 1 + 0.12 * Math.sin(time * 9) + 0.06 * Math.sin(time * 23);
    const flame = ctx.createRadialGradient(cx, baseY - 132, 2, cx, baseY - 132, 34 * flicker);
    flame.addColorStop(0, '#fff3c4');
    flame.addColorStop(0.5, PALETTE.flame);
    flame.addColorStop(1, 'rgba(255,120,20,0)');
    ctx.fillStyle = flame;
    ctx.beginPath();
    ctx.ellipse(cx, baseY - 132, 20 * flicker, 32 * flicker, 0, 0, TWO_PI);
    ctx.fill();
  }
}

function drawCat(ctx, state, time) {
  // Barnacle, curled on the rug: a dark silhouette with amber eyes and a tail
  // that flicks when he has something to say.
  const cat = HOTSPOTS.cat;
  const cx = cat.x + cat.w / 2;
  const cy = cat.y + cat.h / 2 + 8;
  const tailWave = Math.sin(time * 2.2) * 6;
  ctx.strokeStyle = '#0c0c10';
  ctx.lineWidth = 12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 62, cy + 12);
  ctx.quadraticCurveTo(cx - 96, cy + 4, cx - 88, cy - 22 + tailWave);
  ctx.stroke();
  ctx.fillStyle = '#14141a';
  ctx.beginPath();
  ctx.ellipse(cx, cy, 78, 34, 0, 0, TWO_PI);
  ctx.fill();
  // Head, ears, eyes.
  ctx.beginPath();
  ctx.arc(cx + 62, cy - 18, 30, 0, TWO_PI);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx + 40, cy - 36);
  ctx.lineTo(cx + 46, cy - 62);
  ctx.lineTo(cx + 58, cy - 40);
  ctx.closePath();
  ctx.moveTo(cx + 66, cy - 40);
  ctx.lineTo(cx + 78, cy - 62);
  ctx.lineTo(cx + 86, cy - 34);
  ctx.closePath();
  ctx.fill();
  const blink = (time % 4) > 3.7 ? 0.15 : 1;
  ctx.fillStyle = PALETTE.amberHot;
  ctx.beginPath();
  ctx.ellipse(cx + 52, cy - 22, 5, 5 * blink, 0, 0, TWO_PI);
  ctx.ellipse(cx + 70, cy - 22, 5, 5 * blink, 0, 0, TWO_PI);
  ctx.fill();
  // A small brass name tag: he is somebody's cat.
  ctx.fillStyle = PALETTE.brassBright;
  ctx.beginPath();
  ctx.arc(cx + 62, cy + 8, 5, 0, TWO_PI);
  ctx.fill();
}

function drawHotspotGlow(ctx, hovered) {
  if (!hovered) return;
  const rect = HOTSPOTS[hovered];
  if (!rect) return;
  ctx.save();
  ctx.strokeStyle = PALETTE.hotspotGlow;
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 8]);
  ctx.shadowColor = PALETTE.hotspotGlow;
  ctx.shadowBlur = 18;
  if (hovered === 'window') {
    ctx.beginPath();
    ctx.arc(640, 166, 122, 0, TWO_PI);
    ctx.stroke();
  } else {
    roundedRect(ctx, rect.x - 6, rect.y - 6, rect.w + 12, rect.h + 12, 10);
    ctx.stroke();
  }
  ctx.restore();
  // A floating label so the player always knows what a hotspot is.
  ctx.font = 'bold 20px Georgia, serif';
  const label = rect.label;
  const width = ctx.measureText(label).width + 24;
  const lx = Math.min(Math.max(rect.x + rect.w / 2 - width / 2, 8), FIELD.width - width - 8);
  const ly = rect.y - 34 < 8 ? rect.y + rect.h + 10 : rect.y - 34;
  ctx.fillStyle = 'rgba(6,18,31,0.9)';
  roundedRect(ctx, lx, ly, width, 28, 6);
  ctx.fill();
  ctx.fillStyle = PALETTE.amberHot;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, lx + width / 2, ly + 15);
}

function drawEndingBanner(ctx) {
  ctx.fillStyle = 'rgba(6,18,31,0.82)';
  ctx.fillRect(0, 8, FIELD.width, 46);
  ctx.fillStyle = PALETTE.amberHot;
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('★  THE SHIP IS SAFE — THE LAMP BURNS  ★', FIELD.width / 2, 32);
}

/** Paint the whole scene for `state` at time `time` (seconds). */
export function drawScene(ctx, state, time) {
  ctx.clearRect(0, 0, FIELD.width, FIELD.height);
  drawWallAndFloor(ctx);
  drawWindow(ctx, state, time);
  drawPortrait(ctx, state);
  drawBookshelf(ctx);
  drawDeskAndLamp(ctx, state, time);
  drawCat(ctx, state, time);
  drawHotspotGlow(ctx, state.hovered);
  if (state.lampLit) drawEndingBanner(ctx);
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  function draw(state, time) {
    const scale = Math.min(canvas.width / FIELD.width, canvas.height / FIELD.height);
    const offsetX = (canvas.width - FIELD.width * scale) / 2;
    const offsetY = (canvas.height - FIELD.height * scale) / 2;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = PALETTE.nightDeep;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(scale, 0, 0, scale, offsetX, offsetY);
    drawScene(ctx, state, time);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }
  return { draw };
}
