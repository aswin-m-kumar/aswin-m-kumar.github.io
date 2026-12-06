const LIME = '#B5D96A'
const SLATE = '#8A9CBA'
const MUTED = '#A4ACA1'
const FAINT = '#737B72'
const LINE = '#303A30'
const DEEP = '#0A0B0A'
const SURFACE = '#171B17'

const stages = [
  { x: 210, code: '01', label: 'SAFE FETCH', tone: LIME },
  { x: 330, code: '02', label: 'NORMALIZE', tone: SLATE },
  { x: 450, code: '03', label: 'LLAMA 3.1', tone: LIME },
  { x: 560, code: '04', label: 'TEMPLATES', tone: SLATE },
]

export default function AutomationPipeline({ uid }) {
  return (
    <svg viewBox="0 0 640 420" className="h-auto w-full" focusable="false">
      <Grid uid={uid} />

      <text x="32" y="60" fill={FAINT} fontSize="7.5" letterSpacing="0.16em" className="font-mono">
        RAW NOTICE
      </text>
      <text x="608" y="60" fill={FAINT} fontSize="7.5" letterSpacing="0.16em" textAnchor="end" className="font-mono">
        CHANNEL OUTPUT
      </text>

      <rect x="32" y="78" width="118" height="82" fill={SURFACE} stroke={LINE} />
      <rect x="42" y="90" width="46" height="5" fill={LIME} />
      <rect x="42" y="103" width="88" height="3" fill={LINE} />
      <rect x="42" y="112" width="76" height="3" fill={LINE} />
      <rect x="42" y="121" width="92" height="3" fill={LINE} />
      <rect x="42" y="130" width="64" height="3" fill={LINE} />
      <rect x="42" y="139" width="82" height="3" fill={LINE} />
      <text x="91" y="176" fill={FAINT} fontSize="6" letterSpacing="0.12em" textAnchor="middle" className="font-mono">
        NOTICE URL
      </text>

      <path
        d="M91 160 C91 186 150 196 186 200"
        fill="none"
        stroke={LIME}
        strokeOpacity="0.6"
        strokeDasharray="4 6"
        className="animate-flow"
      />

      <line x1="170" y1="210" x2="570" y2="210" stroke={LINE} />
      {stages.slice(0, -1).map((stage, index) => (
        <Flow key={stage.code} d={`M${stage.x + 22} 210 H${stages[index + 1].x - 22}`} color={index % 2 === 0 ? LIME : SLATE} />
      ))}

      <rect x="170" y="160" width="80" height="100" fill="none" stroke={LIME} strokeOpacity="0.4" strokeDasharray="4 4" />
      <text x="210" y="278" fill={LIME} fontSize="6" letterSpacing="0.12em" textAnchor="middle" className="font-mono">
        SSRF GUARD
      </text>
      <text x="210" y="288" fill={FAINT} fontSize="6" letterSpacing="0.12em" textAnchor="middle" className="font-mono">
        RATE LIMIT
      </text>

      {stages.map((stage) => (
        <g key={stage.code}>
          <circle cx={stage.x} cy="210" r="22" fill={DEEP} stroke={stage.tone} strokeOpacity="0.8" />
          <text x={stage.x} y="214" fill={stage.tone} fontSize="8" letterSpacing="0.08em" textAnchor="middle" className="font-mono">
            {stage.code}
          </text>
          <text x={stage.x} y="250" fill={MUTED} fontSize="6.5" letterSpacing="0.12em" textAnchor="middle" className="font-mono">
            {stage.label}
          </text>
        </g>
      ))}

      <path d="M560 232 V292 H459 V316" fill="none" stroke={LINE} />
      <path d="M560 292 H559 V316" fill="none" stroke={LINE} />
      <rect x="418" y="316" width="82" height="34" fill={SURFACE} stroke={LIME} strokeOpacity="0.6" />
      <circle cx="431" cy="333" r="3" fill={LIME} className="animate-pulse-dot" />
      <text x="442" y="337" fill={MUTED} fontSize="6.5" letterSpacing="0.12em" className="font-mono">
        INSTAGRAM
      </text>
      <rect x="518" y="316" width="82" height="34" fill={SURFACE} stroke={SLATE} strokeOpacity="0.6" />
      <circle cx="531" cy="333" r="3" fill={SLATE} className="animate-pulse-dot" />
      <text x="542" y="337" fill={MUTED} fontSize="6.5" letterSpacing="0.12em" className="font-mono">
        WHATSAPP
      </text>

      <text x="450" y="376" fill={FAINT} fontSize="6" letterSpacing="0.12em" textAnchor="middle" className="font-mono">
        STRUCTURED SCHEMA // CHANNEL RENDER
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

function Flow({ d, color = LIME, width = 1.3 }) {
  return (
    <path d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray="4 6" className="animate-flow" />
  )
}