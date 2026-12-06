import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  AtSign,
  Check,
  Code2,
  Copy,
  FileText,
  Network,
} from 'lucide-react'
import { contact, profile } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'

const linkIcons = {
  EMAIL: AtSign,
  GITHUB: Code2,
  LINKEDIN: Network,
  RESUME: FileText,
}

const secondaryLinks = contact.links.filter((link) => link.label !== 'EMAIL')

function CopyEmailButton({ copyState, onCopy }) {
  const copied = copyState === 'copied'
  const Icon = copied ? Check : Copy

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label="Copy email address to clipboard"
      className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 border border-line bg-surface px-4 py-3 font-mono text-[9px] uppercase tracking-[0.14em] text-muted transition-colors duration-300 ease-out-expo hover:border-lime hover:text-lime"
    >
      <Icon size={14} strokeWidth={1.8} aria-hidden="true" />
      {copied ? 'Copied' : 'Copy Email'}
    </button>
  )
}

export default function Contact() {
  const [copyState, setCopyState] = useState('idle')
  const resetTimer = useRef(null)

  useEffect(() => {
    return () => {
      if (resetTimer.current) {
        window.clearTimeout(resetTimer.current)
      }
    }
  }, [])

  function scheduleReset() {
    if (resetTimer.current) {
      window.clearTimeout(resetTimer.current)
    }

    resetTimer.current = window.setTimeout(() => {
      setCopyState('idle')
    }, 2600)
  }

  function fallbackCopy() {
    const textarea = document.createElement('textarea')
    textarea.value = profile.email
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.left = '-9999px'
    document.body.appendChild(textarea)
    textarea.focus()
    textarea.select()
    textarea.setSelectionRange(0, profile.email.length)
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)

    return copied
  }

  async function copyEmail() {
    let copied = false

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(profile.email)
        copied = true
      } catch {
        copied = false
      }
    }

    if (!copied) {
      copied = fallbackCopy()
    }

    setCopyState(copied ? 'copied' : 'error')
    scheduleReset()
  }

  const copyMessage =
    copyState === 'copied'
      ? contact.copiedMessage
      : copyState === 'error'
        ? 'COPY FAILED // SELECT EMAIL MANUALLY'
        : 'DIRECT LINE // OPEN MAIL CLIENT'

  return (
    <section
      id="contact"
      aria-labelledby="contact-section-title"
      className="scroll-mt-24 border-b border-line bg-canvas"
    >
      <div className="section-shell py-20 sm:py-24 lg:py-28">
        <Reveal>
          <div className="relative overflow-hidden border border-line bg-deep shadow-[8px_8px_0_0_rgba(181,217,106,0.1)] sm:shadow-[12px_12px_0_0_rgba(181,217,106,0.1)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 technical-grid opacity-40"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-lime/10 sm:h-80 sm:w-80"
            />

            <div className="relative grid lg:grid-cols-12">
              <div className="border-b border-line p-6 sm:p-10 lg:col-span-7 lg:border-b-0 lg:border-r lg:p-12">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-line" aria-hidden="true" />
                  <p className="technical-label-lime">{contact.eyebrow}</p>
                </div>

                <h2
                  id="contact-section-title"
                  className="mt-6 max-w-2xl text-section font-medium text-ink"
                >
                  {contact.title}
                </h2>

                <p className="mt-5 max-w-xl text-fluid text-muted">
                  {contact.subtitle}
                </p>

                <div className="mt-9 border border-line bg-canvas p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
                      Primary Channel // Email
                    </p>
                    <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-lime">
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 animate-pulse-dot bg-lime"
                      />
                      Open
                    </span>
                  </div>

                  <a
                    href={`mailto:${profile.email}`}
                    className="group mt-4 flex min-w-0 items-center gap-2 text-[clamp(1rem,2.4vw,2rem)] font-medium leading-tight tracking-[-0.02em] text-ink transition-colors duration-300 ease-out-expo hover:text-lime"
                  >
                    <span className="break-all">{profile.email}</span>
                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="shrink-0 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>

                  <div className="mt-4 flex flex-col gap-3 border-t border-line pt-3 sm:flex-row sm:items-center sm:justify-between">
                    <p
                      className={`font-mono text-[8px] uppercase tracking-[0.14em] ${
                        copyState === 'copied'
                          ? 'text-lime'
                          : copyState === 'error'
                            ? 'text-accent-slate'
                            : 'text-faint'
                      }`}
                      aria-live="polite"
                    >
                      {copyMessage}
                    </p>

                    <CopyEmailButton copyState={copyState} onCopy={copyEmail} />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
                  <span>Location // {profile.location}</span>
                  <span className="text-lime">
                    Open To // Collaborations · Research · Builds
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-10 lg:col-span-5 lg:p-12">
                <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
                    Secondary Channels
                  </p>
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-lime">
                    {String(secondaryLinks.length).padStart(2, '0')} Links
                  </span>
                </div>

                <ul className="mt-5 space-y-3">
                  {secondaryLinks.map((link) => {
                    const Icon = linkIcons[link.label] ?? ArrowUpRight

                    return (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          {...(link.external
                            ? {
                                target: '_blank',
                                rel: 'noopener noreferrer',
                              }
                            : {})}
                          aria-label={`${link.label} — ${link.value}${
                            link.external ? ' (opens in a new tab)' : ''
                          }`}
                          className="group flex min-h-[64px] items-center gap-4 border border-line bg-canvas p-4 transition-colors duration-300 ease-out-expo hover:border-lime/60"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-muted transition-colors duration-300 group-hover:border-lime/50 group-hover:text-lime">
                            <Icon size={15} strokeWidth={1.5} aria-hidden="true" />
                          </span>

                          <span className="min-w-0 flex-1">
                            <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
                              {link.label}
                            </span>
                            <span className="mt-1.5 block break-words font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-muted transition-colors group-hover:text-ink">
                              {link.value}
                            </span>
                          </span>

                          <ArrowUpRight
                            size={14}
                            strokeWidth={1.8}
                            aria-hidden="true"
                            className="shrink-0 text-faint transition-all duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                          />
                        </a>
                      </li>
                    )
                  })}
                </ul>

                <p className="mt-6 border-t border-line pt-5 font-mono text-[8px] uppercase leading-relaxed tracking-[0.14em] text-faint">
                  Preferred Route // Email
                  <span className="mt-1 block text-muted">
                    For collaborations, research, or a technically interesting
                    problem.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
