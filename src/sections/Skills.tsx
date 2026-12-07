import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { skillGroups } from '../data/content'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'

type GroupId = (typeof skillGroups)[number]['id']

/** Custom glyphs, one per skill module. */
function Glyph({ id, className = '' }: { id: GroupId; className?: string }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinejoin: 'round' as const }
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      {id === 'cad' && (
        <g {...p}>
          <path d="M16 4L27 10V22L16 28L5 22V10Z" />
          <path d="M16 16L27 10M16 16L5 10M16 16V28" />
        </g>
      )}
      {id === 'design' && (
        <g {...p}>
          <rect x="7" y="10" width="18" height="12" />
          <path d="M7 26H25M7 24V28M25 24V28M3 10V22M1 10H5M1 22H5" />
          <circle cx="16" cy="16" r="3" />
        </g>
      )}
      {id === 'mfg' && (
        <g {...p}>
          <path d="M12 3H20V12L16 18L12 12Z" />
          <path d="M16 18V22M5 26H27M9 22H23V26H9Z" />
        </g>
      )}
      {id === 'analysis' && (
        <g {...p}>
          <path d="M4 26L10 8L18 14L28 5V26Z" />
          <path d="M10 8V26M18 14V26M4 26L18 14M10 8L28 26M10 17H24" strokeWidth=".9" />
        </g>
      )}
    </svg>
  )
}

/** Wireframe illustration that changes with the active module. */
function Illustration({ id }: { id: GroupId }) {
  const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1 }
  return (
    <svg viewBox="0 0 240 150" className="w-full text-accent" aria-hidden>
      <g {...s} opacity=".35" strokeDasharray="8 3 2 3">
        <path d="M0 75H240M120 0V150" />
      </g>
      {id === 'cad' && (
        <g {...s}>
          <path d="M60 50L120 24L180 50V104L120 130L60 104Z" />
          <path d="M60 50L120 76L180 50M120 76V130" />
          <ellipse cx="120" cy="50" rx="22" ry="9.5" />
          <path d="M98 50V60C98 66 142 66 142 60V50" strokeDasharray="3 3" />
        </g>
      )}
      {id === 'design' && (
        <g {...s}>
          <rect x="60" y="42" width="120" height="62" />
          <circle cx="92" cy="73" r="14" />
          <circle cx="150" cy="73" r="8" />
          <path d="M60 122H180M60 114V130M180 114V130M40 42V104M32 42H48M32 104H48" />
          <path d="M60 122l7-3v6zM180 122l-7-3v6z" fill="currentColor" />
          <rect x="196" y="62" width="34" height="14" />
          <path d="M207 62V76M218 62V76" />
        </g>
      )}
      {id === 'mfg' && (
        <g {...s}>
          <rect x="52" y="96" width="136" height="20" />
          <path d="M70 96V76H170V96" />
          <path d="M108 14H132V46L120 62L108 46Z" />
          <path d="M120 62V76" strokeDasharray="2 3" />
          <path d="M84 76C84 66 96 66 100 76M140 76C144 66 156 66 156 76" />
          <path d="M40 132H200" />
        </g>
      )}
      {id === 'analysis' && (
        <g {...s}>
          <path d="M40 112L78 38L124 62L196 26V112Z" />
          <path d="M78 38V112M124 62V112M160 44V112M40 112L124 62M78 38L160 112M124 62L196 112M78 75H196M40 112H196" strokeWidth=".7" />
          {[
            [78, 38],
            [124, 62],
            [196, 26],
            [160, 44],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" fill="currentColor" />
          ))}
        </g>
      )}
    </svg>
  )
}

export default function Skills() {
  const [active, setActive] = useState<GroupId>('cad')
  const group = skillGroups.find((g) => g.id === active)!
  const total = skillGroups.reduce((n, g) => n + g.items.length, 0)

  return (
    <section id="skills" className="section bg-bg2" aria-labelledby="skills-title">
      <div className="shell">
        <SectionHeading
          id="skills-title"
          index="04"
          eyebrow="Skills"
          title={
            <>
              Technical <span className="text-mute">workbench</span>
            </>
          }
          intro="The tools and methods I work with, grouped the way an engineering workflow uses them. No percentage bars: the experience and projects above are the evidence."
        />

        <Reveal>
          <div className="panel ticks overflow-hidden shadow-(--shadow)">
            {/* Application bar */}
            <div className="flex items-center justify-between border-b border-line bg-bg px-4 py-2.5">
              <div className="flex items-center gap-2.5">
                <span className="size-2 bg-accent" aria-hidden />
                <span className="label text-ink!">Skills.asm</span>
                <span className="label hidden sm:inline">/ Capability model</span>
              </div>
              <span className="label">
                {skillGroups.length} modules / {total} features
              </span>
            </div>

            <div className="grid lg:grid-cols-[17rem_minmax(0,1fr)]">
              {/* Feature tree */}
              <div
                role="tablist"
                aria-label="Skill modules"
                aria-orientation="vertical"
                className="flex overflow-x-auto border-b border-line [scrollbar-width:none] lg:block lg:overflow-visible lg:border-b-0 lg:border-r"
                onKeyDown={(e) => {
                  const i = skillGroups.findIndex((g) => g.id === active)
                  const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
                  if (!d) return
                  e.preventDefault()
                  const next = skillGroups[(i + d + skillGroups.length) % skillGroups.length]
                  setActive(next.id)
                  document.getElementById(`skill-tab-${next.id}`)?.focus()
                }}
              >
                {skillGroups.map((g) => {
                  const on = g.id === active
                  return (
                    <button
                      key={g.id}
                      id={`skill-tab-${g.id}`}
                      role="tab"
                      type="button"
                      aria-selected={on}
                      aria-controls="skill-panel"
                      tabIndex={on ? 0 : -1}
                      onClick={() => setActive(g.id)}
                      className={`relative flex shrink-0 items-center gap-3 border-line px-4 py-4 text-left transition-colors max-lg:border-r lg:w-full lg:border-b lg:px-5 ${
                        on ? 'bg-accent/10 text-accent' : 'text-mute hover:bg-accent/5 hover:text-ink'
                      }`}
                    >
                      {on && (
                        <motion.span layoutId="skill-marker" className="absolute inset-x-0 bottom-0 h-0.5 bg-accent lg:inset-x-auto lg:inset-y-0 lg:left-0 lg:h-auto lg:w-0.5" />
                      )}
                      <Glyph id={g.id} className="size-7 shrink-0" />
                      <span>
                        <span className="label block text-current! opacity-70">{g.code}</span>
                        <span className={`block whitespace-nowrap font-display text-lg font-semibold uppercase leading-tight ${on ? '' : 'text-ink'}`}>
                          {g.title}
                        </span>
                      </span>
                    </button>
                  )
                })}
                <div className="hidden p-5 lg:block">
                  <Illustration id={active} />
                </div>
              </div>

              {/* Viewport */}
              <div id="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${active}`} className="grid-bg min-h-[22rem] p-5 sm:p-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={group.id}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.28 }}
                  >
                    <p className="mb-6 max-w-lg text-mute">{group.blurb}</p>
                    <ul className="grid border-l border-t border-line sm:grid-cols-2 xl:grid-cols-3">
                      {group.items.map((item, i) => (
                        <li
                          key={item}
                          className="group relative flex min-h-24 flex-col justify-between border-b border-r border-line bg-card p-4 transition-colors hover:bg-bg"
                        >
                          <span className="label flex items-center justify-between">
                            <span className="transition-colors group-hover:text-accent">
                              {group.code}.{String(i + 1).padStart(2, '0')}
                            </span>
                            <Glyph id={group.id} className="size-4 opacity-40 transition-all group-hover:rotate-12 group-hover:text-accent group-hover:opacity-100" />
                          </span>
                          <span className="mt-4 font-display text-xl font-semibold leading-tight text-ink">{item}</span>
                          <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-accent transition-all duration-300 group-hover:w-full" aria-hidden />
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Status bar */}
            <div className="flex flex-wrap gap-x-8 gap-y-1.5 border-t border-line bg-bg px-4 py-2.5">
              <span className="label">
                <span className="text-accent">Tools</span> / MS Excel, Word, PowerPoint, Production Reporting, Data Logging
              </span>
              <span className="label">
                <span className="text-accent">Languages</span> / Telugu, English, Hindi, German (A1)
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
