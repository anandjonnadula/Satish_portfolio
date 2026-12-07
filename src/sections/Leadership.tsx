import { leadership } from '../data/content'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'

export default function Leadership() {
  return (
    <section id="leadership" data-nav="education" className="section bg-bg2" aria-labelledby="lead-title">
      <div className="shell">
        <SectionHeading
          id="lead-title"
          index="08"
          eyebrow="Leadership & Activities"
          title={
            <>
              Leading <span className="text-mute">outside the lab</span>
            </>
          }
          intro="Engineering is a team activity. These roles are where I learned to coordinate people, schedules and events."
        />

        <div className="grid gap-px border border-line bg-line lg:grid-cols-[1.35fr_1fr]">
          {leadership.map((l, i) => (
            <Reveal key={l.id} delay={i * 0.08} className="bg-card">
              <article className="relative flex h-full flex-col overflow-hidden p-6 sm:p-9">
                <span
                  className="pointer-events-none absolute -right-3 -top-6 font-display text-[9rem] font-bold leading-none text-transparent opacity-50"
                  style={{ WebkitTextStroke: '1px var(--line)' }}
                  aria-hidden
                >
                  {l.id === 'sac' ? 'VP' : 'EH'}
                </span>
                <p className="label">{l.org}{l.period && ` / ${l.period}`}</p>
                <h3 className="mt-4 text-4xl font-semibold uppercase leading-none text-ink sm:text-5xl">{l.role}</h3>
                <p className="mt-2 font-display text-xl font-medium text-accent">{l.body}</p>
                <ul className="mt-6 space-y-2.5">
                  {l.points.map((p) => (
                    <li key={p} className="grid grid-cols-[auto_1fr] gap-3 text-mute">
                      <span className="mt-[0.7em] h-px w-3 bg-accent" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-8">
                  {l.themes.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
