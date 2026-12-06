import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Download } from 'lucide-react'
import { profile } from '../data/portfolioData.js'
import { scrollToSection } from '../utils/scroll.js'
import SystemsVisualizer from './SystemsVisualizer.jsx'

const ease = [0.22, 1, 0.36, 1]

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
}

const lineReveal = {
  hidden: { y: '110%' },
  visible: (index) => ({
    y: '0%',
    transition: { duration: 0.85, delay: 0.1 + index * 0.09, ease },
  }),
}

const lineStyles = {
  solid: 'text-ink',
  outline: 'text-outline text-ink',
  lime: 'text-lime',
}

export default function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden border-b border-line bg-deep"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 technical-grid opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[25%] hidden w-px bg-line/50 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[50%] hidden w-px bg-line/50 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[75%] hidden w-px bg-line/50 lg:block"
      />

      <div className="section-shell relative z-10 flex flex-1 flex-col justify-center pb-8 pt-24 sm:pt-28 lg:pb-10 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <motion.div
              initial={reduceMotion ? false : 'hidden'}
              animate="visible"
              variants={fadeUp}
              className="inline-flex items-center gap-3 border border-line bg-canvas/60 px-3 py-2"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-dot bg-lime" />
                <span className="relative inline-flex h-2 w-2 bg-lime" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {profile.hero.badge}
              </span>
            </motion.div>

            <motion.h1
              id="hero-title"
              initial={reduceMotion ? false : 'hidden'}
              animate="visible"
              className="mt-6 text-[clamp(1.85rem,7.2vw,3.5rem)] font-semibold text-ink lg:text-hero"
            >
              {profile.hero.headline.map((line, index) => (
                <span
                  key={line.text}
                  className="block overflow-hidden pb-[0.04em]"
                >
                  <motion.span
                    custom={index}
                    variants={lineReveal}
                    initial={reduceMotion ? false : 'hidden'}
                    animate="visible"
                    className={`block whitespace-nowrap ${lineStyles[line.variant]}`}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : 'hidden'}
              animate="visible"
              variants={fadeUp}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.6, delay: 0.42, ease }
              }
              className="mt-6 max-w-xl text-fluid text-muted"
            >
              {profile.hero.intro}
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : 'hidden'}
              animate="visible"
              variants={fadeUp}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.6, delay: 0.52, ease }
              }
              className="mt-8 flex flex-wrap gap-3"
            >
              <button
                type="button"
                onClick={() => scrollToSection('work')}
                className="btn-brutal-primary group"
              >
                {profile.hero.primaryCta}
                <ArrowUpRight
                  size={15}
                  strokeWidth={2}
                  className="transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </button>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brutal-secondary group"
              >
                {profile.hero.secondaryCta}
                <Download
                  size={15}
                  strokeWidth={2}
                  className="transition-transform duration-300 ease-out-expo group-hover:translate-y-0.5"
                />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.8, delay: 0.25, ease }
            }
            className="lg:col-span-5"
          >
            <SystemsVisualizer />
          </motion.div>
        </div>
      </div>

      <div className="section-shell relative z-10 border-t border-line">
        <dl className="grid grid-cols-1 sm:grid-cols-3">
          {profile.hero.metadata.map((item, index) => (
            <div
              key={item.label}
              className={`border-line py-4 sm:px-6 ${
                index > 0 ? 'border-t sm:border-l sm:border-t-0' : 'sm:pl-0'
              } ${index === profile.hero.metadata.length - 1 ? 'sm:pr-0' : ''}`}
            >
              <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint">
                {item.label} //
              </dt>
              <dd className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
