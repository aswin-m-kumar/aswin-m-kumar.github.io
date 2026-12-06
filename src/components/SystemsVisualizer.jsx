import { useState } from 'react'
import { systemsNodes } from '../data/portfolioData.js'

const CENTER = 300
const NODE_RADIUS = 186
const LABEL_RADIUS = 224
const VIEWBOX_WIDTH = 600
const VIEWBOX_HEIGHT = 660

const nodes = systemsNodes.map((node) => {
  const radians = (node.angle * Math.PI) / 180
  const cos = Math.cos(radians)

  return {
    ...node,
    x: CENTER + Math.cos(radians) * NODE_RADIUS,
    y: CENTER + Math.sin(radians) * NODE_RADIUS,
    labelX: CENTER + Math.cos(radians) * LABEL_RADIUS,
    labelY: CENTER + Math.sin(radians) * LABEL_RADIUS,
    textAnchor: cos > 0.2 ? 'start' : cos < -0.2 ? 'end' : 'middle',
  }
})

const ticks = Array.from({ length: 32 }, (_, index) => {
  const angle = (index / 32) * Math.PI * 2
  const inner = 238
  const outer = 246

  return {
    x1: CENTER + Math.cos(angle) * inner,
    y1: CENTER + Math.sin(angle) * inner,
    x2: CENTER + Math.cos(angle) * outer,
    y2: CENTER + Math.sin(angle) * outer,
  }
})

function polygonPoints(sides, radius, rotation = -Math.PI / 2) {
  return Array.from({ length: sides }, (_, index) => {
    const angle = rotation + (index * Math.PI * 2) / sides

    return `${CENTER + Math.cos(angle) * radius},${CENTER + Math.sin(angle) * radius}`
  }).join(' ')
}

const octagonPoints = polygonPoints(8, 118)
const hexagonPoints = polygonPoints(6, 68)

export default function SystemsVisualizer() {
  const [activeId, setActiveId] = useState(systemsNodes[0].id)
  const activeNode = nodes.find((node) => node.id === activeId) ?? nodes[0]

  function activateNode(id) {
    setActiveId(id)
  }

  function handleNodeKeyDown(event, id) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      activateNode(id)
    }
  }

  return (
    <figure
      className="relative mx-auto w-full max-w-[500px] overflow-hidden border border-line bg-deep"
      aria-label="Interactive systems domain diagram"
    >
      <div className="flex items-center justify-between border-b border-line px-3 py-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
        <span>SYS_MAP // 04_NODES</span>
        <span>SCAN // CONTINUOUS</span>
      </div>

      <div className="relative">
        <svg
          viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
          className="h-auto w-full"
          role="group"
          aria-label="Four connected engineering domains. Hover or focus a node to inspect its telemetry."
        >
          <defs>
            <pattern
              id="systems-grid"
              width="30"
              height="30"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 30 0 L 0 0 0 30"
                fill="none"
                stroke="#303A30"
                strokeOpacity="0.45"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>

          <rect
            width={VIEWBOX_WIDTH}
            height={VIEWBOX_HEIGHT}
            fill="url(#systems-grid)"
            opacity="0.28"
            aria-hidden="true"
          />

          <g aria-hidden="true">
            <line
              x1="30"
              y1={CENTER}
              x2="570"
              y2={CENTER}
              stroke="#8A9CBA"
              strokeOpacity="0.16"
            />
            <line
              x1={CENTER}
              y1="30"
              x2={CENTER}
              y2="570"
              stroke="#8A9CBA"
              strokeOpacity="0.16"
            />

            <circle
              cx={CENTER}
              cy={CENTER}
              r="252"
              fill="none"
              stroke="#303A30"
              strokeDasharray="1 8"
            />
            <circle
              cx={CENTER}
              cy={CENTER}
              r="196"
              fill="none"
              stroke="#303A30"
            />
            <circle
              cx={CENTER}
              cy={CENTER}
              r="112"
              fill="none"
              stroke="#303A30"
              strokeDasharray="4 7"
            />
            <circle
              cx={CENTER}
              cy={CENTER}
              r="42"
              fill="none"
              stroke="#303A30"
            />

            <polygon
              points={octagonPoints}
              fill="none"
              stroke="#8A9CBA"
              strokeOpacity="0.38"
              strokeDasharray="5 8"
            />
            <polygon
              points={hexagonPoints}
              fill="none"
              stroke="#303A30"
            />

            <text
              x="24"
              y="52"
              fill="#737B72"
              fontSize="8"
              letterSpacing="0.16em"
              className="font-mono"
            >
              GRID // A
            </text>
            <text
              x="24"
              y="618"
              fill="#737B72"
              fontSize="8"
              letterSpacing="0.16em"
              className="font-mono"
            >
              ORIGIN // 0.00
            </text>
            <text
              x="576"
              y="52"
              fill="#737B72"
              fontSize="8"
              letterSpacing="0.16em"
              textAnchor="end"
              className="font-mono"
            >
              REV // 2.6.0
            </text>
          </g>

          <g
            className="animate-orbit"
            style={{
              transformBox: 'view-box',
              transformOrigin: `${CENTER}px ${CENTER}px`,
            }}
            aria-hidden="true"
          >
            <circle
              cx={CENTER}
              cy={CENTER}
              r="226"
              fill="none"
              stroke="#8A9CBA"
              strokeOpacity="0.24"
              strokeDasharray="3 10"
            />
            {ticks.map((tick, index) => (
              <line
                key={index}
                x1={tick.x1}
                y1={tick.y1}
                x2={tick.x2}
                y2={tick.y2}
                stroke="#303A30"
                strokeWidth="1"
              />
            ))}
          </g>

          <g
            className="animate-orbit-reverse"
            style={{
              transformBox: 'view-box',
              transformOrigin: `${CENTER}px ${CENTER}px`,
            }}
            aria-hidden="true"
          >
            <circle
              cx={CENTER}
              cy={CENTER}
              r="154"
              fill="none"
              stroke="#8A9CBA"
              strokeOpacity="0.22"
              strokeDasharray="7 12"
            />
          </g>

          <g aria-hidden="true">
            {nodes.map((node) => {
              const isActive = node.id === activeId

              return (
                <line
                  key={node.id}
                  x1={CENTER}
                  y1={CENTER}
                  x2={node.x}
                  y2={node.y}
                  stroke={isActive ? '#B5D96A' : '#303A30'}
                  strokeWidth={isActive ? '1.6' : '1'}
                  strokeDasharray={isActive ? undefined : '3 7'}
                  opacity={isActive ? '1' : '0.85'}
                />
              )
            })}
          </g>

          <g aria-hidden="true">
            <circle
              cx={CENTER}
              cy={CENTER}
              r="18"
              fill="#0A0B0A"
              stroke="#B5D96A"
              strokeWidth="1"
            />
            <circle cx={CENTER} cy={CENTER} r="4.5" fill="#B5D96A" />
            <text
              x={CENTER}
              y={CENTER + 36}
              textAnchor="middle"
              fill="#737B72"
              fontSize="8"
              letterSpacing="0.16em"
              className="font-mono"
            >
              AMK_CORE
            </text>
          </g>

          {nodes.map((node) => {
            const isActive = node.id === activeId

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.code}: ${node.label}. ${node.telemetry}`}
                aria-pressed={isActive}
                onMouseEnter={() => activateNode(node.id)}
                onFocus={() => activateNode(node.id)}
                onClick={() => activateNode(node.id)}
                onKeyDown={(event) => handleNodeKeyDown(event, node.id)}
                className="cursor-pointer outline-none"
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="34"
                  fill="transparent"
                />

                {isActive ? (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="25"
                    fill="none"
                    stroke="#B5D96A"
                    strokeWidth="0.8"
                    strokeDasharray="2 4"
                    opacity="0.9"
                  />
                ) : null}

                <circle
                  cx={node.x}
                  cy={node.y}
                  r="12"
                  fill="#0A0B0A"
                  stroke={isActive ? '#B5D96A' : '#303A30'}
                  strokeWidth="1.4"
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isActive ? '5' : '3.5'}
                  fill={isActive ? '#B5D96A' : '#8A9CBA'}
                />

                <text
                  x={node.labelX}
                  y={node.labelY - 7}
                  textAnchor={node.textAnchor}
                  fill={isActive ? '#B5D96A' : '#737B72'}
                  fontSize="8.5"
                  letterSpacing="0.16em"
                  className="font-mono"
                >
                  {node.code}
                </text>
                <text
                  x={node.labelX}
                  y={node.labelY + 9}
                  textAnchor={node.textAnchor}
                  fill={isActive ? '#F3F4F1' : '#A4ACA1'}
                  fontSize="10.5"
                  letterSpacing="0.1em"
                  fontWeight="500"
                  className="font-mono"
                >
                  {node.label}
                </text>
              </g>
            )
          })}
        </svg>

        <div
          className="pointer-events-none absolute inset-x-3 bottom-3 border border-line bg-deep/95 px-3 py-2.5 backdrop-blur-sm"
          aria-live="polite"
        >
          <div className="flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
            <span>LIVE_TELEMETRY</span>
            <span className="flex items-center gap-1.5 text-lime">
              <span className="h-1.5 w-1.5 animate-pulse-dot bg-lime" />
              ACTIVE
            </span>
          </div>
          <p className="mt-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-lime">
            {activeNode.code} <span className="text-faint">//</span>{' '}
            {activeNode.telemetry}
          </p>
          <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-faint">
            HOVER / FOCUS NODE TO TRACE
          </p>
        </div>
      </div>

      <figcaption className="sr-only">
        Four interactive nodes — {nodes.map((node) => node.label).join(', ')} —
        connected to a central systems core. Hovering or focusing a node updates
        the live telemetry readout.
      </figcaption>
    </figure>
  )
}
