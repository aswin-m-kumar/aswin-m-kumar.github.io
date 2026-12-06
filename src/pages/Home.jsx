import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import About from '../components/About.jsx'
import Contact from '../components/Contact.jsx'
import Domains from '../components/Domains.jsx'
import Experience from '../components/Experience.jsx'
import Hero from '../components/Hero.jsx'
import Lab from '../components/Lab.jsx'
import Marquee from '../components/Marquee.jsx'
import Projects from '../components/Projects.jsx'
import Toolkit from '../components/Toolkit.jsx'
import { scrollToSection } from '../utils/scroll.js'

export default function Home() {
  const location = useLocation()

  useEffect(() => {
    document.title =
      'Aswin M Kumar — Electrical Engineer & Software Builder'
  }, [])

  useEffect(() => {
    const target = location.state?.scrollTo
    if (!target) return undefined

    const timeout = window.setTimeout(() => {
      scrollToSection(target)
    }, 60)

    return () => window.clearTimeout(timeout)
  }, [location.state])

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen bg-canvas outline-none"
    >
      <Hero />
      <Marquee />
      <Projects />
      <Domains />
      <About />
      <Toolkit />
      <Experience />
      <Lab />
      <Contact />
    </main>
  )
}
