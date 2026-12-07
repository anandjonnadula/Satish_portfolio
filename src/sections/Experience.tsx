import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { MapPin } from 'lucide-react'
import { experience } from '../data/content'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'

export default function Experience() {
  const rail = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: rail, offset: ['start 70%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })

  return (
    <section id="experience" className="section bg-bg2" aria-labelledby="experience-title">
      <div className="shell">
        <SectionHeading
          id="experience-title"
          index="02"
          eyebrow="Experience"
          title={
            <>
              Engineering <span className="text-mute">career timeline</span>
            </>
          }
          intro="Design, quality, maintenance and manufacturing: four roles that cover a product's path from the CAD model to the production line."
        />

        <div ref={rail} className="relative">
          {/* Rail */}
          <div className="absolute bottom-0 left-[1.375rem] top-0 w-px bg-line lg:left-[15.5rem]" aria-hidden>
            <motion.div className="size-full origin-top bg-accent" style={{ scaleY: fill }} />
          </div>
          <ol>

          {experience.map((job) => (
            <li key={job.id} className="relative pb-12 pl-16 last:pb-0 lg:grid lg:grid-cols-[13rem_5rem_1fr] lg:pl-0">
              {/* Period (desktop) */}
              <Reveal className="hidden pt-1 text-right lg:block">
                <p className="font-display text-4xl font-semibold leading-none text-ink">{job.start}</p>
                <p className="label mt-2">{job.period}</p>
              </Reveal>

              {/* Marker: monogram tile stands in for a company logo */}
              <div className="absolute left-0 top-0 lg:static lg:flex lg:justify-center">
                <div
                  className={`relative z-10 grid size-11 place-items-center border bg-bg font-mono text-xs font-medium tracking-wider ${
                    job.current ? 'border-accent text-accent' : 'border-line text-mute'
                  }`}
                  title={`${job.company} (logo placeholder)`}
                  aria-hidden
                >
                  {job.mark}
                  {job.current && <span className="pulse-dot absolute -right-1 -top-1 size-2 bg-accent2" />}
                </div>
              </div>

              <Reveal delay={0.05}>
                <article className="panel group p-5 transition-colors hover:border-accent/60 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                    <div>
                      <p className="label mb-2 lg:hidden">{job.period}</p>
                      <h3 className="text-2xl font-semibold uppercase text-ink sm:text-[1.75rem]">{job.role}</h3>
                      <p className="mt-1.5 text-base font-medium text-accent">{job.company}</p>
                    </div>
                    <div className="flex flex-col items-start gap-1.5 sm:items-end">
                      {job.current && (
                        <span className="chip border-accent2/50! text-accent2!">
                          <span className="pulse-dot size-1.5 rounded-full bg-accent2" aria-hidden /> Current role
                        </span>
                      )}
                      <span className="label flex items-center gap-1.5">
                        <MapPin size={12} aria-hidden /> {job.location}
                      </span>
                      <span className="label opacity-80">{job.sector}</span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                    {job.points.map((p) => (
                      <li key={p} className="grid grid-cols-[auto_1fr] gap-3 text-[0.9688rem] text-mute">
                        <span className="mt-[0.6em] h-px w-3 bg-accent" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tools and methods">
                    {job.tools.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
