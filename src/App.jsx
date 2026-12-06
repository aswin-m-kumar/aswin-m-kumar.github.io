import { MotionConfig } from 'framer-motion'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Home from './pages/Home.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'

function SkipLink() {
  function handleSkip(event) {
    event.preventDefault()
    const main = document.getElementById('main-content')
    main?.focus()
  }

  return (
    <a
      href="#main-content"
      onClick={handleSkip}
      className="fixed left-4 top-4 z-[100] -translate-y-28 border border-lime bg-deep px-4 py-3 font-mono text-technical uppercase tracking-technical text-lime transition-transform duration-200 focus:translate-y-0"
    >
      Skip to content
    </a>
  )
}

function App() {
  return (
    <HashRouter>
      <MotionConfig reducedMotion="user">
        <SkipLink />
        <ScrollToTop />
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <Footer />
      </MotionConfig>
    </HashRouter>
  )
}

export default App
