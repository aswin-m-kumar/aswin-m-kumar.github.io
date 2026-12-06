import { experience, profile, sections } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const currentRoles = experience.filter((item) => item.current)

function ExperienceItem({ item, index }) {
  return (
    <li className="group relative pb-10 pl-6 last:pb-0 sm:pl-8">
      <span
        aria-hidden="true"
        className={`absolute -left-[4.5px] top-1.5 block h-2 w-2 border transition-colors duration-300 ease-out-expo ${
          item.current
            ? 'animate-pulse-dot border-lime bg-lime'
            : 'border-faint bg-canvas group-hover:border-lime'
        }`}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[8.5px] uppercase tracking-[0.14em] text-faint">
          <span className="text-lime">
            EXP_{String(index + 1).padStart(2, '0')}
          </span>
          <span className="h-px w-4 bg-line" aria-hidden="true" />
          <span>{item.period}</span>
        </div>

        {item.current ? (
          <span className="border border-lime/60 bg-lime/10 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-lime">
            Active
          </span>
        ) : null}
      </div>

      <h3 className="mt-4 text-2xl font-medium leading-tight tracking-[-0.015em] text-ink sm:text-3xl">
        {item.role}
      </h3>
      <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
        {item.organization}
      </p>

      <p className="mt-4 text-fluid text-muted">{item.description}</p>

      <ul className="mt-5 space-y-2.5 border-t border-line pt-4">
        {item.highlights.map((highlight) => (
          <li
            key={highlight}
            className="flex gap-3 text-sm leading-relaxed text-muted"
          >
            <span
              aria-hidden="true"
              className="mt-[0.65em] h-px w-4 shrink-0 bg-lime/70"
            />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <ul
        className="mt-5 flex flex-wrap gap-2"
        aria-label={`${item.role} focus areas`}
      >
        {item.tags.map((tag) => (
          <li
            key={tag}
            className="border border-line bg-surface px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-faint"
          >
            {tag}
          </li>
        ))}
      </ul>
    </li>
  )
}

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-section-title"
      className="scroll-mt-24 border-b border-line bg-canvas"
    >
      <div className="section-shell py-20 sm:py-24 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                id="experience-section-title"
                eyebrow={sections.experience.eyebrow}
                title={sections.experience.title}
              />

              <p className="mt-5 text-fluid text-muted">
                Leadership, delivery, and technical ownership across student
                teams, internships, and placement operations.
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-px border border-line bg-line">
                <div className="bg-surface p-4">
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
                    Engagements
                  </dt>
                  <dd className="mt-2 font-mono text-2xl text-ink">
                    {String(experience.length).padStart(2, '0')}
                  </dd>
                </div>
                <div className="bg-surface p-4">
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
                    Active Now
                  </dt>
                  <dd className="mt-2 font-mono text-2xl text-lime">
                    {String(currentRoles.length).padStart(2, '0')}
                  </dd>
                </div>
                <div className="col-span-2 bg-surface p-4">
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
                    Base
                  </dt>
                  <dd className="mt-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                    {profile.location}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 border border-line bg-deep p-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
                    Signal // Currently Active
                  </p>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 animate-pulse-dot bg-lime"
                  />
                </div>

                <ul className="mt-4 space-y-3">
                  {currentRoles.map((item) => (
                    <li
                      key={`${item.organization}-${item.role}`}
                      className="border-l border-line pl-3"
                    >
                      <p className="font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-muted">
                        {item.organization}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-faint">
                        {item.role}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <Reveal>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
                <span>Operating Log // Most Recent First</span>
                <span className="text-lime">
                  {String(experience.length).padStart(2, '0')} Entries
                </span>
              </div>
            </Reveal>

            <Reveal>
              <ol className="mt-8 border-l border-line">
                {experience.map((item, index) => (
                  <ExperienceItem
                    key={`${item.organization}-${item.role}`}
                    item={item}
                    index={index}
                  />
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
