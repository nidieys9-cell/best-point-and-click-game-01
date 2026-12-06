// The Keeper's Lamp: pointer and keyboard input. The canvas is scaled to the
// window, so every pointer position is mapped back into scene coordinates
// before hit-testing; the hovered hotspot glows and the cursor answers at once.
import { FIELD } from './config.js';

/** Attach pointer + keyboard handling to the canvas; `onClick` gets a hotspot id. */
export function createInput(canvas, world, onClick) {
  function toScene(event) {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width / FIELD.width, rect.height / FIELD.height);
    const offsetX = (rect.width - FIELD.width * scale) / 2;
    const offsetY = (rect.height - FIELD.height * scale) / 2;
    return {
      x: (event.clientX - rect.left - offsetX) / scale,
      y: (event.clientY - rect.top - offsetY) / scale,
    };
  }

  canvas.addEventListener('pointermove', (event) => {
    const point = toScene(event);
    const id = world.hotspotAt(point.x, point.y);
    world.state.hovered = id;
    canvas.style.cursor = id ? 'pointer' : 'default';
  });

  canvas.addEventListener('pointerleave', () => {
    world.state.hovered = null;
    canvas.style.cursor = 'default';
  });

  canvas.addEventListener('pointerdown', (event) => {
    const point = toScene(event);
    const id = world.hotspotAt(point.x, point.y);
    if (id) onClick(id);
  });

  // Keyboard: 1-4 selects an inventory item (or deselects it), Escape clears.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      world.state.selectedItem = null;
      return;
    }
    const index = Number.parseInt(event.key, 10) - 1;
    if (Number.isInteger(index) && index >= 0 && index < world.state.inventory.length) {
      const item = world.state.inventory[index];
      world.state.selectedItem = world.state.selectedItem === item ? null : item;
    }
  });
}
