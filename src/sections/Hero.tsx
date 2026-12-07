import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowDownRight, Download, Mail } from 'lucide-react'
import { profile } from '../data/content'
import SceneFrame from '../components/three/SceneFrame'
import { GearDrawing } from '../components/ui/Drawings'

const rise = (i: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: 0.15 + i * 0.09, ease: [0.2, 0.7, 0.2, 1] as const },
})

export default function Hero() {
  const [explode, setExplode] = useState(0)
  const coords = useRef<HTMLSpanElement>(null)

  const track = (e: React.PointerEvent<HTMLElement>) => {
    if (!coords.current || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    const x = Math.round(e.clientX - r.left)
    const y = Math.round(e.clientY - r.top)
    coords.current.textContent = `X ${String(x).padStart(4, '0')}  Y ${String(y).padStart(4, '0')}`
  }

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-svh flex-col overflow-hidden pt-20"
      onPointerMove={track}
    >
      {/* Blueprint field */}
      <div className="grid-bg grid-fade pointer-events-none absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute -right-40 top-1/2 hidden size-[56rem] -translate-y-1/2 text-accent/10 lg:block"
        aria-hidden
      >
        <svg viewBox="-100 -100 200 200" className="spin-slow size-full" fill="none" stroke="currentColor" strokeWidth=".2">
          <circle r="98" strokeDasharray="1 3" />
          <circle r="80" />
          <circle r="62" strokeDasharray="6 2 1 2" />
          <path d="M-98 0H98M0 -98V98" />
        </svg>
      </div>

      <div className="shell relative grid flex-1 items-center gap-6 pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-4 lg:pb-24">
        {/* Copy */}
        <div className="relative z-10 pt-8 lg:pt-0">
          <motion.div {...rise(0)} className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="chip border-accent/40! text-accent!">
              <span className="pulse-dot size-1.5 rounded-full bg-accent2" aria-hidden />
              Associate Design Engineer at Aiila Innovations
            </span>
          </motion.div>

          <motion.p {...rise(1)} className="label mb-4 text-[0.75rem]! text-ink/80!">
            {profile.role}
          </motion.p>

          <motion.h1
            {...rise(2)}
            className="text-[clamp(2.7rem,9.4vw,5.9rem)] font-bold uppercase leading-[0.9] tracking-tight lg:text-[clamp(3rem,6.2vw,5.9rem)]"
          >
            <span className="block text-mute">Jakkireddy</span>
            <span className="block whitespace-nowrap">Satish Reddy</span>
          </motion.h1>

          <motion.p
            {...rise(3)}
            className="mt-7 max-w-xl font-display text-2xl font-medium leading-tight text-ink sm:text-[1.9rem]"
          >
            Engineering Ideas Into <span className="text-accent">Real-World Solutions.</span>
          </motion.p>

          <motion.p {...rise(4)} className="mt-5 max-w-lg text-[1.0125rem] text-mute">
            {profile.heroDescription}
          </motion.p>

          <motion.div {...rise(5)} className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">
              Explore My Work <ArrowDownRight size={16} aria-hidden />
            </a>
            <a href={profile.resumeFile} target="_blank" rel="noopener noreferrer" className="btn">
              <Download size={15} aria-hidden /> Resume
            </a>
            <a href="#contact" className="btn">
              <Mail size={15} aria-hidden /> Contact Me
            </a>
          </motion.div>
        </div>

        {/* 3D viewport */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
          className="relative -mx-5 h-[25rem] sm:h-[30rem] md:mx-0 lg:h-[min(74svh,44rem)]"
        >
          <SceneFrame
            scene="gears"
            label="Interactive 3D gear train assembly"
            className="size-full"
            explode={explode}
            fallback={<GearDrawing className="w-4/5 max-w-lg text-accent" spin />}
          />

          {/* Technical annotations */}
          <div className="pointer-events-none absolute inset-x-5 inset-y-3 md:inset-x-2" aria-hidden>
            <div className="absolute left-0 top-0 size-5 border-l border-t border-accent/70" />
            <div className="absolute right-0 top-0 size-5 border-r border-t border-accent/70" />
            <div className="absolute bottom-0 left-0 size-5 border-b border-l border-accent/70" />
            <div className="absolute bottom-0 right-0 size-5 border-b border-r border-accent/70" />

            <div className="label absolute left-3 top-3 leading-relaxed">
              <span className="text-accent">VIEW 01</span> / Gear train assy
              <br />
              <span className="opacity-70">Z = 28 : 12 &nbsp;|&nbsp; 16 : 20</span>
            </div>
            <div className="label absolute right-3 top-3 hidden text-right leading-relaxed sm:block">
              <span ref={coords}>X 0000  Y 0000</span>
              <br />
              <span className="opacity-70">Drag to rotate</span>
            </div>

            {/* dimension line */}
            <svg className="absolute bottom-14 left-[12%] hidden w-[76%] text-accent/60 sm:block" viewBox="0 0 400 22" fill="none" stroke="currentColor">
              <path d="M1 2v18M399 2v18M1 11h150M249 11h150" strokeWidth="1" />
              <path d="M1 11l8-3v6zM399 11l-8-3v6z" fill="currentColor" stroke="none" />
              <text x="200" y="15" textAnchor="middle" fill="currentColor" stroke="none" fontSize="9" fontFamily="var(--font-mono)" letterSpacing="1.5">
                CONCEPT MODEL
              </text>
            </svg>
          </div>

          {/* Exploded view control */}
          <div className="glass absolute bottom-3 left-1/2 flex w-[min(21rem,calc(100%-3.5rem))] -translate-x-1/2 items-center gap-3 rounded-xs px-3.5 py-2.5 sm:left-auto sm:right-6 sm:translate-x-0">
            <label htmlFor="hero-explode" className="label shrink-0">
              Explode
            </label>
            <input
              id="hero-explode"
              type="range"
              min={0}
              max={100}
              value={Math.round(explode * 100)}
              onChange={(e) => setExplode(Number(e.target.value) / 100)}
              className="slider min-w-0 flex-1"
            />
            <span className="label w-9 text-right text-accent!">{Math.round(explode * 100)}%</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="label absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 transition-colors hover:text-accent md:flex"
      >
        Scroll
        <span className="relative block h-9 w-px overflow-hidden bg-line" aria-hidden>
          <span className="scroll-cue absolute inset-x-0 top-0 h-1/3 bg-accent" />
        </span>
      </a>
    </section>
  )
}
