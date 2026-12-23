# Last Buck

Part of [D3stiny's Arcade](../../README.md).

A 3D scratch-off and casino incremental for phones. You start with nothing on a curb, scrape together a dollar, and scratch your way to the moon.

Play money only. Nothing in the game costs or pays real cash.

## What is in it

- 72 scratch tickets in 17 catalogs, neon and black tie ones included, with 25 ways to play, scratched by dragging a 3D coin
- Thicker coats on later tickets, high-risk tickets with huge prizes, and cursed ones that can cost you the run
- Win on a ticket to unlock the next one, then hit jackpots to open the next catalog
- A 3D ticket terminal that clamps, scans, pays and shreds
- 11 upgrades, 10 hirable crew, 7 homes that change the whole scene
- A casino with slots, blackjack, plinko, roulette, a crash rocket and a prize wheel
- Avatar outfits, coins, foils, card backs, table felts and scratch dust
- Trophies, VIP levels, lucky clovers, pay while you are away, and a prestige reset with perks

## Run it

There is no build step. Serve the folder with any static server:

    python3 -m http.server

The live site is https://ghostlygamer8856-glitch.github.io/last-buck/ and GitHub Pages serves it from the `gh-pages` branch. To update it after a change:

    git push origin main && git push origin main:gh-pages

## Where things are

| File | What it does |
| --- | --- |
| `js/state.js` | Every price, payout and formula, plus saving |
| `js/scratch.js` | Tickets, scratching, junk pickups, the bot |
| `js/modes.js` | The rules for every kind of ticket |
| `js/skins.js` | Looks for the machine, bought with clovers |
| `js/stage.js` | Keeps the machine quiet while you are on other screens |
| `js/slip.js` | The payout slip on the machine: symbols, prizes and XP |
| `js/terminal.js` | The ticket terminal: screen, Redeem key, shredder |
| `js/rig.js` | The frame and laser scanner the ticket clamps onto |
| `js/physics.js` | Falling coins, cans and bills |
| `js/models.js` | Loads 3D models, runs the traffic |
| `js/ticket-art.js` | Draws ticket faces and foil |
| `js/homes.js` | The seven 3D homes |
| `js/people.js` | Crew room and closet |
| `js/casino.js` | The casino floor and its games |
| `js/house.js` | How hard the casino leans on you early on |
| `js/ask.js` | What Pip answers when you tap him |
| `js/looks.js` | The neon and black tie ticket designs |
| `js/mini.js`, `js/arm.js` | Mini Chomper, and the Sorting Arm with its joint math |
| `js/last.js` | The Last Ticket, both endings and the rebirth shop |
| `js/pip.js` | Pip, the pixel penny, his dialogue box and the tour |
| `js/lux.js` | Silver, gold, diamond and prism text, and coin faces |
| `js/gfx.js` | Renderer, materials, particles, coins, characters |
| `js/main.js` | Menus, HUD, events, main loop |

3D models in `models/` are by Polyfork (https://polyfork.dev), CC BY 4.0. Each one is credited in `models/CREDITS.md`.

three.js r180 is bundled in `lib/` (MIT). Fonts in `fonts/` are open licensed (OFL and Apache 2.0), including Pixelify Sans (OFL) for Pip.

## Before you push

Run `node tools/bump.mjs`. It stamps a new version so players get the update as soon as they open the game.
