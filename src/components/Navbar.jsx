import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { navItems, profile } from '../data/portfolioData.js'
import { scrollToSection, scrollToTop } from '../utils/scroll.js'
import Monogram from './Monogram.jsx'

const primaryNav = navItems.filter((item) => item.showInNav)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const drawerRef = useRef(null)
  const menuButtonRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    mass: 0.2,
  })
  const progress = reduceMotion ? scrollYProgress : smoothProgress

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!drawerOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusFrame = window.requestAnimationFrame(() => {
      drawerRef.current?.querySelector('button, a[href]')?.focus()
    })

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setDrawerOpen(false)
        window.requestAnimationFrame(() => menuButtonRef.current?.focus())
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.cancelAnimationFrame(focusFrame)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [drawerOpen])

  function goToSection(id) {
    setDrawerOpen(false)

    if (id === 'home') {
      if (location.pathname === '/') {
        scrollToTop()
      } else {
        navigate('/')
      }
      return
    }

    if (location.pathname === '/') {
      scrollToSection(id)
    } else {
      navigate('/', { state: { scrollTo: id } })
    }
  }

  function toggleDrawer() {
    setDrawerOpen((open) => !open)
  }

  const solidHeader = scrolled || drawerOpen

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-lime"
        style={{ scaleX: progress }}
      />

      <header
        className={`fixed inset-x-0 top-0 z-[60] border-b transition-colors duration-300 ease-out-expo ${
          solidHeader
            ? 'border-line bg-canvas/90 backdrop-blur-md'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="section-shell flex h-[68px] items-center justify-between gap-5 lg:h-[72px]">
          <button
            type="button"
            onClick={() => goToSection('home')}
            className="group flex min-h-[44px] items-center gap-3 text-left"
            aria-label="Aswin M Kumar — back to top"
          >
            <Monogram className="h-9 w-9 transition-transform duration-300 ease-out-expo group-hover:rotate-3" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors group-hover:text-lime">
              {profile.name}
            </span>
          </button>

          <div className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-faint xl:flex">
            <span className="text-lime">✦</span>
            <span>ELECTRICAL ENGINEERING</span>
            <span className="text-line">×</span>
            <span>SOFTWARE</span>
            <span className="text-line">×</span>
            <span>AI</span>
          </div>

          <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
            {primaryNav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goToSection(item.id)}
                className="group flex min-h-[44px] items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
              >
                <span className="text-faint transition-colors group-hover:text-lime">
                  {item.index}
                </span>
                <span className="text-line">/</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={toggleDrawer}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors hover:border-lime hover:text-lime lg:hidden"
          >
            {drawerOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen ? (
          <motion.div
            id="mobile-navigation"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: 'easeOut' }}
            className="fixed inset-0 z-[50] overflow-y-auto bg-deep pb-10 pt-24 lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 technical-grid opacity-40"
            />

            <div className="section-shell relative">
              <p className="technical-label-lime">INDEX // NAVIGATION</p>

              <nav aria-label="Mobile navigation" className="mt-5 border-t border-line">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goToSection(item.id)}
                    className="group flex w-full items-center justify-between border-b border-line py-4 text-left"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[10px] tracking-[0.14em] text-faint transition-colors group-hover:text-lime">
                        {item.index}
                      </span>
                      <span className="font-sans text-3xl font-medium tracking-[-0.02em] text-ink transition-colors group-hover:text-lime">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.5}
                      className="text-faint transition-all duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                    />
                  </button>
                ))}
              </nav>

              <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                <span>{profile.statusStrip}</span>
                <span className="text-lime">{profile.tagline}</span>
                <span>STATUS // OPEN TO EXPERIMENTS</span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
