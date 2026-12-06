// The Keeper's Lamp: the screenshot scenes behind ?shot=start|search|primed|lit.
// Each one plays the real rules forward from a fresh world by calling the same
// clickHotspot() the player uses, so every frame is a state a real play-through
// reaches — and the same seed always gives the same frame.
import { LINES } from './dialogue.js';

/** Set `world` to the named scene and return the dialogue line to show. */
export function stageShot(name, world) {
  world.reset();
  if (name === 'search') {
    world.clickHotspot('portrait');
    world.clickHotspot('portrait');
    return world.state.dialogue;
  }
  if (name === 'primed') {
    world.clickHotspot('portrait');
    world.clickHotspot('portrait');
    world.state.selectedItem = 'key';
    world.clickHotspot('drawer');
    world.state.dialogue = LINES.lampPrimed;
    return world.state.dialogue;
  }
  if (name === 'lit') {
    world.clickHotspot('portrait');
    world.clickHotspot('portrait');
    world.state.selectedItem = 'key';
    world.clickHotspot('drawer');
    world.state.selectedItem = 'oil';
    world.clickHotspot('lamp');
    world.state.selectedItem = 'matches';
    world.clickHotspot('lamp');
    return world.state.dialogue;
  }
  return world.state.dialogue;
}
