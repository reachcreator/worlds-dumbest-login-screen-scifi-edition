# The World’s Dumbest Login Screen

A 45‑minute vibe-code mission from the AI Jam Discord. The brief: build a gloriously over-the-top, hyper-futuristic login screen that does way too much. We used the absolute minimum tech (plain HTML/CSS/JS + Anime.js via CDN), cranked the vibes, and shipped.

Fun twist: due to GPT‑5 “thinking,” I only got to type five prompts before the time limit hit. So we sprinted, embraced the chaos, and focused on spectacle over sense.

## What this is
- **A single static page** that boots straight into a deep-space scene
- **Glassmorphism login panel**: neon gradient branding, Orbitron/Inter combo
- **Always-on wormhole**: animated SVG tunnel rings with subtle wobble
- **Parallax starfield**: canvas stars with streaks that ramp during warp
- **Instant cockpit transition**: UI tilts/fades → HUD appears → warp now
- **Destination system**: glowing sun and 3–5 procedurally placed planets (some with rings) on a second canvas
- **Reset & replay**: hit “Again” to run the micro-journey on loop

No frameworks. No build. No dependencies beyond Anime.js CDN.

## Why it’s “dumb” (in the best way)
Because it’s a login that pretends to be a starship. It’s intentionally extra. The point was to have fun, bend minimal tech into something cinematic, and ship a coherent, vibey moment under ridiculous time pressure.

## Tech stack
- HTML + CSS + vanilla JS
- [Anime.js](https://animejs.com/) via CDN
- Inline SVG (tunnel, HUD) + Canvas (stars, destination system)

## Project structure
- `index.html` — Markup: stars canvas, tunnel SVG, cockpit HUD, UI, arrival overlay
- `style.css` — Neon glass UI, layout, HUD/tunnel layers
- `main.js` — Starfield, tunnel rings, parallax, warp timeline, cockpit HUD, destination system renderer

## Quick start
- Just open `index.html` in a modern browser
- For a local server (recommended):
  - Python 3: `python3 -m http.server`
  - Node: `npx http-server`

Controls
- Click “Engage” or press Enter to warp
- Move your mouse to influence camera parallax
- Click “Again” to rerun the sequence

## What we built in 45 minutes
- A “subspace social gateway” aesthetic (Elite/Star Trek vibes, but non-infringing)
- A smooth login → cockpit warp moment, with tasteful bloom/flash hints
- A tiny procedural “new system” reveal with a star and planets

## Notes
- All visuals are code-driven (no image assets)
- Designed to look good without a build step; drop anywhere and run

## License
Released under the Apache License, Version 2.0.

Copyright (c) 2025 The AI Jam Vibe Crew

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this project except in compliance with the License. You may obtain a copy of the License at:

- https://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.

## Credits
- Built during the AI Jam Discord “vibe code” sprint
- Pair-programmed with GPT‑5; five prompts under the clock

Have fun. Make it louder. Ship the vibe.