export const statusStyles = {
  live: 'border-lime/60 bg-lime/10 text-lime',
  research: 'border-accent-slate/60 bg-accent-slate/10 text-accent-slate',
  progress: 'border-line bg-canvas text-muted',
  award: 'border-lime bg-lime text-deep',
}

export const implementationStyles = {
  complete: {
    badge: 'border-lime/40 bg-lime/10 text-lime',
    dot: 'border-lime bg-lime',
  },
  active: {
    badge: 'border-accent-slate/60 bg-accent-slate/10 text-accent-slate',
    dot: 'border-accent-slate bg-accent-slate animate-pulse-dot',
  },
  next: {
    badge: 'border-line bg-canvas text-faint',
    dot: 'border-line bg-deep',
  },
}

export const sectionIds = [
  'case-overview',
  'case-problem',
  'case-objectives',
  'case-approach',
  'case-architecture',
  'case-implementation',
  'case-visuals',
  'case-challenges',
  'case-results',
  'case-attribution',
]

export const easeOutExpo = [0.22, 1, 0.36, 1]

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOutExpo } },
}

export const lineRevealVariants = {
  hidden: { y: '110%' },
  visible: (index) => ({
    y: '0%',
    transition: { duration: 0.85, delay: 0.1 + index * 0.09, ease: easeOutExpo },
  }),
}

export function stripTodo(text = '') {
  return text.replace(/\s*\/\/\s*TODO.*$/i, '').trim()
}