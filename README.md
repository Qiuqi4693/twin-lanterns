# Twin Lanterns — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Qiuqi4693/twin-lanterns/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Qiuqi4693/twin-lanterns/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A complete, original spot-the-difference game that runs offline in a desktop
browser from its own static files. Every scene is painted twice from code —
no image files, no libraries, no network requests — but the twin picture
quietly hides small changes: a vanished owl, a swapped scarf, a lamp gone
dark.

## The five scenes

1. **Lantern Harbor** — dusk, a lighthouse, festival lanterns (8 differences)
2. **Bakery Lane** — morning bread, a clock tower, a cat with a scarf (8)
3. **Firefly Camp** — tent, campfire kettle, an owl on a branch (8)
4. **Sunlit Greenhouse** — sunflowers, tomatoes, a sleeping cat (9)
5. **Snowfall Village** — aurora skies, a snowman, a little fox (10)

43 differences in all, each one revealed with its own label when found.

## How to play

- **Mouse:** click a difference on either picture.
- **Keyboard:** arrow keys or WASD move the ring, Enter marks, Tab switches
  picture, H asks for a hint, P pauses, M toggles sound.
- Quick consecutive finds build a streak multiplier (up to ×4). Wrong taps
  cost 25 points and 3 seconds. Hints ring one hiding spot for 50 points.
- Finish a scene for a time bonus and up to three stars; progress is kept
  in the browser.

Sounds are synthesized with WebAudio — chimes that rise with your streak,
a low buzz for wrong taps, and a small fanfare for a solved scene.

## Run it

Serve the `game/` folder with any static file server, or open
`game/index.html` directly in desktop Chrome:

```sh
python3 -m http.server --directory game 8080
# then open http://localhost:8080
```

## Layout

- `game/index.html`, `game/styles.css` — page, HUD and overlays
- `game/src/helpers.js` — shared canvas painting helpers
- `game/src/scene-*.js` — one painter per scene
- `game/src/scenes.js` — level registry and difference locations
- `game/src/renderer.js` — markers, hint rings, confetti
- `game/src/input.js` — mouse and keyboard input
- `game/src/audio.js` — synthesized sound effects
- `game/src/main.js` — game flow, timer, scoring
- `main.ts` — hand-in program: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` (Node 22)
- `screenshots/` — four real renders of the game in play

## License

MIT — see `LICENSE`.
