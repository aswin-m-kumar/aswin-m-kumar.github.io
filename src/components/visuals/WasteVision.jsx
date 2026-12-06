const LIME = '#B5D96A'
const SLATE = '#8A9CBA'
const INK = '#F3F4F1'
const MUTED = '#A4ACA1'
const FAINT = '#737B72'
const LINE = '#303A30'
const DEEP = '#0A0B0A'
const SURFACE = '#171B17'

export default function WasteVision({ uid }) {
  return (
    <svg viewBox="0 0 640 420" className="h-auto w-full" focusable="false">
      <Grid uid={uid} />

      <text x="32" y="48" fill={FAINT} fontSize="7.5" letterSpacing="0.16em" className="font-mono">
        VISION INPUT
      </text>
      <text x="404" y="48" fill={FAINT} fontSize="7.5" letterSpacing="0.16em" className="font-mono">
        SEGREGATION
      </text>

      <rect x="32" y="64" width="340" height="280" fill={DEEP} stroke={LINE} />
      <path d="M36 80 V68 H48" fill="none" stroke={LIME} strokeWidth="1.4" />
      <path d="M368 80 V68 H356" fill="none" stroke={LIME} strokeWidth="1.4" />
      <path d="M36 328 V340 H48" fill="none" stroke={LIME} strokeWidth="1.4" />
      <path d="M368 328 V340 H356" fill="none" stroke={LIME} strokeWidth="1.4" />
      <text x="42" y="82" fill={FAINT} fontSize="6" letterSpacing="0.12em" className="font-mono">
        CAM_01 // FRAME
      </text>

      <g className="animate-scan" style={{ transformBox: 'fill-box' }}>
        <line x1="40" y1="200" x2="364" y2="200" stroke={LIME} strokeOpacity="0.45" strokeDasharray="5 4" />
        <line x1="40" y1="200" x2="364" y2="200" stroke={LIME} strokeOpacity="0.15" strokeWidth="14" />
      </g>

      <g>
        <rect x="64" y="128" width="62" height="112" fill="none" stroke={LIME} strokeOpacity="0.7" />
        <rect x="64" y="118" width="52" height="12" fill={DEEP} />
        <text x="68" y="127" fill={LIME} fontSize="5.5" letterSpacing="0.1em" className="font-mono">
          PLASTIC
        </text>
        <rect x="82" y="158" width="28" height="66" rx="7" fill="none" stroke={INK} />
        <rect x="90" y="146" width="12" height="12" rx="2" fill={SLATE} />
        <line x1="88" y1="180" x2="104" y2="180" stroke={LINE} />
      </g>

      <g>
        <rect x="160" y="156" width="58" height="84" fill="none" stroke={SLATE} strokeOpacity="0.75" />
        <rect x="160" y="146" width="42" height="12" fill={DEEP} />
        <text x="164" y="155" fill={SLATE} fontSize="5.5" letterSpacing="0.1em" className="font-mono">
          METAL
        </text>
        <rect x="174" y="182" width="30" height="48" rx="4" fill="none" stroke={INK} />
        <ellipse cx="189" cy="182" rx="15" ry="5" fill="none" stroke={INK} />
        <ellipse cx="189" cy="230" rx="15" ry="5" fill="none" stroke={INK} />
      </g>

      <g>
        <rect x="252" y="132" width="74" height="96" fill="none" stroke={MUTED} strokeOpacity="0.7" />
        <rect x="252" y="122" width="40" height="12" fill={DEEP} />
        <text x="256" y="131" fill={MUTED} fontSize="5.5" letterSpacing="0.1em" className="font-mono">
          PAPER
        </text>
        <path d="M274 158 L296 172 L288 202 L268 210 L258 186 Z" fill="none" stroke={INK} />
        <path d="M274 158 L282 182 L258 186" fill="none" stroke={LINE} />
      </g>

      <rect x="404" y="80" width="126" height="48" fill={SURFACE} stroke={LINE} />
      <text x="416" y="98" fill={SLATE} fontSize="6.5" letterSpacing="0.12em" className="font-mono">
        CLASSIFIER
      </text>
      <rect x="416" y="106" width="70" height="4" fill={LINE} />
      <rect x="416" y="114" width="48" height="4" fill={LIME} />

      <path d="M467 128 V172" fill="none" stroke={SLATE} strokeDasharray="4 5" className="animate-flow" />

      <rect x="404" y="172" width="126" height="48" fill={SURFACE} stroke={LINE} />
      <text x="416" y="190" fill={LIME} fontSize="6.5" letterSpacing="0.12em" className="font-mono">
        DECISION
      </text>
      <rect x="416" y="198" width="58" height="4" fill={LINE} />
      <rect x="416" y="206" width="86" height="4" fill={LINE} />

      <text x="467" y="248" fill={FAINT} fontSize="6" letterSpacing="0.12em" textAnchor="middle" className="font-mono">
        ACTUATOR
      </text>

      {[
        { x: 396, label: 'DRY', tone: LIME },
        { x: 470, label: 'WET', tone: SLATE },
        { x: 544, label: 'METAL', tone: MUTED },
      ].map((bin, index) => (
        <g key={bin.label}>
          <path
            d={`M467 220 V266 H${bin.x + 32} V292`}
            fill="none"
            stroke={LINE}
            strokeDasharray={index === 0 ? '4 5' : undefined}
            className={index === 0 ? 'animate-flow' : undefined}
          />
          <rect x={bin.x} y="292" width="64" height="40" fill={SURFACE} stroke={bin.tone} strokeOpacity="0.65" />
          <rect x={bin.x + 8} y="302" width="8" height="8" fill={bin.tone} />
          <text x={bin.x + 24} y="311" fill={MUTED} fontSize="6" letterSpacing="0.1em" className="font-mono">
            {bin.label}
          </text>
          <rect x={bin.x + 8} y="320" width="48" height="3" fill={LINE} />
        </g>
      ))}

      <text x="608" y="390" fill={FAINT} fontSize="6" letterSpacing="0.14em" textAnchor="end" className="font-mono">
        OPENCV // EMBEDDED ROUTING
      </text>
    </svg>
  )
}

function Grid({ uid }) {
  return (
    <>
      <defs>
        <pattern id={`project-grid-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke={LINE} strokeOpacity="0.65" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="640" height="420" fill={`url(#project-grid-${uid})`} opacity="0.3" />
    </>
  )
}