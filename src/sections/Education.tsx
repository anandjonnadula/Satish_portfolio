import { education, medals } from '../data/content'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import SceneFrame from '../components/three/SceneFrame'
import { MedalDrawing } from '../components/ui/Drawings'

export default function Education() {
  return (
    <section id="education" className="section bg-bg2" aria-labelledby="education-title">
      <div className="shell">
        <SectionHeading
          id="education-title"
          index="06"
          eyebrow="Education & Achievements"
          title={
            <>
              Academic <span className="text-mute">record</span>
            </>
          }
          intro="A diploma-to-degree path in mechanical engineering, finishing near the top of the class at both stages."
        />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
          {/* Timeline */}
          <ol className="relative border-l border-line">
            {education.map((e, i) => (
              <li key={e.id} className="relative pb-10 pl-7 last:pb-0 sm:pl-10">
                <span className={`absolute -left-[5px] top-2 size-[9px] rotate-45 border ${i === 0 ? 'border-accent bg-accent' : 'border-accent bg-bg2'}`} aria-hidden />
                <Reveal delay={i * 0.06}>
                  <p className="label">{e.period} / {e.place}</p>
                  <div className="mt-2 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
                    <div>
                      <h3 className="text-2xl font-semibold uppercase text-ink sm:text-[1.75rem]">{e.degree}</h3>
                      <p className="mt-1.5 text-accent">{e.school}</p>
                    </div>
                    <p className="text-right leading-none">
                      <span className="font-display text-5xl font-semibold text-ink">{e.grade}</span>
                      <span className="label ml-2">{e.gradeLabel}</span>
                    </p>
                  </div>
                  {e.coursework.length > 0 && (
                    <>
                      <p className="label mb-2.5 mt-6">Core coursework</p>
                      <ul className="flex flex-wrap gap-1.5">
                        {e.coursework.map((c) => (
                          <li key={c} className="chip">
                            {c}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </Reveal>
              </li>
            ))}
          </ol>

          {/* Medals */}
          <Reveal>
            <div className="panel ticks overflow-hidden">
              <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                <span className="label text-ink!">Honours and awards</span>
                <span className="label">Drag to rotate</span>
              </div>
              <SceneFrame
                scene="medals"
                label="3D bronze and silver academic medals"
                className="grid-bg h-64 sm:h-80"
                fallback={<MedalDrawing className="w-4/5 text-accent" />}
              />
              <div className="grid grid-cols-2 border-t border-line">
                {medals.map((m, i) => (
                  <div key={m.id} className={`p-4 sm:p-5 ${i === 0 ? 'border-r border-line' : ''}`}>
                    <p
                      className="font-display text-2xl font-semibold uppercase leading-none"
                      style={{ color: m.metal === 'bronze' ? '#c0773f' : 'var(--mute)' }}
                    >
                      {m.title}
                    </p>
                    <p className="mt-2 text-sm font-medium text-ink">{m.subtitle}</p>
                    <p className="mt-1 text-xs text-mute">{m.org}</p>
                    <p className="mt-3 text-xs text-mute">{m.note}</p>
                    {m.date && <p className="label mt-3">{m.date}</p>}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
