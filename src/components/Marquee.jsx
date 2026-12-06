import { marqueeKeywords } from '../data/portfolioData.js'

function MarqueeGroup({ hidden = false }) {
  return (
    <div
      aria-hidden={hidden ? 'true' : undefined}
      className={`flex shrink-0 items-center ${hidden ? 'motion-reduce:hidden' : ''}`}
    >
      {marqueeKeywords.map((keyword) => (
        <span key={keyword} className="flex items-center">
          <span className="px-6 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            {keyword}
          </span>
          <span className="text-[11px] text-lime" aria-hidden="true">
            ✳
          </span>
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <div
      className="group relative overflow-hidden border-b border-t border-line bg-canvas py-3.5"
      aria-label="Areas of engineering practice"
    >
      <div className="marquee-mask overflow-hidden">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          <MarqueeGroup />
          <MarqueeGroup hidden />
        </div>
      </div>
    </div>
  )
}
