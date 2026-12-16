# Twin Lanterns — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/zyj6953-create/twin-lanterns-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/zyj6953-create/twin-lanterns-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Two pictures, lit by the same lanterns — but the twin is never quite
identical. **Twin Lanterns** is a complete spot-the-difference game that runs
offline in a desktop browser from static files: no build step, no network,
no assets. Every scene is drawn in code on canvas.

## Play

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
node serve.ts        # then visit http://localhost:8080
```

Click a difference on either picture. Found differences get a ring and a
check badge on both panels; the counter always shows how many remain.

- **Six hand-drawn scenes** of rising difficulty: Harbor Dawn (5),
  The Cozy Bakery (6), Moonlight Camp (7), Garden Tea Party (7),
  Rainy City Street (8) and Coral Reef Treasure (9).
- **Timer pressure** with a shrinking bar that turns red under 20 seconds.
- **Combos**: consecutive finds multiply the points; a wrong click costs
  5 seconds and resets the combo.
- **Hints**: three per level, ringing a hiding place in gold for 150 points.
- **Stars and unlocks**: finish fast with few mistakes for three stars;
  progress, stars and best score persist in `localStorage`.
- **Sound**: synthesized WebAudio chimes that climb with your combo.
- **Keyboard**: `H` hint, `P` pause, `R` restart, `M` level map.

## Layout

- `game/index.html` + `game/styles.css` — page shell and styling
- `game/src/main.js` — game flow, input, timer, scoring, overlays
- `game/src/levels.js` — campaign registry and screenshot presets
- `game/src/scenes/*.js` — one painter per scene, each with its differences
- `game/src/draw-helpers.js` — shared canvas primitives
- `game/src/audio.js` — synthesized sound effects
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — four real renders of the game mid-play

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed; see `LICENSE`.
