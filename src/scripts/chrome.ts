import { navigate } from 'astro:transitions/client'
import { onPointerMove } from './pointer'

const SECRETS: Record<string, { message: string; className: string }> = {
  roxy: { message: 'A certain blue-haired tutor nods in approval.', className: 'secret-roxy' },
  eris: { message: 'Sword-King style debugging: hit it until it works.', className: 'secret-eris' },
  sylphy: { message: 'Fitz says hi. The silent kind.', className: 'secret-sylphy' },
}

let toastTimer = 0
let logoMessageTimer = 0
let switchingTheme = false
let globalChromeBound = false

function showToast(text: string, ms = 5000) {
  const message = document.querySelector<HTMLElement>('[data-egg-message]')
  if (!message || !text) return
  message.classList.remove('hidden')
  // Set the text after the live region is visible, so screen readers announce it.
  requestAnimationFrame(() => {
    message.textContent = text
  })
  window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => {
    message.classList.add('hidden')
    message.textContent = ''
  }, ms)
}

export function initChrome() {
  initTheme()
  initHeader()
  initLogoEgg()
  initAlkioryGust()

  // Document and window listeners survive navigation; bind them only once.
  if (globalChromeBound) return
  globalChromeBound = true

  initEasterEggs()
  initLanguageCookie()

  onPointerMove((event) => {
    const card = (event.target as Element | null)?.closest<HTMLElement>('.rune-card')
    if (!card) return
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    card.style.setProperty('--my', `${event.clientY - rect.top}px`)
  })

  const syncHeaderScroll = () => {
    const header = document.querySelector<HTMLElement>('[data-site-header]')
    if (header) header.dataset.scrolled = String(window.scrollY > 24)
  }
  syncHeaderScroll()
  window.addEventListener('scroll', syncHeaderScroll, { passive: true })

  console.log(
    '%c✦ Alkiory %c\nThis time, I will write code without regrets.',
    'color:#d4ae5c;font:600 16px serif;letter-spacing:.2em',
    'color:#9fb6da;font:14px serif',
  )
}

function initTheme() {
  const root = document.documentElement
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]'))
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (buttons.length === 0) return

  const apply = () => {
    const light = root.dataset.theme === 'light'
    root.style.colorScheme = light ? 'light' : 'dark'
    if (meta) meta.content = light ? '#f3ecdd' : '#0a0e1a'
    window.dispatchEvent(new Event('themechange'))
    for (const button of buttons) {
      const label = light ? button.dataset.night : button.dataset.day
      button.setAttribute('aria-pressed', String(light))
      if (!label) continue
      button.setAttribute('aria-label', label)
      const text = button.querySelector('[data-theme-label]')
      if (text) text.textContent = label
    }
  }

  const switchTheme = () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'
    try {
      localStorage.setItem('theme', root.dataset.theme)
    } catch {
      // Storage can be blocked; the choice still applies to this page.
    }
    apply()
  }

  type TransitionDocument = Document & {
    startViewTransition?: (callback: () => void) => { finished: Promise<void> }
  }
  const doc = document as TransitionDocument
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

  for (const button of buttons) {
    button.addEventListener('click', () => {
      if (switchingTheme) return
      if (!doc.startViewTransition || reduced.matches) {
        switchTheme()
        return
      }
      switchingTheme = true
      root.classList.add('theme-transitioning')
      try {
        const transition = doc.startViewTransition(switchTheme)
        transition.finished.finally(() => {
          switchingTheme = false
          root.classList.remove('theme-transitioning')
        })
      } catch {
        switchingTheme = false
        root.classList.remove('theme-transitioning')
        switchTheme()
      }
    })
  }
  apply()
}

function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-site-header]')
  const menuButton = document.querySelector<HTMLButtonElement>('[data-menu-toggle]')
  const mobileNav = document.querySelector<HTMLElement>('[data-mobile-nav]')
  if (!header) return

  header.dataset.scrolled = String(window.scrollY > 24)

  if (!menuButton || !mobileNav) return
  menuButton.addEventListener('click', () => {
    const open = !mobileNav.classList.toggle('hidden')
    menuButton.setAttribute('aria-expanded', String(open))
    menuButton.setAttribute('aria-label', (open ? menuButton.dataset.closeLabel : menuButton.dataset.openLabel) ?? '')
    menuButton.querySelector('[data-menu-open]')?.classList.toggle('hidden', open)
    menuButton.querySelector('[data-menu-close]')?.classList.toggle('hidden', !open)
    header.dataset.open = String(open)
  })
}

function initLanguageCookie() {
  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest<HTMLElement>('[data-lang-switch]')
    if (!link) return
    document.cookie = `lang=${link.dataset.langSwitch};path=/;max-age=31536000;samesite=lax`
  })
}

function initAlkioryGust() {
  const gust = document.querySelector<HTMLElement>('[data-alkiory-gust]')
  const trigger = gust?.querySelector<HTMLElement>('[data-alkiory-open]')
  if (!gust || !trigger) return
  const WIND_MS = 900
  const PHOTO_MS = 3000
  let timer = 0

  trigger.addEventListener('click', (event) => {
    event.preventDefault()
    if (gust.dataset.face === 'photo') return
    gust.dataset.cycle = 'true'
    gust.dataset.face = 'photo'
    window.clearTimeout(timer)
    // Keep the photo in view for three seconds, then let the breeze bring the sigil back.
    timer = window.setTimeout(() => {
      gust.dataset.face = 'sigil'
    }, PHOTO_MS + WIND_MS)
  })
}

function initLogoEgg() {
  const logo = document.querySelector<HTMLElement>('[data-logo-link]')
  if (!logo) return
  const quotes: string[] = JSON.parse(logo.dataset.logoQuotes ?? '[]')
  const message = document.querySelector<HTMLElement>('[data-logo-message]')

  logo.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    // Read the current page: the router swaps the body on each navigation.
    const onHome = document.body.dataset.home === 'true'
    const sigil = logo.querySelector<HTMLElement>('[data-logo-sigil]')
    sigil?.classList.add('is-summoning')
    window.setTimeout(() => sigil?.classList.remove('is-summoning'), 900)

    const quote = quotes[Math.floor(Math.random() * quotes.length)]
    if (quote && onHome && message) {
      message.textContent = quote
      message.classList.remove('opacity-0')
      window.clearTimeout(logoMessageTimer)
      logoMessageTimer = window.setTimeout(() => {
        message.classList.add('opacity-0')
        window.setTimeout(() => {
          message.textContent = ''
        }, 300)
      }, 3600)
    } else if (quote) {
      showToast(quote, 3200)
    }

    const href = logo.getAttribute('href') ?? ''
    if (!href) return
    event.preventDefault()
    // On the home page the logo stays put, so the message can be read.
    if (new URL(href, location.href).pathname === location.pathname) return
    // Keyboard activation does not wait for the sigil animation.
    window.setTimeout(
      () => {
        navigate(href).catch(() => {
          location.assign(href)
        })
      },
      event.detail === 0 ? 0 : 750,
    )
  })
}

function initEasterEggs() {
  let buffer = ''

  const onKey = (event: KeyboardEvent) => {
    const target = event.target as HTMLElement | null
    if (target?.closest('input, textarea, [contenteditable="true"]')) return
    if (event.key.length !== 1) return
    buffer = (buffer + event.key.toLowerCase()).slice(-8)
    const found = Object.keys(SECRETS).find((key) => buffer.endsWith(key))
    if (!found) return
    buffer = ''
    const secret = SECRETS[found]
    const root = document.documentElement
    Object.values(SECRETS).forEach((entry) => root.classList.remove(entry.className))
    root.classList.add(secret.className)
    showToast(secret.message)
    window.setTimeout(() => root.classList.remove(secret.className), 5000)
  }

  window.addEventListener('keydown', onKey)
}
