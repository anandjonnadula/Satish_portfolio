/** Static line drawings: used as WebGL fallbacks and as schematic decoration. */

function gearPath(teeth: number, rp: number, m: number) {
  const ro = rp + m
  const rr = rp - 1.25 * m
  const p = (Math.PI * 2) / teeth
  let d = ''
  for (let i = 0; i < teeth; i++) {
    const c = i * p
    ;[
      [rr, c - 0.27 * p],
      [ro, c - 0.11 * p],
      [ro, c + 0.11 * p],
      [rr, c + 0.27 * p],
    ].forEach(([r, a], j) => {
      d += `${i === 0 && j === 0 ? 'M' : 'L'}${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`
    })
  }
  return d + 'Z'
}

export function GearDrawing({ className = '', spin = false }: { className?: string; spin?: boolean }) {
  return (
    <svg viewBox="-170 -120 340 240" className={className} fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
      <g className={spin ? 'spin-slow' : undefined}>
        <path d={gearPath(28, 84, 6)} />
        <circle r="14" />
        <circle r="50" strokeDasharray="3 5" opacity=".6" />
        {Array.from({ length: 6 }, (_, i) => {
          const a = (i / 6) * Math.PI * 2
          return <circle key={i} cx={48 * Math.cos(a)} cy={48 * Math.sin(a)} r="13" />
        })}
      </g>
      <g transform="translate(120 0) rotate(15)">
        <path d={gearPath(12, 36, 6)} />
        <circle r="9" />
      </g>
      <g strokeDasharray="10 4 2 4" opacity=".5">
        <path d="M-160 0H165M0 -110V110M120 -60V60" />
      </g>
    </svg>
  )
}

export function RobotDrawing({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 200" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
      <rect x="50" y="118" width="220" height="10" />
      <rect x="68" y="84" width="180" height="7" />
      <path d="M78 91v27M238 91v27" />
      <circle cx="96" cy="140" r="26" />
      <circle cx="96" cy="140" r="10" />
      <circle cx="224" cy="140" r="26" />
      <circle cx="224" cy="140" r="10" />
      <rect x="84" y="36" width="56" height="48" />
      <path d="M84 56h56" strokeDasharray="3 3" />
      <rect x="150" y="68" width="34" height="16" />
      <path d="M206 84V62h14v22M213 62l52-16M265 46l12 2" />
      <rect x="270" y="104" width="10" height="24" />
      <path d="M280 110l12-4M280 116h14M280 122l12 4" />
      <path d="M20 166h280" strokeDasharray="10 4 2 4" opacity=".5" />
    </svg>
  )
}

export function RigDrawing({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 280" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
      <rect x="20" y="236" width="160" height="28" />
      <path d="M40 236V30M160 236V30" />
      <rect x="24" y="14" width="152" height="18" />
      <rect x="30" y="74" width="140" height="16" />
      <rect x="84" y="90" width="32" height="26" />
      <rect x="84" y="196" width="32" height="26" />
      <path d="M90 116h20v14l-5 8v36l5 8v14H90v-14l5-8v-36l-5-8z" />
      <path d="M92 156h16" strokeWidth="2.5" />
      <path d="M100 4v270" strokeDasharray="10 4 2 4" opacity=".5" />
    </svg>
  )
}

export function MedalDrawing({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 160" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
      {[90, 230].map((x) => (
        <g key={x} transform={`translate(${x} 96)`}>
          <path d="M-18 -44L-34 -92h24l14 44M18 -44l16-48H10L-4 -44" />
          <circle r="46" />
          <circle r="36" strokeDasharray="2 4" />
          <path d={gearPath(12, 16, 3)} />
        </g>
      ))}
    </svg>
  )
}
