# D3stiny's Arcade

A game library you can walk around in. Every game is an arcade cabinet in a 3D room, with real gameplay on its screen and your own progress from this device on its panel. Drop in a token to play.

Play: https://ghostlygamer8856-glitch.github.io/last-buck/

| Game | Where it lives |
| --- | --- |
| Last Buck | `games/last-buck/` in this repo |
| Device Empire | its own repo, [device-empire](https://github.com/ghostlygamer8856-glitch/device-empire), so its website and Windows app always stay in step |

## Adding a game
1. Put the game in `games/NAME/`, or use the address of its own site.
2. Record a loop for the screen, 432 by 576 pixels, as `media/NAME.webm`, `media/NAME.mp4` and a still `media/NAME.webp`.
3. Add an entry to `js/games.js` and its printed art to `ART` in `js/art.js`.

## Before every push
Run `node tools/bump.mjs`. It gives the arcade and the games new version numbers, so phones load the new files right away.

| File | What it does |
| --- | --- |
| `js/main.js` | The room, camera, touch controls and the panel |
| `js/cabinet.js` | How a cabinet is built, with its screen, stick, buttons and coin door |
| `js/art.js` | Carpet, neon and cabinet art |
| `js/games.js` | The list of games, and how to read each save (read only) |
| `js/sfx.js` | Sounds |

Fonts are Archivo, Tilt Neon, Saira and Bungee, all under the SIL Open Font License. 3D uses three.js (MIT).
