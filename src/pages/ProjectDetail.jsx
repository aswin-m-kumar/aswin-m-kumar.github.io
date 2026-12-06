import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  CircleCheck,
  ListTree,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import ProjectVisual from '../components/ProjectVisual.jsx'
import {
  caseStudyBySlug,
  caseStudySections,
  projects,
} from '../data/portfolioData.js'
import { scrollToSection } from '../utils/scroll.js'

const sectionIds = [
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

const sections = caseStudySections.map((section, index) => ({
  ...section,
  id: sectionIds[index],
}))

const statusStyles = {
  live: 'border-lime/60 bg-lime/10 text-lime',
  research: 'border-accent-slate/60 bg-accent-slate/10 text-accent-slate',
  progress: 'border-line bg-canvas text-muted',
  award: 'border-lime bg-lime text-deep',
}

const implementationStyles = {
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

function stripTodo(text = '') {
  return text.replace(/\s*\/\/\s*TODO.*$/i, '').trim()
}

function CaseSection({ id, number, title, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-24 border-t border-line pt-9 sm:pt-10 ${number === '01' ? 'border-t-0 pt-0 sm:pt-0' : ''}`}
    >
      <div className="flex items-center gap-4">
        <span className="font-mono text-[10px] tracking-[0.16em] text-lime">
          {number}
        </span>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
        <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
          Case File
        </span>
      </div>

      <h2
        id={`${id}-title`}
        className="mt-4 text-[clamp(1.65rem,3.2vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.02em] text-ink"
      >
        {title}
      </h2>

      <div className="mt-6 sm:mt-7">{children}</div>
    </section>
  )
}

function CaseStudyIndex({
  activeSection,
  detailsRef,
  onSelect,
  project,
}) {
  const desktopNavRef = useRef(null)
  const activeItem =
    sections.find((section) => section.id === activeSection) ?? sections[0]

  useEffect(() => {
    const nav = desktopNavRef.current
    if (!nav) return

    const activeButton = nav.querySelector('[aria-current="location"]')
    if (!activeButton) return

    const navRect = nav.getBoundingClientRect()
    const buttonRect = activeButton.getBoundingClientRect()

    if (buttonRect.top < navRect.top) {
      nav.scrollTop -= navRect.top - buttonRect.top
    } else if (buttonRect.bottom > navRect.bottom) {
      nav.scrollTop += buttonRect.bottom - navRect.bottom
    }
  }, [activeSection])

  return (
    <>
      <details
        ref={detailsRef}
        className="group border border-line bg-surface lg:hidden"
      >
        <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-lime">
            <ListTree size={14} strokeWidth={1.6} aria-hidden="true" />
            Case Index
          </span>
          <span className="flex min-w-0 items-center gap-2 font-mono text-[8px] uppercase tracking-[0.12em] text-faint">
            <span className="truncate">{activeItem.shortTitle ?? activeItem.title}</span>
            <ChevronDown
              size={14}
              strokeWidth={1.6}
              aria-hidden="true"
              className="shrink-0 transition-transform duration-300 group-open:rotate-180"
            />
          </span>
        </summary>

        <nav
          aria-label="Case study sections"
          className="grid grid-cols-2 gap-px border-t border-line bg-line"
        >
          {sections.map((section) => {
            const active = section.id === activeSection

            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onSelect(section.id)}
                aria-current={active ? 'location' : undefined}
                className={`flex min-h-[52px] items-center gap-2 bg-canvas px-3 py-2 text-left font-mono text-[8px] uppercase leading-relaxed tracking-[0.1em] transition-colors ${
                  active ? 'text-lime' : 'text-muted hover:text-ink'
                }`}
              >
                <span className={active ? 'text-lime' : 'text-faint'}>
                  {section.number}
                </span>
                <span>{section.shortTitle ?? section.title}</span>
              </button>
            )
          })}
        </nav>
      </details>

      <div className="hidden h-full lg:block">
        <div className="sticky top-24 flex max-h-[calc(100svh-7rem)] flex-col border border-line bg-surface">
          <div className="shrink-0 border-b border-line p-4">
            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
              Index // Case Study
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink">
              {project.index} / {project.shortTitle}
            </p>
          </div>

          <nav
            ref={desktopNavRef}
            aria-label="Case study sections"
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
          >
            {sections.map((section) => {
              const active = section.id === activeSection

              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => onSelect(section.id)}
                  aria-current={active ? 'location' : undefined}
                  className={`group flex min-h-[44px] w-full items-center gap-3 border-b border-line px-4 py-2 text-left font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.1em] transition-colors last:border-b-0 ${
                    active
                      ? 'bg-canvas text-lime'
                      : 'text-muted hover:bg-canvas hover:text-ink'
                  }`}
                >
                  <span
                    className={`w-5 shrink-0 ${
                      active ? 'text-lime' : 'text-faint group-hover:text-lime'
                    }`}
                  >
                    {section.number}
                  </span>
                  <span>{section.shortTitle ?? section.title}</span>
                </button>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-line p-4 font-mono text-[8px] uppercase tracking-[0.12em] text-faint">
            <span>{sections.length} Sections</span>
            <span className="text-lime">File Open</span>
          </div>
        </div>
      </div>
    </>
  )
}

function ProjectLinks({ project, className = '' }) {
  if (project.links.length === 0) {
    return (
      <p
        className={`font-mono text-[8px] uppercase tracking-[0.12em] text-faint ${className}`}
      >
        No public build link // research file
      </p>
    )
  }

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {project.links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.label} — ${project.shortTitle} (opens in a new tab)`}
          className="group inline-flex min-h-[44px] items-center gap-1.5 border border-line px-3 font-mono text-[9px] uppercase tracking-[0.14em] text-muted transition-colors duration-300 ease-out-expo hover:border-lime hover:text-lime"
        >
          {link.label}
          <ArrowUpRight
            size={12}
            strokeWidth={1.8}
            aria-hidden="true"
            className="transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      ))}
    </div>
  )
}

function MissingCase({ slug }) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative flex min-h-[78svh] items-center overflow-hidden bg-deep pt-24 outline-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 technical-grid opacity-40"
      />

      <div className="section-shell relative py-20">
        <p className="technical-label-lime">Error // 404</p>
        <h1 className="mt-5 max-w-3xl text-section font-medium text-ink">
          Case file not found.
        </h1>
        <p className="mt-5 max-w-xl text-fluid text-muted">
          No project is indexed under “{slug}”. The file may have moved or the
          link may be incomplete.
        </p>
        <Link
          to="/"
          state={{ scrollTo: 'work' }}
          className="btn-brutal-secondary group mt-8"
        >
          <ArrowLeft
            size={14}
            strokeWidth={1.8}
            aria-hidden="true"
            className="transition-transform duration-300 ease-out-expo group-hover:-translate-x-0.5"
          />
          Back to work
        </Link>
      </div>
    </main>
  )
}

function CaseHero({ project }) {
  const caseStudy = project.caseStudy
  const tone = statusStyles[project.statusTone] ?? statusStyles.progress

  return (
    <section
      aria-labelledby="case-study-title"
      className="relative overflow-hidden border-b border-line bg-deep pt-24 sm:pt-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 technical-grid opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[58%] hidden w-px bg-line/50 lg:block"
      />

      <div className="section-shell relative pb-10 sm:pb-12">
        <Link
          to="/"
          state={{ scrollTo: 'work' }}
          className="group inline-flex min-h-[44px] items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-lime"
        >
          <ArrowLeft
            size={14}
            strokeWidth={1.8}
            aria-hidden="true"
            className="transition-transform duration-300 ease-out-expo group-hover:-translate-x-0.5"
          />
          All work
        </Link>

        <div className="mt-6 grid gap-10 lg:mt-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[10px] tracking-[0.16em] text-lime">
                {project.index}
              </span>
              <span className="h-px w-7 bg-line" aria-hidden="true" />
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
                Case Study // {project.year}
              </span>
            </div>

            <h1
              id="case-study-title"
              className="mt-5 max-w-4xl text-[clamp(2rem,4.8vw,4.25rem)] font-semibold leading-[1.01] tracking-[-0.03em] text-ink"
            >
              {project.title}
            </h1>

            <p className="mt-5 max-w-2xl text-fluid text-muted">
              {caseStudy.tagline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span
                className={`border px-2.5 py-1 font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] ${tone}`}
              >
                {project.status}
              </span>
              <span className="border border-line bg-canvas px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-faint">
                {project.category}
              </span>
            </div>

            <ul
              className="mt-6 flex flex-wrap gap-2"
              aria-label={`${project.shortTitle} technologies`}
            >
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="border border-line bg-canvas px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <ProjectLinks project={project} className="mt-7" />
          </div>

          <div className="lg:col-span-5">
            <ProjectVisual variant={project.visual} />
          </div>
        </div>
      </div>

      <div className="section-shell relative border-t border-line">
        <dl className="grid grid-cols-2 sm:grid-cols-4">
          {caseStudy.facts.map((fact, index) => (
            <div
              key={fact.label}
              className={`border-line py-4 ${
                index % 2 === 1 ? 'border-l pl-4' : 'pr-4'
              } ${index >= 2 ? 'border-t sm:border-t-0' : ''} ${
                index > 0 ? 'sm:border-l sm:pl-5 sm:pr-0' : ''
              }`}
            >
              <dt className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
                {fact.label} //
              </dt>
              <dd className="mt-1.5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-muted">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function ProjectDetailView({ slug }) {
  const project = caseStudyBySlug[slug]
  const [activeSection, setActiveSection] = useState(sections[0].id)
  const mobileIndexRef = useRef(null)

  useEffect(() => {
    document.title = project
      ? `${project.title} — Case Study | Aswin M Kumar`
      : 'Case Study Not Found | Aswin M Kumar'
  }, [project])

  useEffect(() => {
    if (!project) return undefined

    function updateActiveSection() {
      const threshold = 140
      let current = sections[0].id

      for (const section of sections) {
        const element = document.getElementById(section.id)
        if (!element) continue
        if (element.getBoundingClientRect().top <= threshold) {
          current = section.id
        }
      }

      setActiveSection((previous) =>
        previous === current ? previous : current,
      )
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [project])

  if (!project) return <MissingCase slug={slug} />

  const caseStudy = project.caseStudy
  const projectIndex = projects.findIndex((item) => item.slug === project.slug)
  const nextProject = projects[(projectIndex + 1) % projects.length]

  function goToCaseSection(id) {
    setActiveSection(id)
    if (mobileIndexRef.current) mobileIndexRef.current.open = false
    window.requestAnimationFrame(() => scrollToSection(id))
  }

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen bg-canvas outline-none"
    >
      <CaseHero project={project} />

      <div className="section-shell py-14 sm:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <aside className="lg:col-span-3">
            <CaseStudyIndex
              activeSection={activeSection}
              detailsRef={mobileIndexRef}
              onSelect={goToCaseSection}
              project={project}
            />
          </aside>

          <div className="min-w-0 lg:col-span-9">
            <div className="space-y-12 sm:space-y-14">
                <CaseSection
                  id="case-overview"
                  number="01"
                  title="Overview"
                >
                  <div className="max-w-3xl space-y-5">
                    {caseStudy.overview.map((paragraph) => (
                      <p key={paragraph} className="text-fluid text-muted">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </CaseSection>

                <CaseSection
                  id="case-problem"
                  number="02"
                  title="Problem Statement"
                >
                  <p className="max-w-3xl text-xl font-medium leading-snug tracking-[-0.01em] text-ink sm:text-2xl">
                    {caseStudy.problem.statement}
                  </p>

                  <h3 className="mt-9 font-mono text-[9px] uppercase tracking-[0.14em] text-lime">
                    Constraints // Design Boundaries
                  </h3>

                  <ol className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2">
                    {caseStudy.problem.constraints.map((constraint, index) => (
                      <li
                        key={constraint}
                        className="flex gap-4 bg-surface p-4 last:sm:col-span-2 sm:p-5"
                      >
                        <span className="font-mono text-[9px] tracking-[0.12em] text-faint">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <p className="text-sm leading-relaxed text-muted">
                          {constraint}
                        </p>
                      </li>
                    ))}
                  </ol>
                </CaseSection>

                <CaseSection
                  id="case-objectives"
                  number="03"
                  title="Objectives"
                >
                  <ol className="grid gap-px border border-line bg-line sm:grid-cols-2">
                    {caseStudy.objectives.map((objective, index) => (
                      <li
                        key={objective}
                        className="flex gap-4 bg-canvas p-4 last:sm:col-span-2 sm:p-5"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-lime/50 font-mono text-[8px] text-lime">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <p className="text-sm leading-relaxed text-muted">
                          {objective}
                        </p>
                      </li>
                    ))}
                  </ol>
                </CaseSection>

                <CaseSection
                  id="case-approach"
                  number="04"
                  title="Technical Approach"
                >
                  <ol className="border-t border-line">
                    {caseStudy.approach.map((item, index) => (
                      <li
                        key={item.title}
                        className="grid gap-2 border-b border-line py-6 sm:grid-cols-12 sm:gap-4"
                      >
                        <div className="sm:col-span-2">
                          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
                            Method // {String(index + 1).padStart(2, '0')}
                          </span>
                        </div>
                        <div className="sm:col-span-10">
                          <h3 className="text-xl font-medium tracking-[-0.01em] text-ink">
                            {item.title}
                          </h3>
                          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted sm:text-fluid">
                            {item.body}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </CaseSection>

                <CaseSection
                  id="case-architecture"
                  number="05"
                  title="System Architecture"
                >
                  <p className="max-w-3xl text-fluid text-muted">
                    {caseStudy.architecture.summary}
                  </p>

                  <div className="mt-7 border border-line bg-surface">
                    <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
                      <span>Fig. 05 // Data &amp; Control Flow</span>
                      <span className="text-lime">
                        {String(caseStudy.architecture.flow.length).padStart(
                          2,
                          '0',
                        )}{' '}
                        Stages
                      </span>
                    </div>
                    <ol className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3 lg:grid-cols-6">
                      {caseStudy.architecture.flow.map((stage, index) => (
                        <li
                          key={stage}
                          className="relative flex min-h-[94px] flex-col justify-between bg-canvas p-3"
                        >
                          <span className="font-mono text-[8px] tracking-[0.14em] text-lime">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <p className="mt-4 font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.1em] text-muted">
                            {stage}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {caseStudy.architecture.layers.map((layer, index) => (
                      <div
                        key={layer.label}
                        className="border border-line bg-surface p-5"
                      >
                        <h3 className="font-mono text-[8px] uppercase tracking-[0.14em] text-lime">
                          Layer {String(index + 1).padStart(2, '0')} //{' '}
                          {layer.label}
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                          {layer.items.map((item) => (
                            <li
                              key={item}
                              className="flex gap-3 text-sm leading-relaxed text-muted"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 shrink-0 bg-lime"
                              />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </CaseSection>

                <CaseSection
                  id="case-implementation"
                  number="06"
                  title="Implementation"
                >
                  <ol>
                    {caseStudy.implementation.map((phase, index) => {
                      const tone =
                        implementationStyles[phase.state] ??
                        implementationStyles.next
                      const isLast =
                        index === caseStudy.implementation.length - 1

                      return (
                        <li
                          key={phase.phase}
                          className={`relative border-l border-line pl-7 sm:pl-9 ${
                            isLast ? 'pb-0' : 'pb-8'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 border ${tone.dot}`}
                          />
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
                              Phase {phase.phase}
                            </span>
                            <span
                              className={`border px-2 py-0.5 font-mono text-[7.5px] uppercase tracking-[0.12em] ${tone.badge}`}
                            >
                              {phase.state}
                            </span>
                          </div>
                          <h3 className="mt-2 text-xl font-medium tracking-[-0.01em] text-ink">
                            {phase.title}
                          </h3>
                          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted sm:text-fluid">
                            {phase.body}
                          </p>
                        </li>
                      )
                    })}
                  </ol>
                </CaseSection>

                <CaseSection
                  id="case-visuals"
                  number="07"
                  title="Visuals & Telemetry"
                >
                  <div className="grid gap-6 lg:grid-cols-12 lg:gap-7">
                    <div className="min-w-0 lg:col-span-7">
                      <ProjectVisual variant={caseStudy.visuals.diagram} />
                    </div>

                    <div className="lg:col-span-5">
                      <div className="grid grid-cols-2 gap-px border border-line bg-line">
                        {caseStudy.visuals.readouts.map((readout) => (
                          <div key={readout.label} className="bg-surface p-4">
                            <p className="font-mono text-[7.5px] uppercase tracking-[0.14em] text-faint">
                              {readout.label}
                            </p>
                            <p className="mt-2 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.08em] text-ink">
                              {readout.value}
                            </p>
                          </div>
                        ))}
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-muted">
                        <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-lime">
                          Fig. 07 //
                        </span>{' '}
                        {stripTodo(caseStudy.visuals.caption)}
                      </p>

                      {caseStudy.visuals.note ? (
                        <p className="mt-4 border-l border-line pl-4 text-xs leading-relaxed text-faint">
                          <span className="font-mono uppercase tracking-[0.12em]">
                            Note //
                          </span>{' '}
                          {stripTodo(caseStudy.visuals.note)}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </CaseSection>

                <CaseSection
                  id="case-challenges"
                  number="08"
                  title="Challenges & Engineering Trade-offs"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    {caseStudy.challenges.map((challenge, index) => (
                      <article
                        key={challenge.title}
                        className="flex flex-col border border-line bg-surface p-5 sm:p-6"
                      >
                        <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
                          Challenge // {String(index + 1).padStart(2, '0')}
                        </p>
                        <h3 className="mt-3 text-xl font-medium tracking-[-0.01em] text-ink">
                          {challenge.title}
                        </h3>
                        <p className="mb-4 mt-3 text-sm leading-relaxed text-muted">
                          {challenge.body}
                        </p>
                        <div className="mt-auto border-l-2 border-lime/60 bg-canvas px-4 py-3">
                          <p className="font-mono text-[7.5px] uppercase tracking-[0.14em] text-lime">
                            Trade-off //
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted">
                            {challenge.tradeoff}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </CaseSection>

                <CaseSection
                  id="case-results"
                  number="09"
                  title="Results & Learnings"
                >
                  <h3 className="font-mono text-[9px] uppercase tracking-[0.14em] text-lime">
                    Outcomes // Snapshot
                  </h3>

                  <dl className="mt-4 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
                    {caseStudy.results.map((result) => (
                      <div key={result.label} className="bg-surface p-4 sm:p-5">
                        <dt className="sr-only">{result.label}</dt>
                        <dd>
                          <span className="block font-mono text-xl text-lime sm:text-2xl">
                            {result.value}
                          </span>
                          <span className="mt-2 block text-xs leading-relaxed text-muted">
                            {result.label}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <h3 className="mt-9 font-mono text-[9px] uppercase tracking-[0.14em] text-lime">
                    Learnings // Carried Forward
                  </h3>

                  <ol className="mt-4 border-t border-line">
                    {caseStudy.learnings.map((learning, index) => (
                      <li
                        key={learning}
                        className="flex gap-4 border-b border-line py-4"
                      >
                        <span className="font-mono text-[9px] tracking-[0.12em] text-faint">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <p className="max-w-3xl text-sm leading-relaxed text-muted sm:text-fluid">
                          {learning}
                        </p>
                      </li>
                    ))}
                  </ol>
                </CaseSection>

                <CaseSection
                  id="case-attribution"
                  number="10"
                  title="Role Attribution & Links"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="border border-line bg-surface p-5 sm:p-6">
                      <h3 className="font-mono text-[9px] uppercase tracking-[0.14em] text-lime">
                        Personal // Owned Scope
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {caseStudy.attribution.personal.map((item) => (
                          <li key={item} className="flex gap-3">
                            <CircleCheck
                              size={14}
                              strokeWidth={1.7}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-lime"
                            />
                            <span className="text-sm leading-relaxed text-muted">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border border-line bg-surface p-5 sm:p-6">
                      <h3 className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent-slate">
                        Team // Shared Contributions
                      </h3>
                      {caseStudy.attribution.team.length > 0 ? (
                        <ul className="mt-4 space-y-3">
                          {caseStudy.attribution.team.map((item) => (
                            <li key={item} className="flex gap-3">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 shrink-0 bg-accent-slate"
                              />
                              <span className="text-sm leading-relaxed text-muted">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-4 text-sm leading-relaxed text-faint">
                          Solo build. No team contributions recorded for this
                          case file.
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="mt-4 border-l border-line pl-4 text-xs leading-relaxed text-faint">
                    <span className="font-mono uppercase tracking-[0.12em]">
                      Attribution note //
                    </span>{' '}
                    {stripTodo(caseStudy.attribution.note)}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                    <ProjectLinks project={project} />
                    <Link
                      to="/"
                      state={{ scrollTo: 'work' }}
                      className="group inline-flex min-h-[44px] items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-lime"
                    >
                      All work
                      <ArrowRight
                        size={13}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className="transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </CaseSection>
            </div>

              <div className="mt-14 border-t border-line pt-8 sm:mt-16">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
                  Next // Case File {nextProject.index}
                </p>
                <Link
                  to={`/project/${nextProject.slug}`}
                  className="group mt-3 flex flex-col justify-between gap-6 border border-line bg-surface p-5 transition-colors duration-300 ease-out-expo hover:border-lime/50 sm:flex-row sm:items-center sm:p-6"
                >
                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-lime">
                      {nextProject.category}
                    </p>
                    <h2 className="mt-2 text-2xl font-medium tracking-[-0.015em] text-ink transition-colors group-hover:text-lime sm:text-3xl">
                      {nextProject.shortTitle}
                    </h2>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                      {nextProject.description}
                    </p>
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-line text-muted transition-colors duration-300 group-hover:border-lime group-hover:text-lime">
                    <ArrowRight
                      size={18}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()

  return <ProjectDetailView key={slug} slug={slug} />
}
