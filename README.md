# The Saltlight Inn — a point and click game

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/hioraeriska/point-and-click-game-v1/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/hioraeriska/point-and-click-game-v1/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

Courier Wren arrives at the Saltlight Inn, a tide-locked lighthouse inn at
dusk. The ferry sights the inn's storm lamp when the low bell rings — and
the lamp is dark. Feed the hearth cat, free the brass cellar key, open the
cellar hatch, find the lamp striker, and light the storm lamp before the
low bell, or the ferry passes the shore in the dark.

A complete point and click game: a painted scene with a character, three
hotspots that look usable, a dialogue line, and an inventory strip with two
objects. Innkeeper Bram remembers everything you do and talks about it.

## How to play

Open `game/index.html` in a desktop browser. Click a hotspot to walk over
and use it; click an inventory object to pick it up, then click a hotspot
to use it there. Keyboard: arrow keys walk, `1`/`2` pick inventory items,
`Tab` cycles hotspots, `Enter` uses the highlighted one, `H` shows help.

## Layout

- `main.ts` — hands the game in: copies `game/` and `screenshots/` to the
  output dir and writes `dossier.json` with `buildDossier`.
- `game/index.html` — the page; loads the scripts in `game/src/`.
- `game/src/config.js` — canvas size, palette, layout.
- `game/src/story.js` — puzzle state, dialogue lines, what Bram remembers.
- `game/src/paint.js` — the painted room: window, hearth, bar, hatch.
- `game/src/actors.js` — Wren, Bram and Moss the cat, drawn and walking.
- `game/src/hotspots.js` — hotspot shapes, hit tests, cursor labels.
- `game/src/inventory.js` — the inventory strip and item selection.
- `game/src/sound.js` — small WebAudio bleeps, no sound files.
- `game/src/shots.js` — `?shot=1..4` staging for the screenshots.
- `game/src/main.js` — game loop, input, dialogue box, win screen.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.
- `screenshots/` — four real renders of the game's own code.

No network requests: every file the game loads lives under `game/`.
