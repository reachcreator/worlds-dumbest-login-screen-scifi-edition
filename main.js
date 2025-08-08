/*
  SLIPSTREAM MVP logic
  - Starfield canvas (idle)
  - SVG rings generation + ambient animation
  - Login timeline using anime.js
*/

const $ = (sel) => document.querySelector(sel)
const $$ = (sel) => Array.from(document.querySelectorAll(sel))

// Elements
const canvas = $('#stars')
const ctx = canvas.getContext('2d')
const systemCanvas = $('#system')
const sctx = systemCanvas.getContext('2d')
const ringsGroup = $('#rings')
const ship = $('#ship')
const engineTrails = $('#engine-trails')
const cockpit = $('#cockpit')
const hud = $('#hud')
const ship3d = $('#ship3d')
const shipSvg = $('#shipSvg')
const ui = $('#ui')
const arrival = $('#arrival')
const loginBtn = $('#login')
const resetBtn = $('#reset')
const username = $('#username')
const password = $('#password')

// Resize canvas
function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.floor(canvas.clientWidth * dpr)
  canvas.height = Math.floor(canvas.clientHeight * dpr)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  systemCanvas.width = Math.floor(systemCanvas.clientWidth * dpr)
  systemCanvas.height = Math.floor(systemCanvas.clientHeight * dpr)
  sctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}
window.addEventListener('resize', resizeCanvas)
resizeCanvas()

// Starfield with parallax center lag
const stars = []
const NUM_STARS = 240
let centerX = 0.5
let centerY = 0.5
let targetCenterX = 0.5
let targetCenterY = 0.5
let autoDriftT = 0
function initStars() {
  stars.length = 0
  const { width, height } = canvas
  for (let i = 0; i < NUM_STARS; i++) {
    stars.push({
      x: Math.random() * canvas.clientWidth,
      y: Math.random() * canvas.clientHeight,
      z: Math.random() * 1 + 0.2,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      size: Math.random() * 1.6 + 0.2,
    })
  }
}
initStars()

let streakFactor = 0.0 // 0..1

function drawStars(dt) {
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight)
  const w = canvas.clientWidth
  const h = canvas.clientHeight
  // Follow target center with smoothing
  centerX += (targetCenterX - centerX) * 0.06
  centerY += (targetCenterY - centerY) * 0.06
  const cx = w * centerX
  const cy = h * centerY

  for (const s of stars) {
    // Idle drift
    s.x += s.vx * (dt * 0.06)
    s.y += s.vy * (dt * 0.06)

    // Wrap
    if (s.x < -10) s.x = w + 10
    if (s.x > w + 10) s.x = -10
    if (s.y < -10) s.y = h + 10
    if (s.y > h + 10) s.y = -10

    // Streaks toward center as factor rises
    const dx = s.x - cx
    const dy = s.y - cy
    const len = Math.hypot(dx, dy)
    const dirX = dx / (len || 1)
    const dirY = dy / (len || 1)

    const streakLen = streakFactor * (22 + len * 0.14)

    // Color shift with factor
    const c1 = [0, 229, 255]
    const c2 = [255, 0, 170]
    const t = (s.z - 0.2) / 0.8
    const r = Math.round(c1[0] * (1 - t) + c2[0] * t)
    const g = Math.round(c1[1] * (1 - t) + c2[1] * t)
    const b = Math.round(c1[2] * (1 - t) + c2[2] * t)

    ctx.strokeStyle = `rgba(${r},${g},${b},${0.55 + 0.45 * s.z})`
    ctx.lineWidth = s.size * (1 + streakFactor * 1.8)
    ctx.beginPath()
    ctx.moveTo(s.x, s.y)
    ctx.lineTo(s.x - dirX * streakLen, s.y - dirY * streakLen)
    ctx.stroke()
  }
}

let last = performance.now()
function loop(ts) {
  const dt = Math.min(50, ts - last)
  last = ts
  drawStars(dt)
  drawSystem(dt)
  requestAnimationFrame(loop)
}
requestAnimationFrame(loop)

// Tunnel rings generation
function createRings() {
  ringsGroup.innerHTML = ''
  const ringCount = 24
  for (let i = 0; i < ringCount; i++) {
    const r = 4 + i * 1.6
    const ring = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse')
    ring.setAttribute('cx', '0')
    ring.setAttribute('cy', '0')
    ring.setAttribute('rx', String(r))
    ring.setAttribute('ry', String(r * 0.55))
    ring.setAttribute('opacity', String(0.1 + (i / ringCount) * 0.6))
    ring.style.transformOrigin = '50% 50%'
    ringsGroup.appendChild(ring)
  }
}
createRings()

// Idle ring animation + subtle wobble
const ringEls = () => $$('#rings ellipse')
function ambientRings() {
  const els = ringEls()
  anime({
    targets: els,
    rotate: [0, 360],
    duration: 80000,
    easing: 'linear',
    loop: true,
    delay: anime.stagger(200, { from: 'center' }),
  })
  anime({
    targets: els,
    strokeDasharray: (el, i) => `${6 + (i%5)*2} ${14 + (i%7)*3}`,
    strokeDashoffset: [0, 120],
    duration: 10000,
    easing: 'linear',
    loop: true,
    delay: anime.stagger(120, { from: 'center' }),
  })
  anime({
    targets: '#tunnel',
    rotateZ: [ -0.5, 0.5 ],
    direction: 'alternate',
    duration: 9000,
    easing: 'easeInOutSine',
    loop: true
  })
}
ambientRings()

// System (arrival) renderer
let systemVisible = false
let systemPlanets = []
let systemSun = null

function generateSystem() {
  const w = systemCanvas.clientWidth
  const h = systemCanvas.clientHeight
  const cx = w * 0.62
  const cy = h * 0.42
  systemSun = {
    x: cx,
    y: cy,
    r: Math.min(w, h) * 0.08,
    hue: 48 + Math.random()*20
  }
  systemPlanets = Array.from({ length: 3 + Math.floor(Math.random()*3) }).map((_, i) => {
    const angle = Math.random() * Math.PI * 2
    const dist = (i+1) * Math.min(w,h) * (0.08 + Math.random()*0.08) + systemSun.r*0.9
    return {
      x: cx + Math.cos(angle) * dist,
      y: cy + Math.sin(angle) * dist,
      r: Math.min(w,h) * (0.018 + Math.random()*0.03),
      hue: 180 + Math.random()*160,
      ring: Math.random() < 0.35
    }
  })
}

function drawSystem(dt) {
  sctx.clearRect(0,0,systemCanvas.clientWidth, systemCanvas.clientHeight)
  if (!systemVisible) return
  const w = systemCanvas.clientWidth
  const h = systemCanvas.clientHeight
  // Glow sun
  const grd = sctx.createRadialGradient(systemSun.x, systemSun.y, 0, systemSun.x, systemSun.y, systemSun.r*2.2)
  grd.addColorStop(0, `hsla(${systemSun.hue},100%,60%,0.9)`)
  grd.addColorStop(1, 'rgba(255,240,200,0)')
  sctx.fillStyle = grd
  sctx.beginPath(); sctx.arc(systemSun.x, systemSun.y, systemSun.r*2.2, 0, Math.PI*2); sctx.fill()
  // Core sun
  sctx.fillStyle = `hsl(${systemSun.hue},100%,55%)`
  sctx.beginPath(); sctx.arc(systemSun.x, systemSun.y, systemSun.r, 0, Math.PI*2); sctx.fill()
  // Planets
  for (const p of systemPlanets) {
    const shade = `hsl(${p.hue},80%,60%)`
    sctx.fillStyle = shade
    sctx.beginPath(); sctx.arc(p.x, p.y, p.r, 0, Math.PI*2); sctx.fill()
    if (p.ring) {
      sctx.strokeStyle = `hsla(${p.hue},80%,70%,0.8)`
      sctx.lineWidth = 2
      sctx.beginPath(); sctx.ellipse(p.x, p.y, p.r*1.6, p.r*0.6, 0.3, 0, Math.PI*2); sctx.stroke()
    }
    // Simple terminator
    const grd2 = sctx.createRadialGradient(p.x- p.r*0.4, p.y- p.r*0.4, 0, p.x, p.y, p.r*1.4)
    grd2.addColorStop(0, 'rgba(0,0,0,0)')
    grd2.addColorStop(1, 'rgba(0,0,0,0.5)')
    sctx.fillStyle = grd2
    sctx.beginPath(); sctx.arc(p.x, p.y, p.r*1.4, 0, Math.PI*2); sctx.fill()
  }
}

// UI helpers
function setDisabled(isDisabled) {
  for (const el of [username, password, loginBtn]) {
    el.disabled = isDisabled
  }
}

function showArrival() {
  arrival.hidden = false
  anime({ targets: '#arrival', opacity: [0,1], duration: 400, easing: 'easeOutQuad' })
}

function hideArrival() {
  anime({ targets: '#arrival', opacity: [1,0], duration: 300, easing: 'easeInQuad', complete: () => {
    arrival.hidden = true
  }})
}

// Login timeline
function runLoginSequence() {
  if (loginTimeline?.began && !loginTimeline.completed) return

  setDisabled(true)

  const root = document.documentElement
  const tl = anime.timeline({ autoplay: false })

  // Subtle shake + tilt of UI as power-up
  tl.add({
    targets: '#ui',
    translateZ: 0,
    rotateX: [0, -6],
    rotateY: [0, 4],
    scale: [1, 1.02],
    duration: 400,
    easing: 'easeOutCubic',
  })
  // UI fades & tilts out; ship intro
  tl.add({
    targets: '#ui',
    opacity: [1, 0],
    translateY: [0, 10],
    duration: 500,
    easing: 'easeInOutQuad',
    complete: () => ui.classList.add('hidden')
  }, '-=120')

  // Ship appears in front layer (SVG in HTML) for 3D skew/zip
  tl.add({
    duration: 0,
    complete: () => {
      anime.set('#shipSvg', { opacity: 1, translateX: 0, translateY: 0, rotate: 0, scale: 1 })
    }
  })
  // Fake 3D by skewing/rotating and depth scaling, then zip across
  tl.add({
    targets: '#shipSvg',
    translateX: ['-40vw', '0vw'],
    translateY: ['8vh', '0vh'],
    rotate: [-18, 0],
    scale: [0.6, 1],
    skewX: [-8, 0],
    skewY: [6, 0],
    duration: 700,
    easing: 'easeOutCubic'
  }, '-=150')

  // Engines ignite and ring acceleration
  tl.add({
    targets: '#engine-trails', opacity: [0, 1], duration: 400, easing: 'linear'
  }, '-=500')
  tl.add({
    targets: '#rings ellipse',
    strokeWidth: [0.3, 0.6],
    opacity: (el, i) => [parseFloat(el.getAttribute('opacity')||'0.2'), 0.2 + (i/24)*0.8],
    duration: 800,
    easing: 'easeOutSine'
  }, '-=700')

  // Increase star streaks and tunnel speed sensation
  tl.add({
    targets: { f: 0 },
    f: 1,
    duration: 1200,
    easing: 'easeInCubic',
    update: (anim) => {
      streakFactor = anim.animations[0].currentValue
    }
  }, '-=600')

  // Warp burst: compress ship into tunnel and vanish
  tl.add({
    targets: '#tunnel',
    scale: [1, 1.08],
    duration: 260,
    easing: 'easeOutExpo',
  })
  tl.add({
    targets: '#shipSvg',
    translateX: ['0vw', '42vw'],
    translateY: ['0vh', '-12vh'],
    rotate: [0, 12],
    scale: [1, 0.3],
    skewX: [0, 10],
    skewY: [0, -6],
    duration: 520,
    easing: 'easeInCubic',
    complete: () => {
      anime.set('#shipSvg', { opacity: 0 })
    }
  }, '-=140')

  // Flash / bloom hint via body bg and overlay
  tl.add({
    targets: 'body',
    backgroundColor: ['#030611', '#0a1d26'],
    duration: 200,
    direction: 'alternate',
    easing: 'easeOutQuad'
  }, '-=200')

  // Cockpit HUD phase during travel
  tl.add({
    duration: 200,
    complete: () => {
      cockpit.hidden = false
      anime.set('#hud', { opacity: 0 })
    }
  })
  tl.add({
    targets: '#hud',
    opacity: [0, 1],
    duration: 500,
    easing: 'easeOutSine'
  })
  tl.add({
    targets: ['#hud #arcs .arc'],
    strokeDasharray: ['0 400', '180 200'],
    strokeDashoffset: [0, -200],
    duration: 2400,
    easing: 'linear',
    loop: false
  }, '-=200')
  // Travel build-up then arrival
  tl.add({
    targets: { f: 1 },
    f: 0.2,
    duration: 1000,
    easing: 'easeOutCubic',
    update: (anim) => {
      streakFactor = anim.animations[0].currentValue
    }
  })
  tl.add({
    duration: 100,
    complete: () => {
      // Reveal the destination system
      systemVisible = true
      generateSystem()
    }
  })
  tl.add({
    targets: '#hud',
    opacity: [1, 0],
    duration: 400,
    easing: 'easeInSine',
    complete: () => {
      cockpit.hidden = true
    }
  }, '-=200')
  tl.add({
    duration: 350,
    complete: () => {
      showArrival()
    }
  })

  tl.finished.then(() => {
    loginTimeline.completed = true
  })

  tl.play()
  loginTimeline = tl
}

let loginTimeline = null

// Events
loginBtn.addEventListener('click', runLoginSequence)

document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && arrival.hidden) {
    runLoginSequence()
  }
})

if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    hideArrival()
    // Reset scene
    ui.classList.remove('hidden')
    anime.set('#ui', { opacity: 1, rotateX: 0, rotateY: 0, scale: 1, translateY: 0 })
    anime.set('#shipSvg', { opacity: 0, translateX: 0, translateY: 0, rotate: 0, scale: 1, skewX: 0, skewY: 0 })
    anime.set('#engine-trails', { opacity: 0 })
    anime.set('#hud', { opacity: 0 })
    cockpit.hidden = true
    systemVisible = false
    streakFactor = 0
    setDisabled(false)
    username.focus()
  })
}

// Accessibility focus
username.addEventListener('focus', () => ui.classList.add('focus'))
password.addEventListener('focus', () => ui.classList.add('focus'))
[username, password].forEach(el => el.addEventListener('blur', () => ui.classList.remove('focus')))

// Mouse parallax: move virtual center with easing
window.addEventListener('mousemove', (e) => {
  const w = window.innerWidth
  const h = window.innerHeight
  const nx = e.clientX / w
  const ny = e.clientY / h
  const strength = 0.16 // how far center can drift
  targetCenterX = 0.5 + (nx - 0.5) * strength
  targetCenterY = 0.5 + (ny - 0.5) * strength
})

// Idle auto drift of center when mouse inactive
setInterval(() => {
  autoDriftT += 0.02
  const strength = 0.06
  targetCenterX += Math.sin(autoDriftT * 0.9) * 0.0008
  targetCenterY += Math.cos(autoDriftT * 0.6) * 0.0008
  // Clamp
  targetCenterX = Math.max(0.5 - strength, Math.min(0.5 + strength, targetCenterX))
  targetCenterY = Math.max(0.5 - strength, Math.min(0.5 + strength, targetCenterY))
}, 50)
