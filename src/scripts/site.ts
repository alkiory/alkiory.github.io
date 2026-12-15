import { initArcaneBackground } from './arcane'
import { initAudio } from './audio'
import { initChrome } from './chrome'
import { initMagicCursor, syncMagicCursor } from './cursor'
import { initHumanTongue } from './human-tongue'
import { initReveal } from './reveal'
import { initWorldTeleport } from './teleport'

// The arcane field and the custom cursor own a canvas and a frame loop, so
// they start once. Their DOM is persisted by the router, so the loop survives
// navigation instead of leaving a detached canvas drawing forever.
initArcaneBackground()
initMagicCursor()

function initScrollRegions() {
  const label =
    document.documentElement.lang === 'es' ? 'Contenido desplazable' : 'Scrollable content'
  for (const region of document.querySelectorAll<HTMLElement>('.md pre, .md table')) {
    if (region.scrollWidth > region.clientWidth) {
      region.tabIndex = 0
      region.setAttribute('aria-label', label)
      region.dataset.scrollRegion = 'true'
    } else if (region.dataset.scrollRegion === 'true') {
      region.removeAttribute('tabindex')
      region.removeAttribute('aria-label')
      delete region.dataset.scrollRegion
    }
  }
}

let scrollRegionTimer = 0
const scheduleScrollRegions = () => {
  window.clearTimeout(scrollRegionTimer)
  scrollRegionTimer = window.setTimeout(initScrollRegions, 150)
}
window.addEventListener('resize', scheduleScrollRegions, { passive: true })

// The router swaps <html>, which drops classes applied by script.
document.addEventListener('astro:after-swap', syncMagicCursor)

// Runs on the first load and after every client-side navigation.
document.addEventListener('astro:page-load', () => {
  syncMagicCursor()
  initReveal()
  initHumanTongue()
  initChrome()
  initAudio()
  initWorldTeleport()
  initScrollRegions()
})
