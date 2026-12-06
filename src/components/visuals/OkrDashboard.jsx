const LIME = '#B5D96A'
const SLATE = '#8A9CBA'
const INK = '#F3F4F1'
const MUTED = '#A4ACA1'
const FAINT = '#737B72'
const LINE = '#303A30'
const DEEP = '#0A0B0A'
const SURFACE = '#171B17'

const goals = [
  { y: 148, title: 'OBJ_01 · SHIP CORE FLOW', status: 'ON TRACK', tone: LIME, progress: 70 },
  { y: 200, title: 'OBJ_02 · QUARTERLY CHECK-IN', status: 'PENDING', tone: SLATE, progress: 45 },
  { y: 252, title: 'OBJ_03 · HR VISIBILITY', status: 'APPROVED', tone: LIME, progress: 88 },
]

export default function OkrDashboard({ uid }) {
  return (
    <svg viewBox="0 0 640 420" className="h-auto w-full" focusable="false">
      <Grid uid={uid} />

      <text x="56" y="42" fill={FAINT} fontSize="7.5" letterSpacing="0.16em" className="font-mono">
        ENTERPRISE WEB
      </text>
      <text x="584" y="42" fill={FAINT} fontSize="7.5" letterSpacing="0.16em" textAnchor="end" className="font-mono">
        48H SPRINT
      </text>

      <rect x="56" y="56" width="528" height="308" fill={SURFACE} stroke={LINE} />
      <rect x="56" y="56" width="528" height="28" fill={DEEP} stroke={LINE} />
      <circle cx="72" cy="70" r="3" fill={FAINT} />
      <circle cx="84" cy="70" r="3" fill={SLATE} />
      <circle cx="96" cy="70" r="3" fill={LIME} />
      <rect x="118" y="64" width="180" height="12" fill={DEEP} stroke={LINE} />
      <text x="126" y="73" fill={FAINT} fontSize="6" letterSpacing="0.1em" className="font-mono">
        nucleus.app // okr
      </text>

      <rect x="56" y="84" width="114" height="280" fill={DEEP} stroke={LINE} />
      <text x="70" y="110" fill={LIME} fontSize="7" letterSpacing="0.14em" className="font-mono">
        NUCLEUS
      </text>
      <rect x="70" y="124" width="86" height="1" fill={LINE} />
      {[
        { label: 'GOALS', y: 146, active: true },
        { label: 'CHECK-INS', y: 172, active: false },
        { label: 'TEAM', y: 198, active: false },
        { label: 'REPORTS', y: 224, active: false },
      ].map((item) => (
        <g key={item.label}>
          <rect x="70" y={item.y - 7} width="6" height="6" fill={item.active ? LIME : LINE} />
          <text x="82" y={item.y} fill={item.active ? LIME : FAINT} fontSize="6.5" letterSpacing="0.12em" className="font-mono">
            {item.label}
          </text>
        </g>
      ))}
      <rect x="70" y="248" width="86" height="1" fill={LINE} />
      <text x="70" y="340" fill={FAINT} fontSize="6" letterSpacing="0.12em" className="font-mono">
        ROLE // HR VIEW
      </text>

      <text x="190" y="112" fill={INK} fontSize="9" letterSpacing="0.1em" className="font-mono">
        Q3 // GOAL BOARD
      </text>
      <text x="190" y="128" fill={FAINT} fontSize="6" letterSpacing="0.12em" className="font-mono">
        EMPLOYEE + HR VIEW
      </text>

      {goals.map((goal) => (
        <g key={goal.title}>
          <rect x="190" y={goal.y} width="240" height="40" fill={DEEP} stroke={LINE} />
          <text x="200" y={goal.y + 14} fill={MUTED} fontSize="6" letterSpacing="0.08em" className="font-mono">
            {goal.title}
          </text>
          <text x="420" y={goal.y + 14} fill={goal.tone} fontSize="5.5" letterSpacing="0.1em" textAnchor="end" className="font-mono">
            {goal.status}
          </text>
          <rect x="200" y={goal.y + 27} width="220" height="4" fill={LINE} />
          <rect x="200" y={goal.y + 27} width={(220 * goal.progress) / 100} height="4" fill={goal.tone} />
        </g>
      ))}

      <rect x="448" y="148" width="116" height="144" fill={DEEP} stroke={LINE} />
      <text x="460" y="166" fill={FAINT} fontSize="6" letterSpacing="0.12em" className="font-mono">
        CHECK-IN
      </text>
      <circle cx="506" cy="216" r="28" fill="none" stroke={LINE} strokeWidth="7" />
      <circle cx="506" cy="216" r="28" fill="none" stroke={LIME} strokeWidth="7" strokeDasharray="123 176" transform="rotate(-90 506 216)" />
      <text x="506" y="220" fill={INK} fontSize="10" letterSpacing="0.08em" textAnchor="middle" className="font-mono">
        Q3
      </text>
      <rect x="464" y="262" width="84" height="16" fill="none" stroke={LIME} strokeOpacity="0.5" />
      <text x="506" y="273" fill={LIME} fontSize="5.5" letterSpacing="0.12em" textAnchor="middle" className="font-mono">
        APPROVED
      </text>

      <text x="190" y="336" fill={FAINT} fontSize="6" letterSpacing="0.12em" className="font-mono">
        FASTAPI // SUPABASE // REACT 19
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