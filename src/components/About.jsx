import { ArrowUpRight, FileText } from 'lucide-react'
import { about, profile } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const actions = [
  { label: 'RESUME', href: profile.resumeUrl, icon: FileText },
  { label: 'GITHUB', href: profile.githubUrl },
  { label: 'LINKEDIN', href: profile.linkedinUrl },
]

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-section-title"
      className="scroll-mt-24 border-b border-line bg-canvas"
    >
      <div className="section-shell py-20 sm:py-24 lg:py-28">
        <Reveal>
          <SectionHeading
            id="about-section-title"
            eyebrow={about.eyebrow}
            title={about.title}
          />
        </Reveal>

        <div className="mt-12 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <figure className="group">
              <div className="relative border border-line bg-surface p-2 shadow-[10px_10px_0_0_rgba(181,217,106,0.12)]">
                <div className="flex items-center justify-between border-b border-line px-2 pb-2 font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
                  <span>FIG. 04 // OPERATOR</span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-1 w-1 bg-lime" />
                    CET
                  </span>
                </div>

                <div className="relative mt-2 overflow-hidden">
                  <img
                    src={about.portrait}
                    alt={`Portrait of ${profile.name}`}
                    loading="lazy"
                    className="aspect-square w-full object-cover grayscale transition-[filter] duration-700 ease-out-expo group-hover:grayscale-0"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/70 via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-line bg-deep/85 px-3 py-2 font-mono text-[8px] uppercase tracking-[0.14em] text-faint backdrop-blur-sm">
                    <span>PORTRAIT // 2026</span>
                    <span className="text-lime">KERALA, IN</span>
                  </div>
                </div>

                <dl className="mt-2 grid grid-cols-2 border border-line bg-canvas">
                  {about.metadata.map((item, index) => (
                    <div
                      key={item.label}
                      className={`p-3 ${index > 0 ? 'border-l border-line' : ''}`}
                    >
                      <dt className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
                        {item.label} //
                      </dt>
                      <dd className="mt-1.5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-muted">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </figure>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <div className="space-y-5">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-fluid text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {about.knowledge.map((group, index) => (
                  <div key={group.title}>
                    <h3 className="technical-label-lime">
                      {String(index + 1).padStart(2, '0')} // {group.title}
                    </h3>
                    <ul className="mt-4 border-t border-line">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 border-b border-line py-2.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 shrink-0 bg-lime"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <blockquote className="mt-10 border-l-2 border-lime pl-5">
                <p className="text-xl font-medium leading-snug tracking-[-0.01em] text-ink sm:text-2xl">
                  “{about.quote}”
                </p>
              </blockquote>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-3">
                {actions.map((action) => {
                  const Icon = action.icon ?? ArrowUpRight

                  return (
                    <a
                      key={action.label}
                      href={action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${action.label} (opens in a new tab)`}
                      className="btn-brutal-secondary group"
                    >
                      {action.label}
                      <Icon
                        size={14}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className={
                          action.icon
                            ? 'transition-transform duration-300 ease-out-expo group-hover:translate-y-0.5'
                            : 'transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
                        }
                      />
                    </a>
                  )
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
