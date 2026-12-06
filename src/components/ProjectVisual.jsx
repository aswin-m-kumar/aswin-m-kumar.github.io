import { useId } from 'react'

const LIME = '#B5D96A'
const SLATE = '#8A9CBA'
const INK = '#F3F4F1'
const MUTED = '#A4ACA1'
const FAINT = '#737B72'
const LINE = '#303A30'
const DEEP = '#0A0B0A'
const SURFACE = '#171B17'

function Grid({ uid }) {
  return (
    <>
      <defs>
        <pattern
          id={`project-grid-${uid}`}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke={LINE}
            strokeOpacity="0.65"
            strokeWidth="0.5"
          />
        </pattern>
      </defs>
      <rect
        width="640"
        height="420"
        fill={`url(#project-grid-${uid})`}
        opacity="0.3"
      />
    </>
  )
}

function Flow({ d, color = LIME, width = 1.3 }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeDasharray="4 6"
      className="animate-flow"
    />
  )
}

function polygonPoints(sides, radius, centerX, centerY, rotation = -Math.PI / 2) {
  return Array.from({ length: sides }, (_, index) => {
    const angle = rotation + (index * Math.PI * 2) / sides

    return `${centerX + Math.cos(angle) * radius},${centerY + Math.sin(angle) * radius}`
  }).join(' ')
}

function MarinePower({ uid }) {
  const sinePath =
    'M356 336 q13.5 -24 27 0 t27 0 t27 0 t27 0 t27 0 t27 0 t27 0 t27 0 t27 0'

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

      <rect
        x="32"
        y="88"
        width="134"
        height="72"
        fill={SURFACE}
        stroke={LINE}
      />
      <rect x="40" y="96" width="6" height="6" fill={LIME} />
      <text
        x="52"
        y="103"
        fill={LIME}
        fontSize="7"
        letterSpacing="0.16em"
        className="font-mono"
      >
        PEM // 01
      </text>
      <text
        x="44"
        y="126"
        fill={INK}
        fontSize="11"
        letterSpacing="0.08em"
        className="font-mono"
      >
        FUEL CELL
      </text>
      <text
        x="44"
        y="144"
        fill={FAINT}
        fontSize="6.5"
        letterSpacing="0.12em"
        className="font-mono"
      >
        H₂ ENERGY SOURCE
      </text>

      <rect
        x="32"
        y="246"
        width="134"
        height="72"
        fill={SURFACE}
        stroke={LINE}
      />
      <rect x="40" y="254" width="6" height="6" fill={SLATE} />
      <text
        x="52"
        y="261"
        fill={SLATE}
        fontSize="7"
        letterSpacing="0.16em"
        className="font-mono"
      >
        SC // 02
      </text>
      <text
        x="44"
        y="284"
        fill={INK}
        fontSize="11"
        letterSpacing="0.08em"
        className="font-mono"
      >
        SUPERCAP
      </text>
      <text
        x="44"
        y="302"
        fill={FAINT}
        fontSize="6.5"
        letterSpacing="0.12em"
        className="font-mono"
      >
        POWER BUFFER BANK
      </text>

      <rect
        x="190"
        y="102"
        width="70"
        height="44"
        fill={DEEP}
        stroke={LINE}
      />
      <text
        x="225"
        y="122"
        fill={MUTED}
        fontSize="7"
        letterSpacing="0.12em"
        textAnchor="middle"
        className="font-mono"
      >
        BOOST
      </text>
      <text
        x="225"
        y="135"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.1em"
        textAnchor="middle"
        className="font-mono"
      >
        DC-DC
      </text>

      <rect
        x="190"
        y="260"
        width="70"
        height="44"
        fill={DEEP}
        stroke={LINE}
      />
      <text
        x="225"
        y="280"
        fill={MUTED}
        fontSize="7"
        letterSpacing="0.12em"
        textAnchor="middle"
        className="font-mono"
      >
        BIDIR
      </text>
      <text
        x="225"
        y="293"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.1em"
        textAnchor="middle"
        className="font-mono"
      >
        DC-DC
      </text>

      <line
        x1="306"
        y1="80"
        x2="306"
        y2="344"
        stroke={SLATE}
        strokeOpacity="0.55"
        strokeWidth="2"
      />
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

      <rect
        x="356"
        y="154"
        width="98"
        height="102"
        fill={SURFACE}
        stroke={SLATE}
        strokeOpacity="0.7"
      />
      <text
        x="405"
        y="190"
        fill={INK}
        fontSize="14"
        letterSpacing="0.06em"
        textAnchor="middle"
        className="font-mono"
      >
        7L
      </text>
      <text
        x="405"
        y="207"
        fill={LIME}
        fontSize="9"
        letterSpacing="0.14em"
        textAnchor="middle"
        className="font-mono"
      >
        CHB
      </text>
      <text
        x="405"
        y="224"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.12em"
        textAnchor="middle"
        className="font-mono"
      >
        INVERTER
      </text>
      {[368, 392, 416, 440].map((x) => (
        <rect
          key={x}
          x={x}
          y="238"
          width="10"
          height="8"
          fill="none"
          stroke={LINE}
        />
      ))}

      <circle
        cx="512"
        cy="205"
        r="40"
        fill={DEEP}
        stroke={LIME}
        strokeOpacity="0.8"
      />
      <circle cx="512" cy="205" r="28" fill="none" stroke={LINE} />
      <text
        x="512"
        y="212"
        fill={INK}
        fontSize="18"
        letterSpacing="0.04em"
        textAnchor="middle"
        className="font-mono"
      >
        M
      </text>
      <text
        x="512"
        y="264"
        fill={MUTED}
        fontSize="7"
        letterSpacing="0.14em"
        textAnchor="middle"
        className="font-mono"
      >
        PMSM
      </text>
      <text
        x="512"
        y="276"
        fill={LIME}
        fontSize="6"
        letterSpacing="0.12em"
        textAnchor="middle"
        className="font-mono"
      >
        FIELD-ORIENTED CONTROL
      </text>

      <circle cx="598" cy="205" r="5" fill={LIME} />
      <line
        x1="598"
        y1="200"
        x2="598"
        y2="172"
        stroke={LIME}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="598"
        y1="210"
        x2="598"
        y2="238"
        stroke={LIME}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="593"
        y1="205"
        x2="565"
        y2="205"
        stroke={LIME}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="603"
        y1="205"
        x2="631"
        y2="205"
        stroke={LIME}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <text
        x="598"
        y="264"
        fill={MUTED}
        fontSize="7"
        letterSpacing="0.14em"
        textAnchor="middle"
        className="font-mono"
      >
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

      <path
        d={sinePath}
        fill="none"
        stroke={SLATE}
        strokeOpacity="0.7"
        strokeWidth="1.3"
      />
      <text
        x="356"
        y="368"
        fill={FAINT}
        fontSize="6.5"
        letterSpacing="0.14em"
        className="font-mono"
      >
        AC OUTPUT // MODULATED
      </text>

      <circle cx="166" cy="124" r="2.5" fill={LIME} className="animate-pulse-dot" />
      <circle cx="166" cy="282" r="2.5" fill={SLATE} className="animate-pulse-dot" />
      <circle cx="598" cy="205" r="2.5" fill={LIME} className="animate-pulse-dot" />
    </svg>
  )
}

function SemanticMatch({ uid }) {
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

  return (
    <svg viewBox="0 0 640 420" className="h-auto w-full" focusable="false">
      <Grid uid={uid} />

      <text
        x="36"
        y="72"
        fill={FAINT}
        fontSize="7.5"
        letterSpacing="0.16em"
        className="font-mono"
      >
        INPUT DOCUMENT
      </text>
      <text
        x="604"
        y="72"
        fill={FAINT}
        fontSize="7.5"
        letterSpacing="0.16em"
        textAnchor="end"
        className="font-mono"
      >
        CANDIDATE PROFILE
      </text>

      <rect
        x="36"
        y="86"
        width="154"
        height="250"
        fill={SURFACE}
        stroke={LINE}
      />
      <rect
        x="36"
        y="86"
        width="154"
        height="26"
        fill={DEEP}
        stroke={LINE}
      />
      <text
        x="48"
        y="103"
        fill={LIME}
        fontSize="7"
        letterSpacing="0.14em"
        className="font-mono"
      >
        JOB REQUIREMENT
      </text>
      {requirementRows.map((row, index) => {
        const y = 136 + index * 30

        return (
          <g key={index}>
            <rect x="48" y={y - 8} width="8" height="8" fill={row.tone} />
            <rect
              x="64"
              y={y - 4}
              width={row.width}
              height="5"
              fill={LINE}
            />
            <rect
              x="64"
              y={y + 7}
              width={row.width - 22}
              height="3"
              fill={LINE}
              opacity="0.55"
            />
          </g>
        )
      })}

      <rect
        x="450"
        y="86"
        width="154"
        height="250"
        fill={SURFACE}
        stroke={LINE}
      />
      <rect
        x="450"
        y="86"
        width="154"
        height="26"
        fill={DEEP}
        stroke={LINE}
      />
      <text
        x="462"
        y="103"
        fill={LIME}
        fontSize="7"
        letterSpacing="0.14em"
        className="font-mono"
      >
        RESUME EVIDENCE
      </text>
      {resumeRows.map((row, index) => {
        const y = 136 + index * 30

        return (
          <g key={index}>
            <rect x="462" y={y - 8} width="8" height="8" fill={row.tone} />
            <rect
              x="478"
              y={y - 4}
              width={row.width}
              height="5"
              fill={LINE}
            />
            <rect
              x="478"
              y={y + 7}
              width={row.width - 26}
              height="3"
              fill={LINE}
              opacity="0.55"
            />
          </g>
        )
      })}

      {[0, 1, 2, 3, 4].map((index) => {
        const y = 150 + index * 26

        return (
          <g key={index}>
            <circle
              cx="248"
              cy={y}
              r="3"
              fill={index % 2 === 0 ? LIME : SLATE}
            />
            <circle
              cx="392"
              cy={y}
              r="3"
              fill={index % 2 === 0 ? SLATE : LIME}
            />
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

      <polygon
        points={polygonPoints(6, 46, 320, 196)}
        fill={SURFACE}
        stroke={SLATE}
        strokeOpacity="0.8"
      />
      <polygon
        points={polygonPoints(6, 34, 320, 196)}
        fill="none"
        stroke={LIME}
        strokeOpacity="0.45"
        strokeDasharray="4 4"
      />
      <text
        x="320"
        y="192"
        fill={INK}
        fontSize="9"
        letterSpacing="0.1em"
        textAnchor="middle"
        className="font-mono"
      >
        MINILM
      </text>
      <text
        x="320"
        y="205"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.12em"
        textAnchor="middle"
        className="font-mono"
      >
        EMBEDDING
      </text>
      <text
        x="320"
        y="264"
        fill={FAINT}
        fontSize="6.5"
        letterSpacing="0.14em"
        textAnchor="middle"
        className="font-mono"
      >
        COSINE SIMILARITY
      </text>

      <path
        d="M190 150 C224 150 240 174 274 174"
        fill="none"
        stroke={LIME}
        strokeOpacity="0.5"
        strokeDasharray="3 5"
      />
      <path
        d="M190 266 C224 266 240 218 274 218"
        fill="none"
        stroke={SLATE}
        strokeOpacity="0.5"
        strokeDasharray="3 5"
      />
      <path
        d="M450 150 C416 150 400 174 366 174"
        fill="none"
        stroke={SLATE}
        strokeOpacity="0.5"
        strokeDasharray="3 5"
      />
      <path
        d="M450 266 C416 266 400 218 366 218"
        fill="none"
        stroke={LIME}
        strokeOpacity="0.5"
        strokeDasharray="3 5"
      />

      <rect
        x="176"
        y="326"
        width="288"
        height="62"
        fill={SURFACE}
        stroke={LINE}
      />
      <text
        x="188"
        y="345"
        fill={LIME}
        fontSize="7"
        letterSpacing="0.14em"
        className="font-mono"
      >
        WEIGHTED SCORE
      </text>
      <text
        x="452"
        y="345"
        fill={FAINT}
        fontSize="6.5"
        letterSpacing="0.12em"
        textAnchor="end"
        className="font-mono"
      >
        50 / 20 / 15 / 15
      </text>
      <rect x="188" y="354" width="132" height="8" fill={LIME} />
      <rect x="321" y="354" width="53" height="8" fill={SLATE} />
      <rect x="375" y="354" width="39" height="8" fill={MUTED} />
      <rect x="415" y="354" width="37" height="8" fill={FAINT} />
      <text
        x="188"
        y="378"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.12em"
        className="font-mono"
      >
        REQ
      </text>
      <text
        x="321"
        y="378"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.12em"
        className="font-mono"
      >
        PREF
      </text>
      <text
        x="375"
        y="378"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.12em"
        className="font-mono"
      >
        EVID
      </text>
      <text
        x="415"
        y="378"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.12em"
        className="font-mono"
      >
        ELIG
      </text>
    </svg>
  )
}

function AutomationPipeline({ uid }) {
  const stages = [
    { x: 210, code: '01', label: 'SAFE FETCH', tone: LIME },
    { x: 330, code: '02', label: 'NORMALIZE', tone: SLATE },
    { x: 450, code: '03', label: 'LLAMA 3.1', tone: LIME },
    { x: 560, code: '04', label: 'TEMPLATES', tone: SLATE },
  ]

  return (
    <svg viewBox="0 0 640 420" className="h-auto w-full" focusable="false">
      <Grid uid={uid} />

      <text
        x="32"
        y="60"
        fill={FAINT}
        fontSize="7.5"
        letterSpacing="0.16em"
        className="font-mono"
      >
        RAW NOTICE
      </text>
      <text
        x="608"
        y="60"
        fill={FAINT}
        fontSize="7.5"
        letterSpacing="0.16em"
        textAnchor="end"
        className="font-mono"
      >
        CHANNEL OUTPUT
      </text>

      <rect
        x="32"
        y="78"
        width="118"
        height="82"
        fill={SURFACE}
        stroke={LINE}
      />
      <rect x="42" y="90" width="46" height="5" fill={LIME} />
      <rect x="42" y="103" width="88" height="3" fill={LINE} />
      <rect x="42" y="112" width="76" height="3" fill={LINE} />
      <rect x="42" y="121" width="92" height="3" fill={LINE} />
      <rect x="42" y="130" width="64" height="3" fill={LINE} />
      <rect x="42" y="139" width="82" height="3" fill={LINE} />
      <text
        x="91"
        y="176"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.12em"
        textAnchor="middle"
        className="font-mono"
      >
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
        <Flow
          key={stage.code}
          d={`M${stage.x + 22} 210 H${stages[index + 1].x - 22}`}
          color={index % 2 === 0 ? LIME : SLATE}
        />
      ))}

      <rect
        x="170"
        y="160"
        width="80"
        height="100"
        fill="none"
        stroke={LIME}
        strokeOpacity="0.4"
        strokeDasharray="4 4"
      />
      <text
        x="210"
        y="278"
        fill={LIME}
        fontSize="6"
        letterSpacing="0.12em"
        textAnchor="middle"
        className="font-mono"
      >
        SSRF GUARD
      </text>
      <text
        x="210"
        y="288"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.12em"
        textAnchor="middle"
        className="font-mono"
      >
        RATE LIMIT
      </text>

      {stages.map((stage) => (
        <g key={stage.code}>
          <circle
            cx={stage.x}
            cy="210"
            r="22"
            fill={DEEP}
            stroke={stage.tone}
            strokeOpacity="0.8"
          />
          <text
            x={stage.x}
            y="214"
            fill={stage.tone}
            fontSize="8"
            letterSpacing="0.08em"
            textAnchor="middle"
            className="font-mono"
          >
            {stage.code}
          </text>
          <text
            x={stage.x}
            y="250"
            fill={MUTED}
            fontSize="6.5"
            letterSpacing="0.12em"
            textAnchor="middle"
            className="font-mono"
          >
            {stage.label}
          </text>
        </g>
      ))}

      <path
        d="M560 232 V292 H459 V316"
        fill="none"
        stroke={LINE}
      />
      <path
        d="M560 292 H559 V316"
        fill="none"
        stroke={LINE}
      />
      <rect
        x="418"
        y="316"
        width="82"
        height="34"
        fill={SURFACE}
        stroke={LIME}
        strokeOpacity="0.6"
      />
      <circle cx="431" cy="333" r="3" fill={LIME} className="animate-pulse-dot" />
      <text
        x="442"
        y="337"
        fill={MUTED}
        fontSize="6.5"
        letterSpacing="0.12em"
        className="font-mono"
      >
        INSTAGRAM
      </text>
      <rect
        x="518"
        y="316"
        width="82"
        height="34"
        fill={SURFACE}
        stroke={SLATE}
        strokeOpacity="0.6"
      />
      <circle cx="531" cy="333" r="3" fill={SLATE} className="animate-pulse-dot" />
      <text
        x="542"
        y="337"
        fill={MUTED}
        fontSize="6.5"
        letterSpacing="0.12em"
        className="font-mono"
      >
        WHATSAPP
      </text>

      <text
        x="450"
        y="376"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.12em"
        textAnchor="middle"
        className="font-mono"
      >
        STRUCTURED SCHEMA // CHANNEL RENDER
      </text>
    </svg>
  )
}

function OfflineApp({ uid }) {
  return (
    <svg viewBox="0 0 640 420" className="h-auto w-full" focusable="false">
      <Grid uid={uid} />

      <text
        x="32"
        y="52"
        fill={FAINT}
        fontSize="7.5"
        letterSpacing="0.16em"
        className="font-mono"
      >
        ON-DEVICE
      </text>
      <text
        x="608"
        y="52"
        fill={FAINT}
        fontSize="7.5"
        letterSpacing="0.16em"
        textAnchor="end"
        className="font-mono"
      >
        NO CLOUD
      </text>

      <rect
        x="248"
        y="52"
        width="144"
        height="316"
        rx="16"
        fill={SURFACE}
        stroke={LINE}
      />
      <rect
        x="258"
        y="68"
        width="124"
        height="284"
        rx="8"
        fill={DEEP}
        stroke={LINE}
      />
      <rect x="300" y="58" width="40" height="5" rx="2.5" fill={LINE} />

      <text
        x="270"
        y="90"
        fill={INK}
        fontSize="7"
        letterSpacing="0.14em"
        className="font-mono"
      >
        POCKET LENS
      </text>
      <circle cx="368" cy="86" r="3" fill={LIME} className="animate-pulse-dot" />

      <circle
        cx="320"
        cy="152"
        r="34"
        fill="none"
        stroke={LINE}
        strokeWidth="9"
      />
      <circle
        cx="320"
        cy="152"
        r="34"
        fill="none"
        stroke={LIME}
        strokeWidth="9"
        strokeDasharray="80 134"
        transform="rotate(-90 320 152)"
      />
      <circle
        cx="320"
        cy="152"
        r="34"
        fill="none"
        stroke={SLATE}
        strokeWidth="9"
        strokeDasharray="56 158"
        strokeDashoffset="-80"
        transform="rotate(-90 320 152)"
      />
      <circle
        cx="320"
        cy="152"
        r="34"
        fill="none"
        stroke={FAINT}
        strokeWidth="9"
        strokeDasharray="46 168"
        strokeDashoffset="-136"
        transform="rotate(-90 320 152)"
      />
      <text
        x="320"
        y="150"
        fill={INK}
        fontSize="8"
        letterSpacing="0.1em"
        textAnchor="middle"
        className="font-mono"
      >
        LOCAL
      </text>
      <text
        x="320"
        y="162"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.12em"
        textAnchor="middle"
        className="font-mono"
      >
        ISAR DB
      </text>

      {[
        { y: 212, width: 72, tone: LIME },
        { y: 236, width: 50, tone: SLATE },
        { y: 260, width: 34, tone: FAINT },
      ].map((row) => (
        <g key={row.y}>
          <rect
            x="272"
            y={row.y}
            width="12"
            height="12"
            fill="none"
            stroke={LINE}
          />
          <rect x="272" y={row.y} width="12" height="12" fill={row.tone} opacity="0.35" />
          <rect
            x="292"
            y={row.y + 2}
            width="72"
            height="4"
            fill={LINE}
          />
          <rect
            x="292"
            y={row.y + 9}
            width={row.width}
            height="3"
            fill={row.tone}
            opacity="0.7"
          />
        </g>
      ))}

      <rect
        x="270"
        y="294"
        width="100"
        height="30"
        fill="none"
        stroke={LIME}
        strokeOpacity="0.5"
      />
      <text
        x="320"
        y="312"
        fill={LIME}
        fontSize="6.5"
        letterSpacing="0.12em"
        textAnchor="middle"
        className="font-mono"
      >
        + ADD EXPENSE
      </text>

      <rect
        x="30"
        y="106"
        width="148"
        height="34"
        fill={SURFACE}
        stroke={LINE}
      />
      <text
        x="42"
        y="127"
        fill={MUTED}
        fontSize="6.5"
        letterSpacing="0.12em"
        className="font-mono"
      >
        OFFLINE-FIRST
      </text>
      <line
        x1="178"
        y1="123"
        x2="248"
        y2="123"
        stroke={LINE}
        strokeDasharray="3 4"
      />

      <rect
        x="30"
        y="190"
        width="148"
        height="34"
        fill={SURFACE}
        stroke={LINE}
      />
      <text
        x="42"
        y="211"
        fill={MUTED}
        fontSize="6.5"
        letterSpacing="0.12em"
        className="font-mono"
      >
        RIVERPOD STATE
      </text>
      <line
        x1="178"
        y1="207"
        x2="248"
        y2="207"
        stroke={LINE}
        strokeDasharray="3 4"
      />

      <rect
        x="30"
        y="274"
        width="148"
        height="34"
        fill={SURFACE}
        stroke={LINE}
      />
      <text
        x="42"
        y="295"
        fill={MUTED}
        fontSize="6.5"
        letterSpacing="0.12em"
        className="font-mono"
      >
        ISAR LOCAL DB
      </text>
      <line
        x1="178"
        y1="291"
        x2="248"
        y2="291"
        stroke={LINE}
        strokeDasharray="3 4"
      />

      <rect
        x="462"
        y="106"
        width="148"
        height="34"
        fill={SURFACE}
        stroke={LINE}
      />
      <text
        x="474"
        y="127"
        fill={MUTED}
        fontSize="6.5"
        letterSpacing="0.12em"
        className="font-mono"
      >
        NO CLOUD SYNC
      </text>
      <line
        x1="392"
        y1="123"
        x2="462"
        y2="123"
        stroke={LINE}
        strokeDasharray="3 4"
      />

      <rect
        x="462"
        y="190"
        width="148"
        height="34"
        fill={SURFACE}
        stroke={LINE}
      />
      <text
        x="474"
        y="211"
        fill={MUTED}
        fontSize="6.5"
        letterSpacing="0.12em"
        className="font-mono"
      >
        ANALYTICS // fl_chart
      </text>
      <line
        x1="392"
        y1="207"
        x2="462"
        y2="207"
        stroke={LINE}
        strokeDasharray="3 4"
      />

      <rect
        x="462"
        y="274"
        width="148"
        height="34"
        fill={SURFACE}
        stroke={LINE}
      />
      <text
        x="474"
        y="295"
        fill={LIME}
        fontSize="6.5"
        letterSpacing="0.12em"
        className="font-mono"
      >
        AI INSIGHTS // WIP
      </text>
      <line
        x1="392"
        y1="291"
        x2="462"
        y2="291"
        stroke={LINE}
        strokeDasharray="3 4"
      />

      <text
        x="320"
        y="390"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.14em"
        textAnchor="middle"
        className="font-mono"
      >
        PRIVATE BY ARCHITECTURE
      </text>
    </svg>
  )
}

function OkrDashboard({ uid }) {
  const goals = [
    {
      y: 148,
      title: 'OBJ_01 · SHIP CORE FLOW',
      status: 'ON TRACK',
      tone: LIME,
      progress: 70,
    },
    {
      y: 200,
      title: 'OBJ_02 · QUARTERLY CHECK-IN',
      status: 'PENDING',
      tone: SLATE,
      progress: 45,
    },
    {
      y: 252,
      title: 'OBJ_03 · HR VISIBILITY',
      status: 'APPROVED',
      tone: LIME,
      progress: 88,
    },
  ]

  return (
    <svg viewBox="0 0 640 420" className="h-auto w-full" focusable="false">
      <Grid uid={uid} />

      <text
        x="56"
        y="42"
        fill={FAINT}
        fontSize="7.5"
        letterSpacing="0.16em"
        className="font-mono"
      >
        ENTERPRISE WEB
      </text>
      <text
        x="584"
        y="42"
        fill={FAINT}
        fontSize="7.5"
        letterSpacing="0.16em"
        textAnchor="end"
        className="font-mono"
      >
        48H SPRINT
      </text>

      <rect
        x="56"
        y="56"
        width="528"
        height="308"
        fill={SURFACE}
        stroke={LINE}
      />
      <rect
        x="56"
        y="56"
        width="528"
        height="28"
        fill={DEEP}
        stroke={LINE}
      />
      <circle cx="72" cy="70" r="3" fill={FAINT} />
      <circle cx="84" cy="70" r="3" fill={SLATE} />
      <circle cx="96" cy="70" r="3" fill={LIME} />
      <rect x="118" y="64" width="180" height="12" fill={DEEP} stroke={LINE} />
      <text
        x="126"
        y="73"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.1em"
        className="font-mono"
      >
        nucleus.app // okr
      </text>

      <rect
        x="56"
        y="84"
        width="114"
        height="280"
        fill={DEEP}
        stroke={LINE}
      />
      <text
        x="70"
        y="110"
        fill={LIME}
        fontSize="7"
        letterSpacing="0.14em"
        className="font-mono"
      >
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
          <rect
            x="70"
            y={item.y - 7}
            width="6"
            height="6"
            fill={item.active ? LIME : LINE}
          />
          <text
            x="82"
            y={item.y}
            fill={item.active ? LIME : FAINT}
            fontSize="6.5"
            letterSpacing="0.12em"
            className="font-mono"
          >
            {item.label}
          </text>
        </g>
      ))}
      <rect x="70" y="248" width="86" height="1" fill={LINE} />
      <text
        x="70"
        y="340"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.12em"
        className="font-mono"
      >
        ROLE // HR VIEW
      </text>

      <text
        x="190"
        y="112"
        fill={INK}
        fontSize="9"
        letterSpacing="0.1em"
        className="font-mono"
      >
        Q3 // GOAL BOARD
      </text>
      <text
        x="190"
        y="128"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.12em"
        className="font-mono"
      >
        EMPLOYEE + HR VIEW
      </text>

      {goals.map((goal) => (
        <g key={goal.title}>
          <rect
            x="190"
            y={goal.y}
            width="240"
            height="40"
            fill={DEEP}
            stroke={LINE}
          />
          <text
            x="200"
            y={goal.y + 14}
            fill={MUTED}
            fontSize="6"
            letterSpacing="0.08em"
            className="font-mono"
          >
            {goal.title}
          </text>
          <text
            x="420"
            y={goal.y + 14}
            fill={goal.tone}
            fontSize="5.5"
            letterSpacing="0.1em"
            textAnchor="end"
            className="font-mono"
          >
            {goal.status}
          </text>
          <rect
            x="200"
            y={goal.y + 27}
            width="220"
            height="4"
            fill={LINE}
          />
          <rect
            x="200"
            y={goal.y + 27}
            width={(220 * goal.progress) / 100}
            height="4"
            fill={goal.tone}
          />
        </g>
      ))}

      <rect
        x="448"
        y="148"
        width="116"
        height="144"
        fill={DEEP}
        stroke={LINE}
      />
      <text
        x="460"
        y="166"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.12em"
        className="font-mono"
      >
        CHECK-IN
      </text>
      <circle
        cx="506"
        cy="216"
        r="28"
        fill="none"
        stroke={LINE}
        strokeWidth="7"
      />
      <circle
        cx="506"
        cy="216"
        r="28"
        fill="none"
        stroke={LIME}
        strokeWidth="7"
        strokeDasharray="123 176"
        transform="rotate(-90 506 216)"
      />
      <text
        x="506"
        y="220"
        fill={INK}
        fontSize="10"
        letterSpacing="0.08em"
        textAnchor="middle"
        className="font-mono"
      >
        Q3
      </text>
      <rect
        x="464"
        y="262"
        width="84"
        height="16"
        fill="none"
        stroke={LIME}
        strokeOpacity="0.5"
      />
      <text
        x="506"
        y="273"
        fill={LIME}
        fontSize="5.5"
        letterSpacing="0.12em"
        textAnchor="middle"
        className="font-mono"
      >
        APPROVED
      </text>

      <text
        x="190"
        y="336"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.12em"
        className="font-mono"
      >
        FASTAPI // SUPABASE // REACT 19
      </text>
    </svg>
  )
}

function WasteVision({ uid }) {
  return (
    <svg viewBox="0 0 640 420" className="h-auto w-full" focusable="false">
      <Grid uid={uid} />

      <text
        x="32"
        y="48"
        fill={FAINT}
        fontSize="7.5"
        letterSpacing="0.16em"
        className="font-mono"
      >
        VISION INPUT
      </text>
      <text
        x="404"
        y="48"
        fill={FAINT}
        fontSize="7.5"
        letterSpacing="0.16em"
        className="font-mono"
      >
        SEGREGATION
      </text>

      <rect
        x="32"
        y="64"
        width="340"
        height="280"
        fill={DEEP}
        stroke={LINE}
      />
      <path d="M36 80 V68 H48" fill="none" stroke={LIME} strokeWidth="1.4" />
      <path d="M368 80 V68 H356" fill="none" stroke={LIME} strokeWidth="1.4" />
      <path d="M36 328 V340 H48" fill="none" stroke={LIME} strokeWidth="1.4" />
      <path d="M368 328 V340 H356" fill="none" stroke={LIME} strokeWidth="1.4" />
      <text
        x="42"
        y="82"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.12em"
        className="font-mono"
      >
        CAM_01 // FRAME
      </text>

      <g className="animate-scan" style={{ transformBox: 'fill-box' }}>
        <line
          x1="40"
          y1="200"
          x2="364"
          y2="200"
          stroke={LIME}
          strokeOpacity="0.45"
          strokeDasharray="5 4"
        />
        <line
          x1="40"
          y1="200"
          x2="364"
          y2="200"
          stroke={LIME}
          strokeOpacity="0.15"
          strokeWidth="14"
        />
      </g>

      <g>
        <rect
          x="64"
          y="128"
          width="62"
          height="112"
          fill="none"
          stroke={LIME}
          strokeOpacity="0.7"
        />
        <rect x="64" y="118" width="52" height="12" fill={DEEP} />
        <text
          x="68"
          y="127"
          fill={LIME}
          fontSize="5.5"
          letterSpacing="0.1em"
          className="font-mono"
        >
          PLASTIC
        </text>
        <rect x="82" y="158" width="28" height="66" rx="7" fill="none" stroke={INK} />
        <rect x="90" y="146" width="12" height="12" rx="2" fill={SLATE} />
        <line x1="88" y1="180" x2="104" y2="180" stroke={LINE} />
      </g>

      <g>
        <rect
          x="160"
          y="156"
          width="58"
          height="84"
          fill="none"
          stroke={SLATE}
          strokeOpacity="0.75"
        />
        <rect x="160" y="146" width="42" height="12" fill={DEEP} />
        <text
          x="164"
          y="155"
          fill={SLATE}
          fontSize="5.5"
          letterSpacing="0.1em"
          className="font-mono"
        >
          METAL
        </text>
        <rect x="174" y="182" width="30" height="48" rx="4" fill="none" stroke={INK} />
        <ellipse cx="189" cy="182" rx="15" ry="5" fill="none" stroke={INK} />
        <ellipse cx="189" cy="230" rx="15" ry="5" fill="none" stroke={INK} />
      </g>

      <g>
        <rect
          x="252"
          y="132"
          width="74"
          height="96"
          fill="none"
          stroke={MUTED}
          strokeOpacity="0.7"
        />
        <rect x="252" y="122" width="40" height="12" fill={DEEP} />
        <text
          x="256"
          y="131"
          fill={MUTED}
          fontSize="5.5"
          letterSpacing="0.1em"
          className="font-mono"
        >
          PAPER
        </text>
        <path
          d="M274 158 L296 172 L288 202 L268 210 L258 186 Z"
          fill="none"
          stroke={INK}
        />
        <path d="M274 158 L282 182 L258 186" fill="none" stroke={LINE} />
      </g>

      <rect
        x="404"
        y="80"
        width="126"
        height="48"
        fill={SURFACE}
        stroke={LINE}
      />
      <text
        x="416"
        y="98"
        fill={SLATE}
        fontSize="6.5"
        letterSpacing="0.12em"
        className="font-mono"
      >
        CLASSIFIER
      </text>
      <rect x="416" y="106" width="70" height="4" fill={LINE} />
      <rect x="416" y="114" width="48" height="4" fill={LIME} />

      <path
        d="M467 128 V172"
        fill="none"
        stroke={SLATE}
        strokeDasharray="4 5"
        className="animate-flow"
      />

      <rect
        x="404"
        y="172"
        width="126"
        height="48"
        fill={SURFACE}
        stroke={LINE}
      />
      <text
        x="416"
        y="190"
        fill={LIME}
        fontSize="6.5"
        letterSpacing="0.12em"
        className="font-mono"
      >
        DECISION
      </text>
      <rect x="416" y="198" width="58" height="4" fill={LINE} />
      <rect x="416" y="206" width="86" height="4" fill={LINE} />

      <text
        x="467"
        y="248"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.12em"
        textAnchor="middle"
        className="font-mono"
      >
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
          <rect
            x={bin.x}
            y="292"
            width="64"
            height="40"
            fill={SURFACE}
            stroke={bin.tone}
            strokeOpacity="0.65"
          />
          <rect x={bin.x + 8} y="302" width="8" height="8" fill={bin.tone} />
          <text
            x={bin.x + 24}
            y="311"
            fill={MUTED}
            fontSize="6"
            letterSpacing="0.1em"
            className="font-mono"
          >
            {bin.label}
          </text>
          <rect
            x={bin.x + 8}
            y="320"
            width="48"
            height="3"
            fill={LINE}
          />
        </g>
      ))}

      <text
        x="608"
        y="390"
        fill={FAINT}
        fontSize="6"
        letterSpacing="0.14em"
        textAnchor="end"
        className="font-mono"
      >
        OPENCV // EMBEDDED ROUTING
      </text>
    </svg>
  )
}

const variants = {
  'marine-power': {
    code: 'PWR // MARINE',
    status: 'SCHEMATIC',
    Visual: MarinePower,
  },
  'semantic-match': {
    code: 'AI // SEMANTIC_MATCH',
    status: 'SCHEMATIC',
    Visual: SemanticMatch,
  },
  'automation-pipeline': {
    code: 'AUTO // PIPELINE',
    status: 'SCHEMATIC',
    Visual: AutomationPipeline,
  },
  'offline-app': {
    code: 'APP // OFFLINE_FIRST',
    status: 'SCHEMATIC',
    Visual: OfflineApp,
  },
  'okr-dashboard': {
    code: 'WEB // OKR_PORTAL',
    status: 'SCHEMATIC',
    Visual: OkrDashboard,
  },
  'waste-vision': {
    code: 'CV // WASTE_VISION',
    status: 'SCHEMATIC',
    Visual: WasteVision,
  },
}

export default function ProjectVisual({ variant, className = '' }) {
  const rawId = useId()
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '')
  const meta = variants[variant] ?? variants['marine-power']
  const Visual = meta.Visual

  return (
    <figure
      aria-hidden="true"
      className={`relative flex h-full w-full flex-col overflow-hidden border border-line bg-deep ${className}`}
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-3 py-2 font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
        <span className="truncate">{meta.code}</span>
        <span className="flex shrink-0 items-center gap-1.5">
          <span className="h-1 w-1 bg-lime" />
          {meta.status}
        </span>
      </div>
      <div className="flex flex-1 items-center justify-center p-2 sm:p-3">
        <Visual uid={uid} />
      </div>
    </figure>
  )
}
