import { lab, sections } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const statusStyles = {
  RESEARCHING: {
    badge: 'border-accent-slate/60 bg-accent-slate/10 text-accent-slate',
    dot: 'bg-accent-slate',
  },
  BUILDING: {
    badge: 'border-lime/60 bg-lime/10 text-lime',
    dot: 'bg-lime',
  },
  EXPLORING: {
    badge: 'border-line bg-canvas text-muted',
    dot: 'bg-faint',
  },
}

const statusOrder = ['BUILDING', 'RESEARCHING', 'EXPLORING']

const statusCounts = statusOrder.map((status) => ({
  status,
  count: lab.filter((experiment) => experiment.status === status).length,
}))

function LabCard({ experiment, index }) {
  const tone = statusStyles[experiment.status] ?? statusStyles.EXPLORING

  return (
    <article className="group relative flex h-full min-h-[310px] flex-col overflow-hidden border border-line bg-surface p-6 transition-colors duration-300 ease-out-expo hover:border-lime/50 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-3 font-mono text-[9rem] font-bold leading-none tracking-[-0.08em] text-line/20 transition-colors duration-500 ease-out-expo group-hover:text-lime/[0.06]"
      >
        {String(index + 1).padStart(2, '0')}
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
          Experiment // {String(index + 1).padStart(2, '0')}
        </p>

        <span
          className={`inline-flex items-center gap-2 border px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] ${tone.badge}`}
        >
          <span
            aria-hidden="true"
            className={`h-1 w-1 ${tone.dot} ${
              experiment.status === 'BUILDING' ? 'animate-pulse-dot' : ''
            }`}
          />
          {experiment.status}
        </span>
      </div>

      <h3 className="relative mt-7 max-w-[20ch] text-2xl font-medium leading-tight tracking-[-0.015em] text-ink">
        {experiment.title}
      </h3>

      <p className="relative mt-4 max-w-xl text-fluid text-muted">
        {experiment.description}
      </p>

      <ul
        className="relative mt-auto flex flex-wrap gap-2 pt-8"
        aria-label={`${experiment.title} keywords`}
      >
        {experiment.tags.map((tag) => (
          <li
            key={tag}
            className="border border-line bg-canvas px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-faint"
          >
            {tag}
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function Lab() {
  return (
    <section
      id="lab"
      aria-labelledby="lab-section-title"
      className="relative scroll-mt-24 overflow-hidden border-b border-line bg-deep"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 technical-grid opacity-30"
      />

      <div className="section-shell relative py-20 sm:py-24 lg:py-28">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              id="lab-section-title"
              eyebrow={sections.lab.eyebrow}
              title={sections.lab.title}
            />

            <div className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-faint lg:pb-1 lg:text-right">
              <p>BENCH // OPEN THREADS</p>
              <p className="mt-1.5 text-lime">
                {String(lab.length).padStart(2, '0')} EXPERIMENTS
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-12 grid grid-cols-2 gap-px border border-line bg-line sm:mt-14 sm:grid-cols-4">
            <div className="bg-canvas p-4 sm:p-5">
              <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
                Total Threads
              </p>
              <p className="mt-2 font-mono text-2xl text-ink">
                {String(lab.length).padStart(2, '0')}
              </p>
            </div>

            {statusCounts.map(({ status, count }) => {
              const tone = statusStyles[status]

              return (
                <div key={status} className="bg-canvas p-4 sm:p-5">
                  <p className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
                    <span
                      aria-hidden="true"
                      className={`h-1 w-1 ${tone.dot}`}
                    />
                    {status}
                  </p>
                  <p className="mt-2 font-mono text-2xl text-ink">
                    {String(count).padStart(2, '0')}
                  </p>
                </div>
              )
            })}
          </div>
        </Reveal>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:gap-6">
          {lab.map((experiment, index) => (
            <Reveal
              key={experiment.title}
              delay={index * 0.05}
              className="h-full"
            >
              <LabCard experiment={experiment} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
