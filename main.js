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
const ringsGroup = $('#rings')
const ship = $('#ship')
const engineTrails = $('#engine-trails')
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
}
window.addEventListener('resize', resizeCanvas)
resizeCanvas()

// Starfield
const stars = []
const NUM_STARS = 220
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
  const cx = w / 2
  const cy = h / 2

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

    const streakLen = streakFactor * (20 + len * 0.12)

    // Color shift with factor
    const c1 = [0, 229, 255]
    const c2 = [255, 0, 170]
    const t = (s.z - 0.2) / 0.8
    const r = Math.round(c1[0] * (1 - t) + c2[0] * t)
    const g = Math.round(c1[1] * (1 - t) + c2[1] * t)
    const b = Math.round(c1[2] * (1 - t) + c2[2] * t)

    ctx.strokeStyle = `rgba(${r},${g},${b},${0.6 + 0.4 * s.z})`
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

// Idle ring animation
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
}
ambientRings()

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

  // Ship appears and ascends
  tl.add({
    targets: '#ship',
    opacity: [0, 1],
    scale: [0.001, 0.9],
    translateY: [25, 6],
    rotate: [-18, 0],
    duration: 900,
    easing: 'easeOutExpo',
  }, '-=200')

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

  // Warp burst
  tl.add({
    targets: '#tunnel',
    scale: [1, 1.14],
    duration: 300,
    easing: 'easeOutExpo',
  })
  tl.add({
    targets: '#ship',
    translateY: [6, -36],
    scale: [0.9, 0.2],
    duration: 500,
    easing: 'easeInCubic',
  }, '-=140')

  // Flash / bloom hint via body bg and overlay
  tl.add({
    targets: 'body',
    backgroundColor: ['#030611', '#0a1d26'],
    duration: 200,
    direction: 'alternate',
    easing: 'easeOutQuad'
  }, '-=200')

  tl.add({
    duration: 400,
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
    anime.set('#ship', { opacity: 0, scale: 0.001, translateY: 25 })
    anime.set('#engine-trails', { opacity: 0 })
    streakFactor = 0
    setDisabled(false)
    username.focus()
  })
}

// Accessibility focus
username.addEventListener('focus', () => ui.classList.add('focus'))
password.addEventListener('focus', () => ui.classList.add('focus'))
[username, password].forEach(el => el.addEventListener('blur', () => ui.classList.remove('focus')))
