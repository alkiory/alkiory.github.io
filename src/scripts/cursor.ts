import { onPointerMove } from './pointer'

type Shape = 'dot' | 'streak' | 'diamond'

type Spark = {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  decay: number
  size: number
  shape: Shape
  color: string
}

type Ring = {
  x: number
  y: number
  life: number
  decay: number
  radius: number
  grow: number
  width: number
  color: string
}

const BURSTS = ['nova', 'bloom', 'rune', 'shards', 'spiral'] as const
type Burst = (typeof BURSTS)[number]

let active = false

export function initMagicCursor() {
  const root = document.querySelector<HTMLElement>('[data-cursor-root]')
  const dot = document.querySelector<HTMLElement>('[data-cursor-dot]')
  const ring = document.querySelector<HTMLElement>('[data-cursor-ring]')
  const canvas = document.querySelector<HTMLCanvasElement>('[data-cursor-canvas]')
  const ctx = canvas?.getContext('2d')
  if (!root || !dot || !ring || !canvas || !ctx) return

  const finePointer = window.matchMedia('(pointer: fine)').matches
  if (!finePointer) return

  // Keep the system pointer when the person asks for less motion.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const html = document.documentElement
  html.classList.add('magic-cursor')
  active = true

  const MAX_SPARKS = 160
  const MAX_RINGS = 6
  const sparks: Spark[] = []
  const rings: Ring[] = []
  const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
  const ringPos = { ...pos }
  let visible = false

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = window.innerWidth * dpr
    canvas.height = window.innerHeight * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    if (!visible) {
      visible = true
      dot.style.opacity = '1'
      ring.style.opacity = '1'
      ringPos.x = event.clientX
      ringPos.y = event.clientY
    }
    const dx = event.clientX - pos.x
    const dy = event.clientY - pos.y
    pos.x = event.clientX
    pos.y = event.clientY
    if (Math.hypot(dx, dy) > 2 && sparks.length < MAX_SPARKS) {
      sparks.push({
        x: pos.x,
        y: pos.y,
        vx: (Math.random() - 0.5) * 0.8 - dx * 0.04,
        vy: (Math.random() - 0.5) * 0.8 - dy * 0.04 + 0.2,
        life: 1,
        decay: 0.03,
        size: 1,
        shape: 'dot',
        color: colorOf('--cursor-spark', '#d4ae5c'),
      })
    }
    const target = event.target as Element | null
    const interactive = target?.closest('a, button, [role="button"], input, textarea, select, label')
    ring.dataset.active = interactive ? 'true' : 'false'
  }

  const colorOf = (name: string, fallback: string) =>
    getComputedStyle(html).getPropertyValue(name).trim() || fallback

  const addSpark = (spark: Omit<Spark, 'life'>) => {
    if (sparks.length >= MAX_SPARKS) return
    sparks.push({ ...spark, life: 1 })
  }

  const addRing = (ringShape: Omit<Ring, 'life'>) => {
    if (rings.length >= MAX_RINGS) return
    rings.push({ ...ringShape, life: 1 })
  }

  let lastBurst: Burst | null = null
  const nextBurst = (): Burst => {
    const others = BURSTS.filter((name) => name !== lastBurst)
    const pick = others[Math.floor(Math.random() * others.length)] ?? 'nova'
    lastBurst = pick
    return pick
  }

  // Each press picks a different pattern, so the effect never feels fixed.
  const spawnBurst = () => {
    const x = pos.x
    const y = pos.y
    const gold = colorOf('--cursor-spark', '#d4ae5c')
    const mana = colorOf('--accent', '#6f9ad6')
    const variant = nextBurst()

    if (variant === 'nova') {
      for (let i = 0; i < 26; i++) {
        const angle = (i / 26) * Math.PI * 2 + Math.random() * 0.2
        const speed = 1.4 + Math.random() * 3.4
        addSpark({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.3,
          decay: 0.026 + Math.random() * 0.02,
          size: 1.3 + Math.random() * 1.4,
          shape: Math.random() > 0.55 ? 'streak' : 'dot',
          color: gold,
        })
      }
      return
    }

    if (variant === 'bloom') {
      addRing({ x, y, decay: 0.02, radius: 6, grow: 3.2, width: 1.4, color: mana })
      for (let i = 0; i < 14; i++) {
        const angle = (i / 14) * Math.PI * 2
        const speed = 0.9 + Math.random() * 1.4
        addSpark({
          x: x + Math.cos(angle) * 8,
          y: y + Math.sin(angle) * 8,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.25,
          decay: 0.018 + Math.random() * 0.012,
          size: 2.6 + Math.random() * 1.6,
          shape: 'diamond',
          color: i % 3 === 0 ? mana : gold,
        })
      }
      return
    }

    if (variant === 'rune') {
      addRing({ x, y, decay: 0.016, radius: 10, grow: 4.4, width: 1.8, color: gold })
      addRing({ x, y, decay: 0.014, radius: 4, grow: 2.6, width: 0.9, color: mana })
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2
        addSpark({
          x: x + Math.cos(angle) * 16,
          y: y + Math.sin(angle) * 16,
          vx: Math.cos(angle + Math.PI / 2) * 1.8,
          vy: Math.sin(angle + Math.PI / 2) * 1.8,
          decay: 0.02,
          size: 1.4,
          shape: 'dot',
          color: gold,
        })
      }
      return
    }

    if (variant === 'shards') {
      for (let i = 0; i < 22; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = 2.8 + Math.random() * 3.6
        addSpark({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          decay: 0.04 + Math.random() * 0.02,
          size: 1 + Math.random() * 0.8,
          shape: 'streak',
          color: Math.random() > 0.7 ? mana : gold,
        })
      }
      return
    }

    addRing({ x, y, decay: 0.03, radius: 4, grow: 1.6, width: 0.8, color: mana })
    for (let i = 0; i < 28; i++) {
      const angle = (i / 28) * Math.PI * 4
      const speed = 1.6 + (i / 28) * 1.8
      addSpark({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        decay: 0.018 + Math.random() * 0.01,
        size: 1.5 + Math.random() * 1.2,
        shape: i % 4 === 0 ? 'diamond' : 'dot',
        color: i % 5 === 0 ? mana : gold,
      })
    }
  }

  const onLeave = () => {
    visible = false
    dot.style.opacity = '0'
    ring.style.opacity = '0'
  }
  const onDown = () => {
    ring.dataset.pressed = 'true'
    spawnBurst()
  }
  const onUp = () => (ring.dataset.pressed = 'false')

  const loop = () => {
    ringPos.x += (pos.x - ringPos.x) * 0.18
    ringPos.y += (pos.y - ringPos.y) * 0.18
    dot.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
    ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i]
      if (!r) continue
      r.radius += r.grow
      r.life -= r.decay
      if (r.life <= 0) {
        rings.splice(i, 1)
        continue
      }
      ctx.globalAlpha = Math.max(0, r.life) * 0.8
      ctx.strokeStyle = r.color
      ctx.shadowColor = r.color
      ctx.shadowBlur = 8
      ctx.lineWidth = Math.max(0.4, r.width * r.life)
      ctx.beginPath()
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2)
      ctx.stroke()
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i]
      if (!s) continue
      s.vx *= 0.988
      s.vy = s.vy * 0.988 + 0.012
      const prevX = s.x
      const prevY = s.y
      s.x += s.vx
      s.y += s.vy
      s.life -= s.decay
      if (s.life <= 0) {
        sparks.splice(i, 1)
        continue
      }
      ctx.globalAlpha = Math.min(1, s.life)
      ctx.fillStyle = s.color
      ctx.strokeStyle = s.color
      ctx.shadowColor = s.color
      ctx.shadowBlur = 6
      if (s.shape === 'streak') {
        ctx.lineWidth = Math.max(0.6, s.size * s.life)
        ctx.beginPath()
        ctx.moveTo(prevX - s.vx * 2.6, prevY - s.vy * 2.6)
        ctx.lineTo(s.x, s.y)
        ctx.stroke()
      } else if (s.shape === 'diamond') {
        ctx.save()
        ctx.translate(s.x, s.y)
        ctx.rotate(Math.PI / 4 + (1 - s.life) * 1.6)
        const size = s.size * (0.5 + s.life)
        ctx.fillRect(-size / 2, -size / 2, size, size)
        ctx.restore()
      } else {
        ctx.beginPath()
        ctx.arc(s.x, s.y, (1.4 * s.life + 0.3) * s.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.globalAlpha = 1
    ctx.shadowBlur = 0
    requestAnimationFrame(loop)
  }

  resize()
  window.addEventListener('resize', resize)
  onPointerMove(onMove)
  document.addEventListener('pointerleave', onLeave)
  window.addEventListener('pointerdown', onDown)
  window.addEventListener('pointerup', onUp)
  requestAnimationFrame(loop)
}

// The router swaps the <html> attributes, so put the class back before paint.
export function syncMagicCursor() {
  if (active) document.documentElement.classList.add('magic-cursor')
}
