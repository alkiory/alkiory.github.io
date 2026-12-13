import { onPointerMove } from './pointer'

type Spark = { x: number; y: number; vx: number; vy: number; life: number; size: number }

export function initMagicCursor() {
  const root = document.querySelector<HTMLElement>('[data-cursor-root]')
  const dot = document.querySelector<HTMLElement>('[data-cursor-dot]')
  const ring = document.querySelector<HTMLElement>('[data-cursor-ring]')
  const canvas = document.querySelector<HTMLCanvasElement>('[data-cursor-canvas]')
  const ctx = canvas?.getContext('2d')
  if (!root || !dot || !ring || !canvas || !ctx) return

  const finePointer = window.matchMedia('(pointer: fine)').matches
  if (!finePointer) return

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const html = document.documentElement
  html.classList.add('magic-cursor')

  const MAX_SPARKS = 140
  const sparks: Spark[] = []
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
    if (!reduced && Math.hypot(dx, dy) > 2 && sparks.length < MAX_SPARKS) {
      sparks.push({
        x: pos.x,
        y: pos.y,
        vx: (Math.random() - 0.5) * 0.8 - dx * 0.04,
        vy: (Math.random() - 0.5) * 0.8 - dy * 0.04 + 0.2,
        life: 1,
        size: 1,
      })
    }
    const target = event.target as Element | null
    const interactive = target?.closest('a, button, [role="button"], input, textarea, select, label')
    ring.dataset.active = interactive ? 'true' : 'false'
  }

  const onLeave = () => {
    visible = false
    dot.style.opacity = '0'
    ring.style.opacity = '0'
  }
  const onDown = () => {
    ring.dataset.pressed = 'true'
    if (reduced) return
    // Explosion of mana when the pointer presses, capped so fast clicks cannot pile up.
    const room = Math.max(0, MAX_SPARKS - sparks.length)
    for (let i = 0; i < Math.min(28, room); i++) {
      const angle = Math.random() * Math.PI * 2
      const speed = 1.4 + Math.random() * 3.6
      sparks.push({
        x: pos.x,
        y: pos.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.4,
        life: 1,
        size: 1.8 + Math.random() * 1.6,
      })
    }
  }
  const onUp = () => (ring.dataset.pressed = 'false')

  const loop = () => {
    ringPos.x += (pos.x - ringPos.x) * 0.18
    ringPos.y += (pos.y - ringPos.y) * 0.18
    dot.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
    ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    const color = getComputedStyle(html).getPropertyValue('--cursor-spark').trim() || '#d4ae5c'
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i]
      s.x += s.vx
      s.y += s.vy
      s.life -= 0.03
      if (s.life <= 0) {
        sparks.splice(i, 1)
        continue
      }
      ctx.globalAlpha = s.life
      ctx.fillStyle = color
      ctx.shadowColor = color
      ctx.shadowBlur = 6
      ctx.beginPath()
              ctx.arc(s.x, s.y, (1.4 * s.life + 0.3) * s.size, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalAlpha = 1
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
