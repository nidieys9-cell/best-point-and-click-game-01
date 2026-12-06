# The Keeper's Lamp

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/nidieys9-cell/best-point-and-click-game-01/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/nidieys9-cell/best-point-and-click-game-01/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A point-and-click adventure game, played offline in a desktop browser from
static files. No network requests, no external assets — all art is drawn in
code on a canvas, all sound is tiny WebAudio tones.

## The story

Stormy night, 1897. You are Wren, a young assistant keeper arriving at a
lighthouse whose lamp has gone dark. The old keeper Anselm has vanished,
leaving only his cat Barnacle. A ship is approaching the rocks. Light the
lamp before it strikes.

## How to play

Run `node serve.ts`, then open http://localhost:8080 in desktop Chrome.

- Click a glowing spot in the room: the portrait, the round window, the brass
  lamp, the desk drawer, the bookshelf — or Barnacle the cat.
- Click an inventory item (or press 1–4) to pick it up, then click where to
  use it. Escape deselects.
- The puzzle chain: portrait → brass key → locked drawer → lamp oil and a
  torn logbook page → oil on the lamp → matches on the lamp → the lamp
  blazes, the beam sweeps, and the ship turns away safe.
- Barnacle remembers what you did: his lines change as you progress.

## Screenshots

The four staged shots are reproducible from the game itself:

- `?shot=start&seed=1` — the opening scene
- `?shot=search&seed=1` — the portrait swung aside, key in hand
- `?shot=primed&seed=1` — the drawer open, oil in hand, lamp primed
- `?shot=lit&seed=1` — the lamp blazing, the ship safe, the ending

## Files

- `game/index.html` — canvas plus the dialogue and inventory bars
- `game/src/config.js` — constants, palette, hotspot rects
- `game/src/world.js` — state machine and puzzle logic
- `game/src/render.js` — canvas painting of the lamp room
- `game/src/input.js` — pointer, hover cursor, hit-testing
- `game/src/dialogue.js` — lines per state (Barnacle remembers)
- `game/src/audio.js` — WebAudio blips
- `game/src/shots.js` — deterministic `?shot` staging
- `game/src/main.js` — bootstrap and loop

---

<sub>Entered on [make.fun](https://make.fun/?ref=zm33jpqc&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
