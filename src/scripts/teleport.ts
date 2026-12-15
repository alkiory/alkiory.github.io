import { navigate } from 'astro:transitions/client'
import { MAP_POINTS, type Route } from '../lib/content'
import { stripLocale } from '../lib/i18n'

const MOVE_MS = 380
const TOTAL_MS = 500

function routeOf(pathname: string): Route | null {
  const path = stripLocale(pathname).replace(/\/$/, '') || '/'
  return path in MAP_POINTS ? (path as Route) : null
}

function hideOverlay() {
  const root = document.querySelector<HTMLElement>('[data-teleport]')
  if (!root) return
  root.dataset.active = 'false'
  root.classList.add('hidden')
}

let bound = false
let busy = false
let fallbackTimer = 0

export function initWorldTeleport() {
  if (bound) return
  bound = true

  // The router swaps the overlay on each page, so read the current one when
  // the click happens instead of keeping a reference to the old page.
  document.addEventListener('click', (event) => {
    if (busy || event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    // Keyboard and screen reader activation goes straight to the page.
    if (event.detail === 0) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const link = (event.target as Element | null)?.closest('a')
    if (!link || link.target === '_blank' || link.hasAttribute('download')) return
    if (link.dataset.logoLink !== undefined || link.dataset.langSwitch !== undefined) return

    const url = new URL(link.href, location.href)
    if (url.origin !== location.origin || url.pathname === location.pathname) return

    // A language switch keeps the same page, so it needs no map animation.
    if (stripLocale(url.pathname) === stripLocale(location.pathname)) return

    const from = routeOf(location.pathname)
    const to = routeOf(url.pathname)
    if (!from || !to) return

    const root = document.querySelector<HTMLElement>('[data-teleport]')
    const marker = root?.querySelector<HTMLElement>('[data-teleport-marker]')
    const line = root?.querySelector<SVGLineElement>('[data-teleport-line]')
    const label = root?.querySelector<HTMLElement>('[data-teleport-label]')
    if (!root || !marker || !line || !label) return

    const places: Record<string, string> = JSON.parse(root.dataset.places ?? '{}')
    const template = root.dataset.label ?? ''

    event.preventDefault()
    window.clearTimeout(fallbackTimer)
    busy = true

    const start = MAP_POINTS[from]
    const end = MAP_POINTS[to]
    label.textContent = `${template} ${places[to] ?? ''}`.trim()
    marker.style.transition = 'none'
    marker.style.left = `${start.x}%`
    marker.style.top = `${start.y}%`
    line.style.transition = 'none'
    line.style.strokeDashoffset = '100'
    line.setAttribute('x1', String(start.x))
    line.setAttribute('y1', String(start.y))
    line.setAttribute('x2', String(end.x))
    line.setAttribute('y2', String(end.y))

    root.classList.remove('hidden')
    void root.offsetWidth
    root.dataset.active = 'true'

    requestAnimationFrame(() => {
      marker.style.transition = `left ${MOVE_MS}ms cubic-bezier(0.4, 0, 0.2, 1), top ${MOVE_MS}ms cubic-bezier(0.4, 0, 0.2, 1)`
      marker.style.left = `${end.x}%`
      marker.style.top = `${end.y}%`
      line.style.transition = `stroke-dashoffset ${MOVE_MS}ms ease-out`
      line.style.strokeDashoffset = '0'
    })

    window.setTimeout(() => {
      navigate(url.href).catch(() => {
        hideOverlay()
        busy = false
      })
      // If the router cannot finish, do not leave the overlay blocking taps.
      fallbackTimer = window.setTimeout(() => {
        hideOverlay()
        busy = false
      }, 4000)
    }, TOTAL_MS)
  })

  document.addEventListener('astro:page-load', () => {
    window.clearTimeout(fallbackTimer)
    hideOverlay()
    busy = false
  })
}
