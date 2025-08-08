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

---

## Sprint 2 — "World's Dumbest Login" goes full warp

Goal: Keep the MVP minimal but make the moment-to-moment feel outrageous. The login happens centered in a visible, always-on wormhole. On engage the ship (Elite Cobra Mk III–inspired, non-infringing) warps into the tunnel, vanishes, and the camera transitions into an Elite-style cockpit view as we streak through subspace before arriving at a new system.

### Scope (v2 Enhancements)
- [x] Wormhole persistence: tunnel stays visible at all times; slow orbital wobble
- [x] Camera/view lag + parallax: stars center follows input with smoothing; subtle auto drift
- [x] Ship SVG upgrade: sharper wedge hull, nacelles, canopy, plating; 3D tilt during approach
- [x] Revised warp-in sequence: ship enters, aligns, compresses into tunnel, disappears
- [x] Cockpit HUD overlay: neon arcs/gridlines; inside-the-wormhole travel phase
- [x] Maintain tunnel on-screen during warp; keep rings accelerating/rotating
- [x] Arrival: settle streaks, fade HUD, present arrival overlay; reset path

### Acceptance (v2)
- [x] Tunnel never disappears between idle, warp-in, cockpit, and arrival
- [x] Starfield center has noticeable but tasteful follow lag to mouse movement
- [x] Ship movement feels more 3D (tilt/roll/yaw) and more Elite-inspired without direct copying
- [x] Cockpit HUD appears after ship vanishes and animates while traveling
- [x] One-click reset returns to idle with UI visible and inputs enabled

### Implementation Steps (v2)
1) [x] Add camera center smoothing and mouse parallax to starfield
2) [x] Upgrade ship SVG geometry and enable 3D-ish transforms
3) [x] Keep tunnel visible; add continuous subtle rotation/wobble
4) [x] Rework timeline: ship approach → warp compression → cockpit HUD phase
5) [x] Arrival state: decelerate streaks; keep tunnel; show overlay; reset hook
6) [ ] Quick pass on glow/pulse polish and QA

### Notes
- Library: Anime.js via CDN (timelines, stagger, transform animations). No frameworks/build tools.
- All assets remain inline (SVG/Canvas) to keep single-file deploy simple.

## Sprint 2.1 — Zip ship + destination system

### Scope
- [x] Ship zips across screen with fake-3D skew/rotate
- [x] Destination star system rendered on canvas (sun glow + 3–5 planets, occasional rings)
- [x] Tunnel wobble toned so it never drifts off-screen while idle
- [x] System appears during travel before arrival overlay
- [x] Reset hides system and restores idle

### Acceptance
- [x] Before login, tunnel remains centered and visible at all times
- [x] Ship motion reads as 3D via skew/rotate/scale and screen-crossing zip
- [x] Arrival shows a star and planets behind the overlay
