# Last Buck

A 3D scratch-off and casino incremental for phones. You start with nothing on a curb, scrape together a dollar, and scratch your way to the moon.

Play money only. Nothing in the game costs or pays real cash.

## What is in it

- 10 scratch tickets with six different rule sets, scratched by dragging a real 3D coin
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
| `js/ticket-art.js` | Draws ticket faces and foil |
| `js/homes.js` | The seven 3D homes |
| `js/people.js` | Crew room and closet |
| `js/casino.js` | The casino floor and its games |
| `js/gfx.js` | Renderer, materials, particles, coins, characters |
| `js/main.js` | Menus, HUD, events, main loop |

three.js r180 is bundled in `lib/` (MIT). Fonts in `fonts/` are open licensed (OFL and Apache 2.0).
