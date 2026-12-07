import { useState } from 'react'
import SceneFrame from '../three/SceneFrame'
import { robotParts } from '../three/robotParts'
import { RobotDrawing } from '../ui/Drawings'

/** Project 02 visual: inspectable, explodable concept model of the robot's system layout. */
export default function RobotLab() {
  const [explode, setExplode] = useState(0)
  const [active, setActive] = useState<string | null>(null)
  const current = robotParts.find((p) => p.id === active)

  return (
    <div className="grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <div className="relative h-[23rem] border-b border-line sm:h-[27rem] lg:h-auto lg:min-h-[31rem] lg:border-b-0 lg:border-r">
        <SceneFrame
          scene="robot"
          label="Interactive 3D concept model of the fire-fighting robot"
          className="size-full"
          explode={explode}
          activePart={active}
          onPart={setActive}
          fallback={<RobotDrawing className="w-4/5 max-w-md text-accent" />}
        />
        <div className="label pointer-events-none absolute left-4 top-3">
          <span className="text-accent">Viewer</span> / System layout
        </div>
        <div className="label pointer-events-none absolute right-4 top-3 hidden sm:block">Drag to rotate</div>
        <div className="glass absolute inset-x-4 bottom-3 flex items-center gap-3 rounded-xs px-3.5 py-2.5 sm:left-auto sm:w-72">
          <label htmlFor="robot-explode" className="label shrink-0">
            Explode
          </label>
          <input
            id="robot-explode"
            type="range"
            min={0}
            max={100}
            value={Math.round(explode * 100)}
            onChange={(e) => setExplode(Number(e.target.value) / 100)}
            className="slider min-w-0 flex-1"
          />
          <span className="label w-9 text-right text-accent!">{Math.round(explode * 100)}%</span>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="label border-b border-line px-5 py-3">
          <span className="text-accent">Assembly tree</span> / 6 subsystems
        </div>
        <ul className="flex-1">
          {robotParts.map((p, i) => {
            const on = active === p.id
            return (
              <li key={p.id} className="border-b border-line last:border-b-0">
                <button
                  type="button"
                  className={`grid w-full grid-cols-[auto_1fr] items-baseline gap-x-3 px-5 py-3 text-left transition-colors ${
                    on ? 'bg-accent/10' : 'hover:bg-accent/5'
                  }`}
                  onMouseEnter={() => setActive(p.id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(p.id)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive(on ? null : p.id)}
                  aria-pressed={on}
                >
                  <span className={`label ${on ? 'text-accent!' : ''}`}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={`text-sm font-medium ${on ? 'text-accent' : 'text-ink'}`}>{p.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
        <p className="min-h-[4.25rem] border-t border-line px-5 py-3 text-sm text-mute" aria-live="polite">
          {current ? current.note : 'Hover or tap a subsystem to highlight it in the model.'}
        </p>
      </div>
    </div>
  )
}
