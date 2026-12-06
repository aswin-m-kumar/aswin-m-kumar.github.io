import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { footer, navItems, profile } from '../data/portfolioData.js'
import { scrollToSection, scrollToTop } from '../utils/scroll.js'
import Monogram from './Monogram.jsx'

const footerNav = navItems.filter((item) => item.showInNav)
const copyright = footer.copyright.split('//')[0].trim()

export default function Footer() {
  const location = useLocation()
  const navigate = useNavigate()

  function goToSection(id) {
    if (location.pathname === '/') {
      scrollToSection(id)
    } else {
      navigate('/', { state: { scrollTo: id } })
    }
  }

  function goToHome() {
    if (location.pathname === '/') {
      scrollToTop()
    } else {
      navigate('/')
    }
  }

  return (
    <footer className="bg-deep">
      <div className="section-shell py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={goToHome}
              className="group flex min-h-[44px] items-center gap-3 text-left"
              aria-label="Aswin M Kumar — back to top"
            >
              <Monogram className="h-10 w-10 transition-transform duration-300 ease-out-expo group-hover:rotate-3" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors group-hover:text-lime">
                {footer.name}
              </span>
            </button>

            <p className="mt-6 max-w-md text-2xl font-medium leading-tight tracking-[-0.02em] text-ink sm:text-3xl">
              {footer.tagline}
            </p>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
              <span>{profile.role}</span>
              <span className="text-lime">{profile.location}</span>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-3">
            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
              Index // Site
            </p>

            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 lg:grid-cols-1">
              {footerNav.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => goToSection(item.id)}
                    className="group flex min-h-[44px] w-full items-center gap-2 text-left font-mono text-[9px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-lime"
                  >
                    <span className="text-faint transition-colors group-hover:text-lime">
                      {item.index}
                    </span>
                    <span className="text-line" aria-hidden="true">
                      /
                    </span>
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
              Arcade // Side Quests
            </p>

            <ul className="mt-4 space-y-2">
              {footer.arcade.map((game) => (
                <li key={game.href}>
                  <a
                    href={game.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${game.label} (opens in a new tab)`}
                    className="group flex min-h-[44px] items-center justify-between gap-3 border border-line px-3 font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted transition-colors duration-300 ease-out-expo hover:border-lime hover:text-lime"
                  >
                    {game.label}
                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="text-faint transition-all duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
            {copyright} // Designed &amp; built by {footer.name}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex min-h-[44px] w-fit items-center gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-lime"
          >
            Back to top
            <ArrowUp
              size={13}
              strokeWidth={1.8}
              aria-hidden="true"
              className="transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </footer>
  )
}
