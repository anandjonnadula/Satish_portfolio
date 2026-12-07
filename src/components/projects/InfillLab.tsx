import { useId, useState } from 'react'
import SceneFrame from '../three/SceneFrame'
import { RigDrawing } from '../ui/Drawings'

const patterns = [
  { id: 'grid', label: 'Grid' },
  { id: 'lines', label: 'Rectilinear' },
  { id: 'tri', label: 'Triangular' },
  { id: 'hex', label: 'Honeycomb' },
  { id: 'conc', label: 'Concentric' },
  { id: 'gyroid', label: 'Gyroid' },
] as const
type PatternId = (typeof patterns)[number]['id']

function PatternDef({ id, kind }: { id: string; kind: PatternId }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.1 }
  switch (kind) {
    case 'grid':
      return (
        <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M0 0H14M0 0V14" {...common} />
        </pattern>
      )
    case 'lines':
      return (
        <pattern id={id} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V9" {...common} />
        </pattern>
      )
    case 'tri':
      return (
        <pattern id={id} width="18" height="15.6" patternUnits="userSpaceOnUse">
          <path d="M0 0H18M0 15.6L9 0L18 15.6M0 15.6H18" {...common} />
        </pattern>
      )
    case 'hex':
      return (
        <pattern id={id} width="20.8" height="36" patternUnits="userSpaceOnUse">
          <path d="M10.4 0V6L0 12V24L10.4 30V36M10.4 6L20.8 12V24L10.4 30" {...common} />
        </pattern>
      )
    case 'conc':
      return (
        <pattern id={id} width="300" height="80" patternUnits="userSpaceOnUse">
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={6 + i * 7} y={6 + i * 7} width={288 - i * 14} height={68 - i * 14} rx={3} {...common} />
          ))}
        </pattern>
      )
    case 'gyroid':
      return (
        <pattern id={id} width="24" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 6Q6 -2 12 6T24 6" {...common} />
          <path d="M0 12Q6 4 12 12T24 12M0 0Q6 -8 12 0T24 0" {...common} opacity=".55" />
        </pattern>
      )
  }
}

/** Project 01 visual: tensile test rig plus an infill pattern explorer. Illustrative only. */
export default function InfillLab() {
  const [kind, setKind] = useState<PatternId>('grid')
  const uid = useId().replace(/:/g, '')
  const pid = `infill-${uid}`

  return (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="relative h-[24rem] border-b border-line lg:h-auto lg:min-h-[30rem] lg:border-b-0 lg:border-r">
        <SceneFrame
          scene="rig"
          label="3D tensile testing machine pulling a bonded specimen"
          className="size-full"
          fallback={<RigDrawing className="h-4/5 text-accent" />}
        />
        <div className="label pointer-events-none absolute left-4 top-3">
          <span className="text-accent">Station A</span> / Tensile test
        </div>
        <ul className="label pointer-events-none absolute bottom-3 left-4 space-y-1">
          <li className="flex items-center gap-2">
            <span className="size-2 bg-accent2" /> Printed polymer A
          </li>
          <li className="flex items-center gap-2">
            <span className="size-2 bg-[#f2b950]" /> Epoxy bond
          </li>
          <li className="flex items-center gap-2">
            <span className="size-2 bg-accent" /> Printed polymer B
          </li>
        </ul>
      </div>

      <div className="flex flex-col p-5 sm:p-6">
        <div className="label mb-3">
          <span className="text-accent">Station B</span> / Infill pattern explorer
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Infill pattern">
          {patterns.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={kind === p.id}
              onClick={() => setKind(p.id)}
              className={`chip transition-colors hover:border-accent hover:text-accent ${
                kind === p.id ? 'border-accent! bg-accent/10! text-accent!' : ''
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Sectioned specimen showing the selected infill */}
        <svg viewBox="0 0 340 250" className="mt-5 w-full text-accent" role="img" aria-label={`Sectioned specimen with ${kind} infill, and an exploded view of the epoxy-bonded joint`}>
          <defs>
            <PatternDef id={pid} kind={kind} />
          </defs>
          <text x="0" y="10" className="fill-mute" fontSize="8" fontFamily="var(--font-mono)" letterSpacing="1.2">
            SECTION A-A / INFILL
          </text>
          <rect x="20" y="20" width="300" height="80" fill={`url(#${pid})`} />
          <rect x="20" y="20" width="300" height="80" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M20 112v10M320 112v10M20 117h300" stroke="currentColor" strokeWidth=".8" opacity=".6" />
          <text x="170" y="131" textAnchor="middle" className="fill-mute" fontSize="7.5" fontFamily="var(--font-mono)" letterSpacing="1">
            OUTER WALL + INTERNAL INFILL
          </text>

          <text x="0" y="158" className="fill-mute" fontSize="8" fontFamily="var(--font-mono)" letterSpacing="1.2">
            BONDED JOINT / EXPLODED
          </text>
          <g>
            <rect x="20" y="170" width="118" height="44" fill="var(--accent2)" fillOpacity=".16" stroke="var(--accent2)" />
            <rect x="158" y="170" width="24" height="44" fill="#f2b950" fillOpacity=".35" stroke="#f2b950" />
            <rect x="202" y="170" width="118" height="44" fill="currentColor" fillOpacity=".14" stroke="currentColor" />
            <path d="M140 192h14M186 192h14" stroke="currentColor" strokeDasharray="2 2" opacity=".7" />
            <g className="fill-mute" fontSize="7.5" fontFamily="var(--font-mono)" letterSpacing="1" textAnchor="middle">
              <text x="79" y="232">POLYMER A</text>
              <text x="170" y="232">EPOXY</text>
              <text x="261" y="232">POLYMER B</text>
            </g>
          </g>
        </svg>

        <ol className="mt-auto grid grid-cols-4 gap-px border border-line bg-line pt-0 text-center">
          {['Print', 'Bond', 'Pull', 'Inspect'].map((s, i) => (
            <li key={s} className="bg-card px-1 py-2.5">
              <span className="label block text-accent!">{String(i + 1).padStart(2, '0')}</span>
              <span className="label mt-0.5 block text-ink!">{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
