
const LIME = '#B5D96A'
const SLATE = '#8A9CBA'
const INK = '#F3F4F1'
const MUTED = '#A4ACA1'
const FAINT = '#737B72'
const LINE = '#303A30'
const DEEP = '#0A0B0A'
const SURFACE = '#171B17'

const sinePath =
  'M356 336 q13.5 -24 27 0 t27 0 t27 0 t27 0 t27 0 t27 0 t27 0 t27 0 t27 0'

export default function MarinePower({ uid }) {
  return (
    <svg viewBox="0 0 640 420" className="h-auto w-full" focusable="false">
      <Grid uid={uid} />

      <text
        x="32"
        y="38"
        fill={FAINT}
        fontSize="7.5"
        letterSpacing="0.16em"
        className="font-mono"
      >
        HYBRID SOURCE
      </text>
      <text
        x="608"
        y="38"
        fill={FAINT}
        fontSize="7.5"
        letterSpacing="0.16em"
        textAnchor="end"
        className="font-mono"
      >
        PROPULSION DRIVE
      </text>

      <rect x="32" y="88" width="134" height="72" fill={SURFACE} stroke={LINE} />
      <rect x="40" y="96" width="6" height="6" fill={LIME} />
      <text x="52" y="103" fill={LIME} fontSize="7" letterSpacing="0.16em" className="font-mono">
        PEM // 01
      </text>
      <text x="44" y="126" fill={INK} fontSize="11" letterSpacing="0.08em" className="font-mono">
        FUEL CELL
      </text>
      <text x="44" y="144" fill={FAINT} fontSize="6.5" letterSpacing="0.12em" className="font-mono">
        H₂ ENERGY SOURCE
      </text>

      <rect x="32" y="246" width="134" height="72" fill={SURFACE} stroke={LINE} />
      <rect x="40" y="254" width="6" height="6" fill={SLATE} />
      <text x="52" y="261" fill={SLATE} fontSize="7" letterSpacing="0.16em" className="font-mono">
        SC // 02
      </text>
      <text x="44" y="284" fill={INK} fontSize="11" letterSpacing="0.08em" className="font-mono">
        SUPERCAP
      </text>
      <text x="44" y="302" fill={FAINT} fontSize="6.5" letterSpacing="0.12em" className="font-mono">
        POWER BUFFER BANK
      </text>

      <rect x="190" y="102" width="70" height="44" fill={DEEP} stroke={LINE} />
      <text x="225" y="122" fill={MUTED} fontSize="7" letterSpacing="0.12em" textAnchor="middle" className="font-mono">
        BOOST
      </text>
      <text x="225" y="135" fill={FAINT} fontSize="6" letterSpacing="0.1em" textAnchor="middle" className="font-mono">
        DC-DC
      </text>

      <rect x="190" y="260" width="70" height="44" fill={DEEP} stroke={LINE} />
      <text x="225" y="280" fill={MUTED} fontSize="7" letterSpacing="0.12em" textAnchor="middle" className="font-mono">
        BIDIR
      </text>
      <text x="225" y="293" fill={FAINT} fontSize="6" letterSpacing="0.1em" textAnchor="middle" className="font-mono">
        DC-DC
      </text>

      <line x1="306" y1="80" x2="306" y2="344" stroke={SLATE} strokeOpacity="0.55" strokeWidth="2" />
      {[132, 196, 260, 312].map((y) => (
        <g key={y}>
          <line x1="298" y1={y} x2="314" y2={y} stroke={LINE} />
          <line x1="298" y1={y + 5} x2="314" y2={y + 5} stroke={LINE} />
        </g>
      ))}
      <text
        x="306"
        y="362"
        fill={FAINT}
        fontSize="6.5"
        letterSpacing="0.14em"
        textAnchor="middle"
        className="font-mono"
      >
        DC LINK
      </text>

      <rect x="356" y="154" width="98" height="102" fill={SURFACE} stroke={SLATE} strokeOpacity="0.7" />
      <text x="405" y="190" fill={INK} fontSize="14" letterSpacing="0.06em" textAnchor="middle" className="font-mono">
        7L
      </text>
      <text x="405" y="207" fill={LIME} fontSize="9" letterSpacing="0.14em" textAnchor="middle" className="font-mono">
        CHB
      </text>
      <text x="405" y="224" fill={FAINT} fontSize="6" letterSpacing="0.12em" textAnchor="middle" className="font-mono">
        INVERTER
      </text>
      {[368, 392, 416, 440].map((x) => (
        <rect key={x} x={x} y="238" width="10" height="8" fill="none" stroke={LINE} />
      ))}

      <circle cx="512" cy="205" r="40" fill={DEEP} stroke={LIME} strokeOpacity="0.8" />
      <circle cx="512" cy="205" r="28" fill="none" stroke={LINE} />
      <text x="512" y="212" fill={INK} fontSize="18" letterSpacing="0.04em" textAnchor="middle" className="font-mono">
        M
      </text>
      <text x="512" y="264" fill={MUTED} fontSize="7" letterSpacing="0.14em" textAnchor="middle" className="font-mono">
        PMSM
      </text>
      <text x="512" y="276" fill={LIME} fontSize="6" letterSpacing="0.12em" textAnchor="middle" className="font-mono">
        FIELD-ORIENTED CONTROL
      </text>

      <circle cx="598" cy="205" r="5" fill={LIME} />
      <line x1="598" y1="200" x2="598" y2="172" stroke={LIME} strokeWidth="2" strokeLinecap="round" />
      <line x1="598" y1="210" x2="598" y2="238" stroke={LIME} strokeWidth="2" strokeLinecap="round" />
      <line x1="593" y1="205" x2="565" y2="205" stroke={LIME} strokeWidth="2" strokeLinecap="round" />
      <line x1="603" y1="205" x2="631" y2="205" stroke={LIME} strokeWidth="2" strokeLinecap="round" />
      <text x="598" y="264" fill={MUTED} fontSize="7" letterSpacing="0.14em" textAnchor="middle" className="font-mono">
        PROP
      </text>

      <line x1="166" y1="124" x2="190" y2="124" stroke={LINE} />
      <line x1="260" y1="124" x2="306" y2="124" stroke={LINE} />
      <line x1="166" y1="282" x2="190" y2="282" stroke={LINE} />
      <line x1="260" y1="282" x2="306" y2="282" stroke={LINE} />
      <line x1="306" y1="205" x2="356" y2="205" stroke={LINE} />
      <line x1="454" y1="205" x2="472" y2="205" stroke={LINE} />
      <line x1="552" y1="205" x2="580" y2="205" stroke={LINE} />

      <Flow d="M166 124 H190" />
      <Flow d="M260 124 H306" />
      <Flow d="M166 282 H190" color={SLATE} />
      <Flow d="M260 282 H306" color={SLATE} />
      <Flow d="M306 205 H356" />
      <Flow d="M454 205 H472" />
      <Flow d="M552 205 H580" />

      <path d={sinePath} fill="none" stroke={SLATE} strokeOpacity="0.7" strokeWidth="1.3" />
      <text x="356" y="368" fill={FAINT} fontSize="6.5" letterSpacing="0.14em" className="font-mono">
        AC OUTPUT // MODULATED
      </text>

      <circle cx="166" cy="124" r="2.5" fill={LIME} className="animate-pulse-dot" />
      <circle cx="166" cy="282" r="2.5" fill={SLATE} className="animate-pulse-dot" />
      <circle cx="598" cy="205" r="2.5" fill={LIME} className="animate-pulse-dot" />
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