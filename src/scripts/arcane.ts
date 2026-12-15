import { onPointerMove } from './pointer'

type Mote = { x: number; y: number; r: number; vy: number; vx: number; phase: number; blue: boolean }

export function initArcaneBackground() {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-arcane-canvas]')
  const ctx = canvas?.getContext('2d')
  if (!canvas || !ctx) return

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let gold = '#d4ae5c'
  let blue = '#6f9ad6'

  const readColors = () => {
    const styles = getComputedStyle(document.documentElement)
    gold = styles.getPropertyValue('--primary').trim() || gold
    blue = styles.getPropertyValue('--accent').trim() || blue
  }
  readColors()
  window.addEventListener('themechange', readColors)

  let width = 0
  let height = 0
  let motes: Mote[] = []
  const mouse = { x: -9999, y: -9999 }

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    width = window.innerWidth
    height = window.innerHeight
    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const count = Math.round(Math.min(90, (width * height) / 16000))
    motes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.4,
      vy: -(Math.random() * 0.35 + 0.08),
      vx: (Math.random() - 0.5) * 0.15,
      phase: Math.random() * Math.PI * 2,
      blue: Math.random() < 0.3,
    }))
  }

  const draw = (time: number) => {
    ctx.clearRect(0, 0, width, height)
    for (const m of motes) {
      const dx = m.x - mouse.x
      const dy = m.y - mouse.y
      const dist = Math.hypot(dx, dy)
      if (dist < 120 && dist > 0) {
        m.x += (dx / dist) * 0.9
        m.y += (dy / dist) * 0.9
      }
      m.x += m.vx + Math.sin(time / 2400 + m.phase) * 0.12
      m.y += m.vy
      if (m.y < -10) {
        m.y = height + 10
        m.x = Math.random() * width
      }
      ctx.globalAlpha = 0.45 + Math.sin(time / 700 + m.phase) * 0.35
      ctx.fillStyle = m.blue ? blue : gold
      ctx.shadowColor = m.blue ? blue : gold
      ctx.shadowBlur = 8
      ctx.beginPath()
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalAlpha = 1
    requestAnimationFrame(draw)
  }

  const onMove = (event: PointerEvent) => {
    mouse.x = event.clientX
    mouse.y = event.clientY
  }

  resize()
  window.addEventListener('resize', resize)
  onPointerMove(onMove)

  if (reduced) draw(0)
  else requestAnimationFrame(draw)
}
