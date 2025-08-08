# SLIPSTREAM — Ridiculously Futuristic Login (MVP)

A minimal, single-page, static MVP using Anime.js that puts a login UI at the heart of a warp tunnel. On login, a non-infringing, Elite-inspired ship warps into a tunnel with flashy effects.

## Branding & Theme
- Name: SLIPSTREAM
- Tagline: "Subspace social gateway"
- Visual vibe: Elite/Star Trek-inspired, neon cyan/magenta on deep-space blacks; glassmorphism panels; warp tunnel rings and star streaks.

## Tech Stack (minimal)
- Static HTML + CSS + vanilla JS
- Anime.js via CDN
- Inline SVG for tunnel + ship
- Canvas for starfield/streaks

## File Structure
- `index.html`
- `style.css`
- `main.js`
- (optional) `assets/` for future expansion — skipped for MVP

## Core MVP Scope
- [x] Futuristic login UI in center (username, password, login button)
- [x] Ambient space scene
  - [x] Canvas starfield with idle drift
  - [x] SVG warp tunnel rings with subtle rotation/perspective
- [x] Non-infringing Cobra MkIII-inspired ship (inline SVG) hidden until login
- [x] Anime.js-powered idle animations
- [x] Login sequence timeline
  - [x] Disable inputs
  - [x] UI rotates/fades to reveal ship
  - [x] Ship rises, rotates, and locks on axis
  - [x] Tunnel speeds up + star streaks intensify
  - [x] White flash / chromatic bloom hint
  - [x] "Arrival" overlay (placeholder destination)

## Nice-to-haves (if time permits)
- [ ] Mouse parallax on background
- [ ] Subtle UI hum/glow pulsing
- [x] Keyboard Enter triggers login
- [x] Accessibility: focus states and ARIA labels

## Acceptance for MVP
- [x] One `index.html` loads and runs without build tools
- [x] Anime.js animations are visible on load (ambient) and on Login click (sequence)
- [x] Ship appears only during sequence and "warps" convincingly
- [x] No external images required (pure CSS/SVG/Canvas)

## Implementation Steps
1) [x] Scaffold files and include Anime.js (CDN)
2) [x] Layout scene containers: `#stars` canvas, `#tunnel` svg, `#ui` login
3) [x] Style base: glassmorphism UI, neon palette
4) [x] Implement starfield canvas (idle)
5) [x] Implement warp tunnel rings (SVG + Anime.js stagger)
6) [x] Add ship SVG (hidden)
7) [x] Idle ambient loop animations
8) [x] Implement Login timeline choreography
9) [x] Arrival overlay and reset behavior (for demo)
10) [ ] Polish and quick QA
