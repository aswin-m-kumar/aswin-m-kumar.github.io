import { polygonPoints } from '../../utils/svgHelpers.js'

const LIME = '#B5D96A'
const SLATE = '#8A9CBA'
const INK = '#F3F4F1'
const MUTED = '#A4ACA1'
const FAINT = '#737B72'
const LINE = '#303A30'
const DEEP = '#0A0B0A'
const SURFACE = '#171B17'

const requirementRows = [
  { width: 104, tone: LIME },
  { width: 86, tone: LIME },
  { width: 96, tone: SLATE },
  { width: 74, tone: LIME },
  { width: 90, tone: SLATE },
]
const resumeRows = [
  { width: 96, tone: LIME },
  { width: 108, tone: SLATE },
  { width: 78, tone: LIME },
  { width: 100, tone: LIME },
  { width: 84, tone: SLATE },
]

export default function SemanticMatch({ uid }) {
  return (
    <svg viewBox="0 0 640 420" className="h-auto w-full" focusable="false">
      <Grid uid={uid} />

      <text x="36" y="72" fill={FAINT} fontSize="7.5" letterSpacing="0.16em" className="font-mono">
        INPUT DOCUMENT
      </text>
      <text x="604" y="72" fill={FAINT} fontSize="7.5" letterSpacing="0.16em" textAnchor="end" className="font-mono">
        CANDIDATE PROFILE
      </text>

      <rect x="36" y="86" width="154" height="250" fill={SURFACE} stroke={LINE} />
      <rect x="36" y="86" width="154" height="26" fill={DEEP} stroke={LINE} />
      <text x="48" y="103" fill={LIME} fontSize="7" letterSpacing="0.14em" className="font-mono">
        JOB REQUIREMENT
      </text>
      {requirementRows.map((row, index) => {
        const y = 136 + index * 30
        return (
          <g key={index}>
            <rect x="48" y={y - 8} width="8" height="8" fill={row.tone} />
            <rect x="64" y={y - 4} width={row.width} height="5" fill={LINE} />
            <rect x="64" y={y + 7} width={row.width - 22} height="3" fill={LINE} opacity="0.55" />
          </g>
        )
      })}

      <rect x="450" y="86" width="154" height="250" fill={SURFACE} stroke={LINE} />
      <rect x="450" y="86" width="154" height="26" fill={DEEP} stroke={LINE} />
      <text x="462" y="103" fill={LIME} fontSize="7" letterSpacing="0.14em" className="font-mono">
        RESUME EVIDENCE
      </text>
      {resumeRows.map((row, index) => {
        const y = 136 + index * 30
        return (
          <g key={index}>
            <rect x="462" y={y - 8} width="8" height="8" fill={row.tone} />
            <rect x="478" y={y - 4} width={row.width} height="5" fill={LINE} />
            <rect x="478" y={y + 7} width={row.width - 26} height="3" fill={LINE} opacity="0.55" />
          </g>
        )
      })}

      {[0, 1, 2, 3, 4].map((index) => {
        const y = 150 + index * 26
        return (
          <g key={index}>
            <circle cx="248" cy={y} r="3" fill={index % 2 === 0 ? LIME : SLATE} />
            <circle cx="392" cy={y} r="3" fill={index % 2 === 0 ? SLATE : LIME} />
            <path
              d={`M248 ${y} C270 ${y} 270 ${196 - index * 8} 280 ${196 - index * 8}`}
              fill="none"
              stroke={LINE}
              strokeDasharray="2 4"
            />
            <path
              d={`M392 ${y} C370 ${y} 370 ${196 - index * 8} 360 ${196 - index * 8}`}
              fill="none"
              stroke={LINE}
              strokeDasharray="2 4"
            />
          </g>
        )
      })}

      <polygon points={polygonPoints(6, 46, 320, 196)} fill={SURFACE} stroke={SLATE} strokeOpacity="0.8" />
      <polygon points={polygonPoints(6, 34, 320, 196)} fill="none" stroke={LIME} strokeOpacity="0.45" strokeDasharray="4 4" />
      <text x="320" y="192" fill={INK} fontSize="9" letterSpacing="0.1em" textAnchor="middle" className="font-mono">
        MINILM
      </text>
      <text x="320" y="205" fill={FAINT} fontSize="6" letterSpacing="0.12em" textAnchor="middle" className="font-mono">
        EMBEDDING
      </text>
      <text x="320" y="264" fill={FAINT} fontSize="6.5" letterSpacing="0.14em" textAnchor="middle" className="font-mono">
        COSINE SIMILARITY
      </text>

      <path d="M190 150 C224 150 240 174 274 174" fill="none" stroke={LIME} strokeOpacity="0.5" strokeDasharray="3 5" />
      <path d="M190 266 C224 266 240 218 274 218" fill="none" stroke={SLATE} strokeOpacity="0.5" strokeDasharray="3 5" />
      <path d="M450 150 C416 150 400 174 366 174" fill="none" stroke={SLATE} strokeOpacity="0.5" strokeDasharray="3 5" />
      <path d="M450 266 C416 266 400 218 366 218" fill="none" stroke={LIME} strokeOpacity="0.5" strokeDasharray="3 5" />

      <rect x="176" y="326" width="288" height="62" fill={SURFACE} stroke={LINE} />
      <text x="188" y="345" fill={LIME} fontSize="7" letterSpacing="0.14em" className="font-mono">
        WEIGHTED SCORE
      </text>
      <text x="452" y="345" fill={FAINT} fontSize="6.5" letterSpacing="0.12em" textAnchor="end" className="font-mono">
        50 / 20 / 15 / 15
      </text>
      <rect x="188" y="354" width="132" height="8" fill={LIME} />
      <rect x="321" y="354" width="53" height="8" fill={SLATE} />
      <rect x="375" y="354" width="39" height="8" fill={MUTED} />
      <rect x="415" y="354" width="37" height="8" fill={FAINT} />
      <text x="188" y="378" fill={FAINT} fontSize="6" letterSpacing="0.12em" className="font-mono">
        REQ
      </text>
      <text x="321" y="378" fill={FAINT} fontSize="6" letterSpacing="0.12em" className="font-mono">
        PREF
      </text>
      <text x="375" y="378" fill={FAINT} fontSize="6" letterSpacing="0.12em" className="font-mono">
        EVID
      </text>
      <text x="415" y="378" fill={FAINT} fontSize="6" letterSpacing="0.12em" className="font-mono">
        ELIG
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