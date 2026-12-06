import { useId } from 'react'
import { lazy, Suspense } from 'react'

const MarinePower = lazy(() => import('./visuals/MarinePower.jsx'))
const SemanticMatch = lazy(() => import('./visuals/SemanticMatch.jsx'))
const AutomationPipeline = lazy(() => import('./visuals/AutomationPipeline.jsx'))
const OfflineApp = lazy(() => import('./visuals/OfflineApp.jsx'))
const OkrDashboard = lazy(() => import('./visuals/OkrDashboard.jsx'))
const WasteVision = lazy(() => import('./visuals/WasteVision.jsx'))

const variants = {
  'marine-power': { code: 'PWR // MARINE', status: 'SCHEMATIC', Visual: MarinePower },
  'semantic-match': { code: 'AI // SEMANTIC_MATCH', status: 'SCHEMATIC', Visual: SemanticMatch },
  'automation-pipeline': { code: 'AUTO // PIPELINE', status: 'SCHEMATIC', Visual: AutomationPipeline },
  'offline-app': { code: 'APP // OFFLINE_FIRST', status: 'SCHEMATIC', Visual: OfflineApp },
  'okr-dashboard': { code: 'WEB // OKR_PORTAL', status: 'SCHEMATIC', Visual: OkrDashboard },
  'waste-vision': { code: 'CV // WASTE_VISION', status: 'SCHEMATIC', Visual: WasteVision },
}

function Fallback() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-deep">
      <span className="font-mono text-technical text-faint">Loading visual...</span>
    </div>
  )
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
        <Suspense fallback={<Fallback />}>
          <Visual uid={uid} />
        </Suspense>
      </div>
    </figure>
  )
}