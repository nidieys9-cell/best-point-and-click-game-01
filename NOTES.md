# The Keeper's Lamp — build log

Original point-and-click adventure for make.fun
`best-point-and-click-game-20261206-2000`. All names fictional (Wren, Anselm,
Barnacle). Built 2026-12-07 in this directory only. The parent handles GitHub
repo creation/push and kit check/submit; nothing was submitted from here.

## Concept

Stormy night, 1897. Wren, assistant keeper, arrives at a lighthouse whose
lamp is dark; old keeper Anselm has vanished, leaving only his cat Barnacle.
A ship is near the rocks. Puzzle chain: portrait → brass key → locked drawer
→ lamp oil + torn logbook page → oil on lamp → matches on lamp → lamp blazes,
beam sweeps, ship turns away safe. Barnacle's dialogue lines change with
progress (he remembers what the player did).

## Iteration v1 (built, served on :8091, screenshotted, inspected)

- Full game written: `game/index.html` + 8 source files, one job each.
- Headless-shell screenshots at 1280×800 for all 4 `?shot` states; all four
  read back visually. Dialogue bar, inventory strip (2 items at start),
  painted scene, cat, portrait, window, bookshelf, lamp and drawer all
  present and legible.
- Problems found on inspection:
  1. The ship was invisible in start/search/primed — the rocks were painted
     after the ship and covered it.
  2. Barnacle overlapped the open drawer, hiding the oil can and logbook page.
  3. The portrait read as a pale blob (no eyes).
  4. The lamp chimney read as a floating blue cup; no wick.
  5. The primed shot showed the wrong line ("The lamp is dry") instead of
     the primed line.
  6. Dead `time` variable in `main.js` runGame loop.

## Iteration v2 (fixes, re-verified)

1. Rocks now paint before the ship; ship rides above them with two glowing
   lights (amber while in danger, green once safe) and a visible mast.
2. Cat and rug moved left (hotspot x 168 → 60, rug x 120 → 40); drawer
   contents fully visible when open.
3. Portrait gained two dark eyes.
4. Chimney narrowed, given a dark wick line.
5. `shots.js` primed state now sets the lampPrimed line.
6. Dead variable removed.
- All 4 v2 shots re-read visually: ship lights visible in the window,
  drawer contents clear, ending banner + flame + beam read clearly in `lit`.

## Final verification (all pass)

(a) `MAKEFUN_OUTPUT_DIR=out node main.ts` exits 0, twice; `diff -r out out2`
    → BYTE-IDENTICAL. `out/dossier.json` = 437,762 bytes (< 1.5 MiB cap),
    no refusals printed.
(b) Screenshots (JPEG q80, converted from the unedited headless renders):
    - `1-start.jpg` 1280×800, 69,298 bytes
    - `2-search.jpg` 1280×800, 73,098 bytes
    - `3-primed.jpg` 1280×800, 74,941 bytes
    - `4-lit.jpg` 1280×800, 81,794 bytes
    All ≤ 256 KiB, long side ≤ 1280, short side ≥ 480.
(c) `grep -riE 'https?://' game/` → 0 hits (no network references).
(d) Privacy grep for real personal data (real name, both phone numbers, both
    emails, Hooksett address) over `game/`, `.makefun/`, `README.md`,
    `shots.json` → 0 hits. All names/places in the game are fictional.
(e) Game loads with no console errors: headless `--enable-logging=stderr`
    run of the plain page showed no errors/uncaught exceptions; `--dump-dom`
    runs for all four shots rendered the dialogue bar and inventory.
(f) Every screenshot shows: painted scene + Barnacle the cat + ≥3
    usable-looking hotspots (portrait, round window, brass lamp, drawer,
    bookshelf) + a dialogue line with speaker name + an inventory strip with
    2+ objects. Verified by visual read-back and by DOM dumps:
    - start: dialogue "So the new keeper finally came…", 2 items
      (Box of Matches, Pocket Watch)
    - search: dialogue "A key! Anselm hid his spares…", 3 items (+ Brass Key)
    - primed: dialogue "Oil in the lamp — good. Now a match, Wren…",
      3 items (Matches, Watch, Lamp Oil)
    - lit: dialogue "The lamp burns, the ship is safe…", 2 items
      (Matches, Watch — oil consumed)

## Play-test

The staged shots drive the real `clickHotspot()` path (portrait → key →
drawer → oil → lamp → matches), so each frame is a state a real play-through
reaches. Full chain verified end-to-end through the `?shot=lit` state.

## Notes / caveats

- `/opt/meta-chromium/chrome` could not start here ("Hatch WebGL domain
  policy is required"); screenshots were taken with the headless shell at
  `~/workspace/makefun/browsers/chrome-headless-shell-linux64/chrome-headless-shell`
  (`--headless --window-size=1280,800 --virtual-time-budget=5000`).
- The `out/` directory from the verification run is left in place for the
  parent to inspect; `out2/` was removed after the byte-identical check.
- No `~/.makefun` access, no keypair use, no GitHub repo work, no kit
  check/submit was done in this build — all left to the parent.
