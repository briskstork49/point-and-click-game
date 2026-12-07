# point-and-click-game

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/briskstork49/point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/briskstork49/point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**Mabel and the Midnight Lighthouse** — a hand-drawn point-and-click adventure. Dusk is falling over the coast, the great lamp is dark, and the ship *Merriweather* is still out at sea. Help Mabel, the young lighthouse keeper, find the brass key, unlock the old sea-chest, and light the lamp so the ship can come home.

The scene, the keeper and every hotspot are hand-drawn inline SVG — no external images. Three usable hotspots form one puzzle chain (key → chest → lamp), Mabel's dialogue changes with what you have already done, a ship's log records each step, and the ending sweeps the beam out over the water.

## Run it

Serve `game/` with any static server and open `game/index.html` in a desktop browser. For example:

```sh
cd game
python3 -m http.server 8080
# open http://localhost:8080
```

No build step, no network requests, no external assets.

## How to play

- Click the glowing spots to explore: the brass key by the door, the locked sea-chest, the great lamp.
- Click an item in your satchel to hold it, then click something to use it on (the key opens the chest; the oil lights the lamp).
- Hover a hotspot to see what it is; Mabel always has something to say about what you try.
