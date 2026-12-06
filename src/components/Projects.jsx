import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects, sections } from '../data/portfolioData.js'
import ProjectVisual from './ProjectVisual.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const statusStyles = {
  live: 'border-lime/60 bg-lime/10 text-lime',
  research: 'border-accent-slate/60 bg-accent-slate/10 text-accent-slate',
  progress: 'border-line bg-canvas text-muted',
  award: 'border-lime bg-lime text-deep',
}

function ProjectLinks({ project }) {
  if (project.links.length === 0) return null

  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.label} — ${project.shortTitle} (opens in a new tab)`}
          className="group/link inline-flex min-h-[44px] items-center gap-1.5 border border-line px-3 font-mono text-[9px] uppercase tracking-[0.14em] text-muted transition-colors duration-300 ease-out-expo hover:border-lime hover:text-lime"
        >
          {link.label}
          <ArrowUpRight
            size={12}
            strokeWidth={1.8}
            className="transition-transform duration-300 ease-out-expo group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
          />
        </a>
      ))}
    </div>
  )
}

function ProjectCard({ project, reversed }) {
  const contentBorder = reversed
    ? 'lg:order-2 lg:border-l'
    : 'lg:order-1 lg:border-r'
  const visualBorder = reversed
    ? 'lg:order-1 lg:border-r'
    : 'lg:order-2 lg:border-l'

  return (
    <article className="group grid overflow-hidden border border-line bg-surface transition-colors duration-300 ease-out-expo hover:border-lime/40 lg:grid-cols-12">
      <div
        className={`flex flex-col border-line p-6 sm:p-8 lg:col-span-7 lg:p-10 ${contentBorder}`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] tracking-[0.16em] text-lime">
              {project.index}
            </span>
            <span className="h-px w-6 bg-line" aria-hidden="true" />
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
              {project.category}
            </span>
          </div>

          <span
            className={`border px-2.5 py-1 font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] ${
              statusStyles[project.statusTone] ?? statusStyles.progress
            }`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="mt-6 max-w-2xl text-project font-medium text-ink">
          {project.title}
        </h3>

        <p className="mt-4 max-w-2xl text-fluid text-muted">
          {project.description}
        </p>

        <ul
          className="mt-6 flex flex-wrap gap-2"
          aria-label={`${project.shortTitle} technologies`}
        >
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="border border-line bg-canvas px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 lg:mt-auto">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
            {project.year}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <ProjectLinks project={project} />
            <Link
              to={`/project/${project.slug}`}
              aria-label={`Read case study — ${project.shortTitle}`}
              className="group/case inline-flex min-h-[44px] items-center gap-1.5 border border-lime/50 bg-lime/10 px-3 font-mono text-[9px] uppercase tracking-[0.14em] text-lime transition-colors duration-300 ease-out-expo hover:border-lime hover:bg-lime hover:text-deep"
            >
              Case study
              <ArrowRight
                size={12}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 ease-out-expo group-hover/case:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>

      <div
        className={`flex border-t border-line bg-deep p-4 sm:p-5 lg:col-span-5 lg:border-t-0 lg:p-6 ${visualBorder}`}
      >
        <ProjectVisual variant={project.visual} />
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section
      id="work"
      aria-labelledby="work-section-title"
      className="scroll-mt-24 border-b border-line bg-canvas"
    >
      <div className="section-shell py-20 sm:py-24 lg:py-28">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              id="work-section-title"
              eyebrow={sections.work.eyebrow}
              title={sections.work.title}
              subtitle={sections.work.subtitle}
            />

            <div className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-faint lg:pb-1 lg:text-right">
              <p>INDEX // {String(projects.length).padStart(2, '0')} BUILDS</p>
              <p className="mt-1.5 text-lime">ENGINEERING × SOFTWARE × AI</p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col gap-6 sm:mt-14 lg:gap-8">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.04}>
              <ProjectCard project={project} reversed={index % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
