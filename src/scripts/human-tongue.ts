type Item = {
  root: HTMLElement
  chars: HTMLElement[]
  hidden: boolean
  hover: boolean
  visible: boolean
  progress: number
}

const TICK_MS = 32
const SCRAMBLE_WINDOW = 4

export function initHumanTongue() {
  const roots = Array.from(document.querySelectorAll<HTMLElement>('[data-human-text]'))
  if (!roots.length) return

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const items: Item[] = []
  let human = false
  let timer = 0

  const targetOf = (item: Item) => {
    if (item.hidden) return item.hover ? item.chars.length : 0
    if (human) return 0
    return item.visible ? item.chars.length : 0
  }

  const apply = (item: Item) => {
    const target = targetOf(item)
    item.chars.forEach((char, i) => {
      const decoded = i < item.progress
      char.dataset.decoded = decoded ? 'true' : 'false'
      const scrambling = !decoded && i < item.progress + SCRAMBLE_WINDOW && item.progress !== target
      char.dataset.scramble = scrambling ? 'true' : 'false'
    })
  }

  const step = () => {
    let active = false
    for (const item of items) {
      const target = targetOf(item)
      if (item.progress === target) continue
      if (motion.matches) {
        item.progress = target
        apply(item)
        continue
      }
      active = true
      const size = Math.max(1, Math.ceil(item.chars.length / 45))
      item.progress =
        item.progress < target
          ? Math.min(target, item.progress + size)
          : Math.max(target, item.progress - size)
      apply(item)
    }
    if (!active) {
      window.clearInterval(timer)
      timer = 0
    }
  }

  const kick = () => {
    if (!timer) timer = window.setInterval(step, TICK_MS)
  }

  for (const root of roots) {
    const item: Item = {
      root,
      chars: Array.from(root.querySelectorAll<HTMLElement>('.ht-char')),
      hidden: root.dataset.hiddenLine === 'true',
      hover: false,
      visible: false,
      progress: 0,
    }
    items.push(item)
    apply(item)

    const delay = Number(root.dataset.delay ?? 0)
    const dormant = root.closest('[data-hero-layer].invisible') !== null
    if (!dormant && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return
          window.setTimeout(() => {
            item.visible = true
            kick()
          }, delay)
          observer.disconnect()
        },
        { threshold: 0.2 },
      )
      observer.observe(root)
    }

    root.addEventListener('mouseenter', () => {
      if (item.hidden) {
        item.hover = true
        kick()
        return
      }
      if (root.dataset.scrambleHover && !human && !motion.matches) {
        item.progress = 0
        apply(item)
        kick()
      }
    })

    root.addEventListener('mouseleave', () => {
      if (!item.hidden) return
      item.hover = false
      kick()
    })
  }

  // The hero name and "Alkiory" trade places in a loop with the same decode animation.
  const heroLayers = Array.from(document.querySelectorAll<HTMLElement>('[data-hero-layer]'))
  if (heroLayers.length === 2) {
    const heroItems = heroLayers.map((layer) => items.filter((item) => layer.contains(item.root)))
    let heroIndex = 0
    let heroBusy = false

    const settle = (list: Item[]) =>
      new Promise<void>((resolve) => {
        const check = () => {
          if (list.every((item) => item.progress === targetOf(item))) resolve()
          else window.setTimeout(check, TICK_MS)
        }
        check()
      })

    const swapHero = async () => {
      if (heroBusy) return
      heroBusy = true
      const out = heroItems[heroIndex]
      const next = 1 - heroIndex
      const incoming = heroItems[next]
      for (const item of out) item.visible = false
      kick()
      await settle(out)
      heroLayers[heroIndex].classList.add('invisible')
      heroLayers[next].classList.remove('invisible')
      for (const item of incoming) {
        item.progress = 0
        item.visible = true
        apply(item)
      }
      kick()
      await settle(incoming)
      heroIndex = next
      heroBusy = false
    }

    if (!motion.matches) window.setInterval(swapHero, 10_000)
  }

  const toggle = () => {
    human = !human
    const root = document.documentElement
    root.dataset.tongue = human ? 'human' : 'common'
    document.querySelectorAll<HTMLElement>('[data-tongue-toggle]').forEach((button) => {
      button.setAttribute('aria-pressed', String(human))
      const label = button.querySelector<HTMLElement>('[data-tongue-label]')
      if (label) label.textContent = (human ? label.dataset.on : label.dataset.off) ?? label.textContent
    })
    items.forEach(apply)
    kick()
  }

  document.addEventListener('click', (event) => {
    const button = (event.target as Element | null)?.closest('[data-tongue-toggle]')
    if (!button) return
    toggle()
  })
}
