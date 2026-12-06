const LIME = '#B5D96A'
const SLATE = '#8A9CBA'
const INK = '#F3F4F1'
const MUTED = '#A4ACA1'
const FAINT = '#737B72'
const LINE = '#303A30'
const DEEP = '#0A0B0A'
const SURFACE = '#171B17'

export default function OfflineApp({ uid }) {
  return (
    <svg viewBox="0 0 640 420" className="h-auto w-full" focusable="false">
      <Grid uid={uid} />

      <text x="32" y="52" fill={FAINT} fontSize="7.5" letterSpacing="0.16em" className="font-mono">
        ON-DEVICE
      </text>
      <text x="608" y="52" fill={FAINT} fontSize="7.5" letterSpacing="0.16em" textAnchor="end" className="font-mono">
        NO CLOUD
      </text>

      <rect x="248" y="52" width="144" height="316" rx="16" fill={SURFACE} stroke={LINE} />
      <rect x="258" y="68" width="124" height="284" rx="8" fill={DEEP} stroke={LINE} />
      <rect x="300" y="58" width="40" height="5" rx="2.5" fill={LINE} />

      <text x="270" y="90" fill={INK} fontSize="7" letterSpacing="0.14em" className="font-mono">
        POCKET LENS
      </text>
      <circle cx="368" cy="86" r="3" fill={LIME} className="animate-pulse-dot" />

      <circle cx="320" cy="152" r="34" fill="none" stroke={LINE} strokeWidth="9" />
      <circle cx="320" cy="152" r="34" fill="none" stroke={LIME} strokeWidth="9" strokeDasharray="80 134" transform="rotate(-90 320 152)" />
      <circle cx="320" cy="152" r="34" fill="none" stroke={SLATE} strokeWidth="9" strokeDasharray="56 158" strokeDashoffset="-80" transform="rotate(-90 320 152)" />
      <circle cx="320" cy="152" r="34" fill="none" stroke={FAINT} strokeWidth="9" strokeDasharray="46 168" strokeDashoffset="-136" transform="rotate(-90 320 152)" />
      <text x="320" y="150" fill={INK} fontSize="8" letterSpacing="0.1em" textAnchor="middle" className="font-mono">
        LOCAL
      </text>
      <text x="320" y="162" fill={FAINT} fontSize="6" letterSpacing="0.12em" textAnchor="middle" className="font-mono">
        ISAR DB
      </text>

      {[
        { y: 212, width: 72, tone: LIME },
        { y: 236, width: 50, tone: SLATE },
        { y: 260, width: 34, tone: FAINT },
      ].map((row) => (
        <g key={row.y}>
          <rect x="272" y={row.y} width="12" height="12" fill="none" stroke={LINE} />
          <rect x="272" y={row.y} width="12" height="12" fill={row.tone} opacity="0.35" />
          <rect x="292" y={row.y + 2} width="72" height="4" fill={LINE} />
          <rect x="292" y={row.y + 9} width={row.width} height="3" fill={row.tone} opacity="0.7" />
        </g>
      ))}

      <rect x="270" y="294" width="100" height="30" fill="none" stroke={LIME} strokeOpacity="0.5" />
      <text x="320" y="312" fill={LIME} fontSize="6.5" letterSpacing="0.12em" textAnchor="middle" className="font-mono">
        + ADD EXPENSE
      </text>

      <rect x="30" y="106" width="148" height="34" fill={SURFACE} stroke={LINE} />
      <text x="42" y="127" fill={MUTED} fontSize="6.5" letterSpacing="0.12em" className="font-mono">
        OFFLINE-FIRST
      </text>
      <line x1="178" y1="123" x2="248" y2="123" stroke={LINE} strokeDasharray="3 4" />

      <rect x="30" y="190" width="148" height="34" fill={SURFACE} stroke={LINE} />
      <text x="42" y="211" fill={MUTED} fontSize="6.5" letterSpacing="0.12em" className="font-mono">
        RIVERPOD STATE
      </text>
      <line x1="178" y1="207" x2="248" y2="207" stroke={LINE} strokeDasharray="3 4" />

      <rect x="30" y="274" width="148" height="34" fill={SURFACE} stroke={LINE} />
      <text x="42" y="295" fill={MUTED} fontSize="6.5" letterSpacing="0.12em" className="font-mono">
        ISAR LOCAL DB
      </text>
      <line x1="178" y1="291" x2="248" y2="291" stroke={LINE} strokeDasharray="3 4" />

      <rect x="462" y="106" width="148" height="34" fill={SURFACE} stroke={LINE} />
      <text x="474" y="127" fill={MUTED} fontSize="6.5" letterSpacing="0.12em" className="font-mono">
        NO CLOUD SYNC
      </text>
      <line x1="392" y1="123" x2="462" y2="123" stroke={LINE} strokeDasharray="3 4" />

      <rect x="462" y="190" width="148" height="34" fill={SURFACE} stroke={LINE} />
      <text x="474" y="211" fill={MUTED} fontSize="6.5" letterSpacing="0.12em" className="font-mono">
        ANALYTICS // fl_chart
      </text>
      <line x1="392" y1="207" x2="462" y2="207" stroke={LINE} strokeDasharray="3 4" />

      <rect x="462" y="274" width="148" height="34" fill={SURFACE} stroke={LINE} />
      <text x="474" y="295" fill={LIME} fontSize="6.5" letterSpacing="0.12em" className="font-mono">
        AI INSIGHTS // WIP
      </text>
      <line x1="392" y1="291" x2="462" y2="291" stroke={LINE} strokeDasharray="3 4" />

      <text x="320" y="390" fill={FAINT} fontSize="6" letterSpacing="0.14em" textAnchor="middle" className="font-mono">
        PRIVATE BY ARCHITECTURE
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