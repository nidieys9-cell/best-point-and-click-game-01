// The Keeper's Lamp: tiny WebAudio tones only — a click, a chime, a low lamp
// hum. No audio files, no network. The context is made lazily on the first
// player gesture, so a headless screenshot run stays silent and error-free.

let context = null;

function audioContext() {
  if (context) return context;
  try {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    context = new Ctor();
  } catch {
    return null;
  }
  return context;
}

/** One short sine blip at `frequency` Hz, lasting `seconds`, at `gain` volume. */
function blip(frequency, seconds, gain, when = 0) {
  const ctx = audioContext();
  if (!ctx) return;
  try {
    if (ctx.state === 'suspended') void ctx.resume();
    const oscillator = ctx.createOscillator();
    const amp = ctx.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;
    const start = ctx.currentTime + when;
    amp.gain.setValueAtTime(0.0001, start);
    amp.gain.exponentialRampToValueAtTime(gain, start + 0.02);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
    oscillator.connect(amp);
    amp.connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + seconds + 0.05);
  } catch {
    // Sound is garnish: a browser that refuses it still plays the game.
  }
}

/** A soft click for any hotspot press. */
export function playClick() {
  blip(660, 0.08, 0.08);
}

/** A bright two-note chime for picking something up. */
export function playChime() {
  blip(880, 0.18, 0.09);
  blip(1318, 0.28, 0.07, 0.09);
}

/** A low rising hum as the lamp catches and blazes. */
export function playLampHum() {
  blip(220, 0.7, 0.08);
  blip(330, 0.9, 0.07, 0.15);
  blip(440, 1.1, 0.06, 0.3);
}
