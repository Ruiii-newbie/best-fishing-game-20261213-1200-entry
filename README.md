# Lantern Tide — Night Market Fishing

A complete original fishing game: cast from a lantern-lit dock at dusk,
read the line tension instead of mashing, and sell your catch at the
night market.

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/Ruiii-newbie/best-fishing-game-20261213-1200-entry/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/Ruiii-newbie/best-fishing-game-20261213-1200-entry/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

Bounty: https://make.fun/bounty/best-fishing-game-20261213-1200

## How to play

Open `game/index.html` in a browser (no build step, no network needed).

- **Hold SPACE / mouse** to charge your cast, **release** to cast toward
  the visible fish shadows.
- When the bobber shows **!**, press SPACE instantly to hook.
- During the fight, **hold to reel** while tension is in the green and
  **release** when it climbs into the red — mashing snaps the line.
  Watch the fish's stamina and distance.
- **1 / 2 / 3** — Lantern Pier, Coral Reef, Deep Channel. Spot and
  time of day (dawn/day/dusk/night) change which of the 10 species bite,
  from Silver Perch to the legendary Golden Opah.
- **S** — night market shop: sell fish, buy rod / lure / bait upgrades
  and lantern oil. **L** catch log, **P** pause, **H** help, **M** mute.
- Complete market quests (catch counts, rare/legendary fish, earnings)
  before the day timer runs out; a new day pays a market stipend.

Every catch shows a catch card (species, weight, rarity, value) and is
counted in the catch log and creel inventory.

## Screenshot staging

`game/index.html?shot=1` mid-fight with log + shop · `?shot=2` catch
card + log · `?shot=3` shop open · `?shot=4` dusk deep-channel quest.
The default load is already a dense mid-gameplay scene.

## Structure

- `game/index.html` + `game/style.css` — page, HUD, panels
- `game/js/world.js` — spots, gear, quests, day cycle
- `game/js/fish.js` — species table, rarity, shadows
- `game/js/casting.js` — cast / bite / tension fight state machine
- `game/js/shop.js` — market, selling, log + inventory rendering
- `game/js/render.js` — canvas scene (sky, water, dock, angler, fish)
- `game/js/audio.js` — WebAudio sound effects
- `game/js/game.js` — main loop, input, HUD, screenshot staging
- `main.ts` — make.fun hand-in (copies `game/` + `screenshots/`, builds dossier)
