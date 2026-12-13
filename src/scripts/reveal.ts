export function initReveal() {
  const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
  if (!elements.length) return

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
