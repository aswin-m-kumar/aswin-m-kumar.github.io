export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false

  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function scrollToSection(id) {
  if (typeof document === 'undefined') return false

  const target = document.getElementById(id)
  if (!target) return false

  target.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  })

  return true
}

export function scrollToTop() {
  if (typeof window === 'undefined') return

  window.scrollTo({
    top: 0,
    left: 0,
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  })
}
