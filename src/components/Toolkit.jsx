import { projects, sections, toolkit } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const projectLookup = new Map(
  projects.map((project) => [project.slug, project]),
)

const totalTools = toolkit.reduce(
  (total, group) => total + group.items.length,
  0,
)

const relatedBuildCount = new Set(
  toolkit.flatMap((group) => group.relatedProjects),
).size

function ToolkitRow({ group }) {
  const relatedProjects = group.relatedProjects
    .map((slug) => projectLookup.get(slug))
    .filter(Boolean)

  return (
    <li className="group relative border-b border-line last:border-b-0">
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-0.5 bg-lime opacity-0 transition-opacity duration-300 ease-out-expo group-hover:opacity-100"
      />

      <div className="grid gap-5 px-5 py-6 sm:px-6 lg:grid-cols-[56px_minmax(0,0.8fr)_minmax(0,1.7fr)_minmax(0,0.95fr)] lg:items-start lg:gap-8 lg:px-8 lg:py-8">
        <div className="flex items-start gap-4 lg:contents">
          <span className="font-mono text-[11px] tracking-[0.16em] text-lime lg:col-start-1 lg:pt-0.5">
            {group.index}
          </span>

          <div className="lg:col-start-2">
            <h3 className="text-xl font-medium leading-tight tracking-[-0.01em] text-ink sm:text-2xl">
              {group.title}
            </h3>
            <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
              {String(group.items.length).padStart(2, '0')} tools
            </p>
          </div>
        </div>

        <div className="lg:col-start-3">
          <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint lg:hidden">
            Tools / Frameworks
          </p>
          <ul
            className="mt-2 flex flex-wrap gap-2 lg:mt-0"
            aria-label={`${group.title} tools`}
          >
            {group.items.map((item) => (
              <li
                key={item}
                className="border border-line bg-canvas px-2.5 py-1.5 font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.08em] text-muted transition-colors duration-300 group-hover:border-line group-hover:text-ink"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-start-4">
          <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint lg:hidden">
            Related Builds
          </p>
          <ul className="mt-2 space-y-1.5 lg:mt-0">
            {relatedProjects.map((project) => (
              <li
                key={project.id}
                className="flex items-baseline gap-2 font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.08em] text-faint"
              >
                <span className="text-lime/80">{project.index}</span>
                <span className="transition-colors duration-300 group-hover:text-muted">
                  {project.shortTitle}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  )
}

export default function Toolkit() {
  return (
    <section
      id="toolkit"
      aria-labelledby="toolkit-section-title"
      className="scroll-mt-24 border-b border-line bg-deep"
    >
      <div className="section-shell py-20 sm:py-24 lg:py-28">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              id="toolkit-section-title"
              eyebrow={sections.toolkit.eyebrow}
              title={sections.toolkit.title}
            />

            <div className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-faint lg:pb-1 lg:text-right">
              <p>LOADOUT // {String(toolkit.length).padStart(2, '0')} SYSTEMS</p>
              <p className="mt-1.5 text-lime">
                {totalTools} TOOLS · {relatedBuildCount} BUILDS
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-12 overflow-hidden border border-line bg-surface sm:mt-14">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-canvas px-5 py-3 font-mono text-[8px] uppercase tracking-[0.16em] sm:px-6 lg:px-8">
              <span className="text-faint">STACK_LEDGER // VERIFIED IN USE</span>
              <span className="flex items-center gap-2 text-lime">
                <span className="h-1 w-1 bg-lime" aria-hidden="true" />
                LIVE INDEX
              </span>
            </div>

            <div className="hidden border-b border-line bg-deep px-8 py-3 font-mono text-[8px] uppercase tracking-[0.16em] text-faint lg:grid lg:grid-cols-[56px_minmax(0,0.8fr)_minmax(0,1.7fr)_minmax(0,0.95fr)] lg:gap-8">
              <span>SYS</span>
              <span>Category</span>
              <span>Tools / Frameworks</span>
              <span>Related Builds</span>
            </div>

            <ol>
              {toolkit.map((group) => (
                <ToolkitRow key={group.index} group={group} />
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
