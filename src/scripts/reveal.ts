export function initReveal() {
  const elements = Array.from(
    document.querySelectorAll<HTMLElement>('.reveal:not([data-reveal-bound])'),
  )
  if (!elements.length) return
  for (const el of elements) el.dataset.revealBound = 'true'

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.setAttribute('data-shown', 'true'))
    return
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.setAttribute('data-shown', 'true')
        observer.unobserve(entry.target)
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
  )

  elements.forEach((el) => observer.observe(el))
}
