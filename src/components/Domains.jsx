import {
  BrainCircuit,
  CircuitBoard,
  Server,
  Smartphone,
} from 'lucide-react'
import { domains, sections } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const domainIcons = {
  circuit: CircuitBoard,
  nodes: BrainCircuit,
  layers: Smartphone,
  brackets: Server,
}

function DomainWatermark({ type }) {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className="pointer-events-none absolute -bottom-7 -right-7 h-44 w-44 text-line transition-colors duration-500 ease-out-expo group-hover:text-lime/40 sm:h-52 sm:w-52"
    >
      {type === 'circuit' ? (
        <>
          <path d="M12 42 H56 V76 H104 V120 H152 V158 H188" />
          <path d="M20 170 H68 V132 H116 V96 H188" />
          <rect x="88" y="46" width="34" height="34" />
          <path d="M88 56 H78 M88 66 H78 M88 76 H78 M122 56 H132 M122 66 H132 M122 76 H132 M96 80 V92 M104 80 V92 M112 80 V92 M96 34 V46 M104 34 V46 M112 34 V46" />
          <circle cx="56" cy="76" r="3.5" fill="currentColor" stroke="none" />
          <circle cx="104" cy="120" r="3.5" fill="currentColor" stroke="none" />
          <circle cx="152" cy="158" r="3.5" fill="currentColor" stroke="none" />
          <circle cx="68" cy="132" r="3.5" fill="currentColor" stroke="none" />
        </>
      ) : null}

      {type === 'nodes' ? (
        <>
          <path d="M42 62 L100 38 L158 78 L142 146 L62 154 L42 62" />
          <path d="M42 62 L142 146 M100 38 L62 154 M158 78 L42 62 M158 78 L142 146" />
          <path d="M100 38 L100 100 L62 154 M100 100 L142 146 M100 100 L158 78" />
          <circle cx="42" cy="62" r="6" />
          <circle cx="100" cy="38" r="6" />
          <circle cx="158" cy="78" r="6" />
          <circle cx="142" cy="146" r="6" />
          <circle cx="62" cy="154" r="6" />
          <circle cx="100" cy="100" r="10" fill="currentColor" stroke="none" />
        </>
      ) : null}

      {type === 'layers' ? (
        <>
          <path d="M36 82 L100 50 L164 82 L100 114 Z" />
          <path d="M36 110 L100 142 L164 110" />
          <path d="M36 136 L100 168 L164 136" />
          <path d="M52 82 L100 58 L148 82 L100 106 Z" strokeDasharray="3 5" />
          <path d="M64 36 H136 M64 24 H112" strokeDasharray="3 5" />
        </>
      ) : null}

      {type === 'brackets' ? (
        <>
          <path d="M72 44 H44 V156 H72" strokeWidth="2" />
          <path d="M128 44 H156 V156 H128" strokeWidth="2" />
          <path d="M88 72 L112 72 M88 92 H120 M88 112 H104 M88 132 H120" />
          <path d="M100 152 L116 168 M100 152 L84 168" strokeDasharray="3 4" />
        </>
      ) : null}
    </svg>
  )
}

function DomainCard({ domain }) {
  const Icon = domainIcons[domain.watermark] ?? CircuitBoard

  return (
    <article className="group relative flex min-h-[264px] flex-col overflow-hidden border border-line bg-canvas p-6 transition-colors duration-300 ease-out-expo hover:border-lime/50 sm:min-h-[284px] sm:p-8 lg:p-10">
      <DomainWatermark type={domain.watermark} />

      <div className="relative z-10 flex items-start justify-between gap-6">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
            {domain.index} // DOMAIN
          </p>
          <h3 className="mt-4 max-w-[18ch] text-xl font-medium leading-tight tracking-[-0.01em] text-ink sm:text-2xl">
            {domain.title}
          </h3>
        </div>

        <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-line text-muted transition-colors duration-300 ease-out-expo group-hover:border-lime/60 group-hover:text-lime">
          <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
        </span>
      </div>

      <p className="relative z-10 mt-5 max-w-md text-fluid text-muted">
        {domain.description}
      </p>

      <ul
        className="relative z-10 mt-auto flex flex-wrap gap-2 pt-6"
        aria-label={`${domain.title} keywords`}
      >
        {domain.keywords.map((keyword) => (
          <li
            key={keyword}
            className="border border-line bg-deep/70 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-faint transition-colors duration-300 group-hover:text-muted"
          >
            {keyword}
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function Domains() {
  return (
    <section
      id="domains"
      aria-labelledby="domains-section-title"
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
              id="domains-section-title"
              eyebrow={sections.domains.eyebrow}
              title={sections.domains.title}
            />

            <div className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-faint lg:pb-1 lg:text-right">
              <p>INTERSECTION // CONTINUOUS</p>
              <p className="mt-1.5 text-lime">04 OPERATING DOMAINS</p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:mt-14 md:grid-cols-2 lg:gap-6">
          {domains.map((domain, index) => (
            <Reveal key={domain.index} delay={index * 0.05}>
              <DomainCard domain={domain} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
