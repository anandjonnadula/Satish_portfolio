import { useState } from 'react'
import { Sun, Wind } from 'lucide-react'
import type { Project } from '../../data/content'

/**
 * Project 03 visual: system architecture as a live schematic.
 * The toggles change which power paths are active (qualitative only, no simulated numbers).
 */
export default function EnergyDashboard({ results }: { results: Project['results'] }) {
  const [sun, setSun] = useState(true)
  const [wind, setWind] = useState(true)
  const source = sun || wind
  const status = source ? 'Sources feed the load and charge the battery' : 'Battery supplies the load'

  const wire = (d: string, on: boolean, reverse = false) => (
    <>
      <path d={d} className="stroke-line" strokeWidth="2" fill="none" />
      {on && (
        <path
          d={d}
          className="flow"
          stroke="var(--accent2)"
          strokeWidth="2"
          fill="none"
          style={reverse ? { animationDirection: 'reverse' } : undefined}
        />
      )}
    </>
  )

  const node = (x: number, y: number, w: number, h: number, title: string, sub: string, on = true) => (
    <g transform={`translate(${x} ${y})`} opacity={on ? 1 : 0.45}>
      <rect width={w} height={h} className="fill-card" stroke={on ? 'var(--accent)' : 'var(--line)'} />
      <text x={w / 2} y={h / 2 - 2} textAnchor="middle" className="fill-ink" fontSize="11" fontFamily="var(--font-display)" fontWeight="600" letterSpacing=".6">
        {title}
      </text>
      <text x={w / 2} y={h / 2 + 12} textAnchor="middle" className="fill-mute" fontSize="7.5" fontFamily="var(--font-mono)" letterSpacing="1">
        {sub}
      </text>
    </g>
  )

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div className="label">
          <span className="text-accent">Energy flow</span> / Off-grid architecture
        </div>
        <div className="flex gap-2" role="group" aria-label="Energy sources">
          <button
            type="button"
            aria-pressed={sun}
            onClick={() => setSun((v) => !v)}
            className={`chip transition-colors hover:border-accent ${sun ? 'border-accent! bg-accent/10! text-accent!' : ''}`}
          >
            <Sun size={13} aria-hidden /> Solar {sun ? 'on' : 'off'}
          </button>
          <button
            type="button"
            aria-pressed={wind}
            onClick={() => setWind((v) => !v)}
            className={`chip transition-colors hover:border-accent ${wind ? 'border-accent! bg-accent/10! text-accent!' : ''}`}
          >
            <Wind size={13} aria-hidden /> Wind {wind ? 'on' : 'off'}
          </button>
        </div>
      </div>

      <div className="grid-bg overflow-x-auto">
        <svg viewBox="0 0 760 380" className="min-w-[36rem] w-full" role="img" aria-label={`Hybrid solar-wind system schematic. ${status}.`}>
          {/* wires */}
          {wire('M150 96H250V170H300', sun)}
          {wire('M150 290H250V210H300', wind)}
          {wire('M360 230V288', true, !source)}
          {wire('M420 190H490', true)}
          {wire('M590 190H640', true)}

          {/* Solar PV */}
          <g transform="translate(36 48)" opacity={sun ? 1 : 0.45}>
            <path d="M14 0H114L100 76H0Z" className="fill-card" stroke={sun ? 'var(--accent)' : 'var(--line)'} />
            <path d="M47 0L36 76M81 0L68 76M9 26H109M4 52H104" stroke={sun ? 'var(--accent)' : 'var(--line)'} strokeWidth=".8" fill="none" />
            <text x="57" y="96" textAnchor="middle" className="fill-ink" fontSize="11" fontFamily="var(--font-display)" fontWeight="600">SOLAR PV</text>
            <g transform="translate(118 -18)" stroke="#f2b950" fill="none" strokeWidth="1.4" opacity={sun ? 1 : 0}>
              <circle r="8" fill="#f2b950" fillOpacity=".3" />
              <g className="spin-slow"><path d="M0 -17V-12M0 12V17M-17 0H-12M12 0H17M-12 -12L-8.5 -8.5M8.5 8.5L12 12M12 -12L8.5 -8.5M-8.5 8.5L-12 12" /></g>
            </g>
          </g>

          {/* Wind turbine */}
          <g transform="translate(92 262)" opacity={wind ? 1 : 0.45}>
            <path d="M-4 92L-1.5 0H1.5L4 92Z" className="fill-card" stroke={wind ? 'var(--accent)' : 'var(--line)'} />
            <g className={wind ? 'spin-fast' : undefined}>
              <circle r="46" fill="none" stroke="none" />
              {[0, 120, 240].map((a) => (
                <path key={a} d="M0 0C5 -12 4 -34 0 -46C-3 -34 -3 -12 0 0Z" transform={`rotate(${a})`} className="fill-card" stroke={wind ? 'var(--accent)' : 'var(--line)'} />
              ))}
            </g>
            <circle r="3.5" fill={wind ? 'var(--accent)' : 'var(--line)'} />
            <text x="62" y="60" className="fill-ink" fontSize="11" fontFamily="var(--font-display)" fontWeight="600">WIND</text>
            <text x="62" y="73" className="fill-mute" fontSize="7.5" fontFamily="var(--font-mono)" letterSpacing="1">TURBINE</text>
          </g>

          {node(300, 150, 120, 80, 'MPPT + CONTROL', 'POWER MANAGEMENT')}
          {node(490, 150, 100, 80, 'CONVERSION', 'POWER STAGE')}

          {/* Battery */}
          <g transform="translate(300 288)">
            <rect width="120" height="56" className="fill-card" stroke="var(--accent)" />
            <rect x="120" y="18" width="7" height="20" fill="var(--accent)" />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={10 + i * 26} y="10" width="20" height="36" fill="var(--accent2)" opacity={source ? 0.85 - i * 0.12 : i < 2 ? 0.8 : 0.15} className={source && i === 3 ? 'pulse-dot' : undefined} />
            ))}
            <text x="60" y="74" textAnchor="middle" className="fill-ink" fontSize="11" fontFamily="var(--font-display)" fontWeight="600">BATTERY STORAGE</text>
          </g>

          {/* Load */}
          <g transform="translate(640 150)">
            <path d="M0 34L40 0L80 34V80H0Z" className="fill-card" stroke="var(--accent)" />
            <rect x="30" y="48" width="20" height="32" fill="none" stroke="var(--accent)" strokeWidth=".8" />
            <circle cx="40" cy="30" r="5" fill="#f2b950" className="pulse-dot" />
            <text x="40" y="98" textAnchor="middle" className="fill-ink" fontSize="11" fontFamily="var(--font-display)" fontWeight="600">OFF-GRID LOAD</text>
          </g>

          <text x="740" y="368" textAnchor="end" className="fill-mute" fontSize="8" fontFamily="var(--font-mono)" letterSpacing="1.2">
            STATUS: {status.toUpperCase()}
          </text>
        </svg>
      </div>

      {results && (
        <dl className="grid grid-cols-2 border-t border-line">
          {results.map((r, i) => (
            <div key={r.label} className={`px-4 py-4 sm:px-5 ${i === 0 ? 'border-r border-line' : ''}`}>
              <dt className="label">{r.label}</dt>
              <dd className="mt-1 font-display text-3xl font-semibold text-accent sm:text-4xl">{r.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  )
}
