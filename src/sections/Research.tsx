import { ArrowUpRight, Maximize2 } from 'lucide-react'
import { publications } from '../data/content'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'

export default function Research({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <section id="research" className="section" aria-labelledby="research-title">
      <div className="shell">
        <SectionHeading
          id="research-title"
          index="05"
          eyebrow="Research & Publications"
          title={
            <>
              Published <span className="text-mute">in 2026</span>
            </>
          }
          intro="Two project investigations written up and published in international engineering journals."
        />

        <ol className="border-t border-line">
          {publications.map((p, i) => (
            <li key={p.id} className="border-b border-line">
              <Reveal delay={i * 0.08}>
                <article className="group grid gap-x-10 gap-y-5 py-9 lg:grid-cols-[7rem_minmax(0,1fr)_17rem] lg:py-12">
                  <div className="flex items-baseline gap-4 lg:block">
                    <span className="font-display text-5xl font-semibold leading-none text-accent/40 transition-colors group-hover:text-accent lg:text-6xl">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className="label lg:mt-3">{p.topic}</p>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-semibold leading-[1.15] text-ink sm:text-[1.75rem]">{p.title}</h3>
                    <p className="mt-4 text-[0.9688rem] text-mute">
                      {p.authors.map((a, n) => (
                        <span key={a}>
                          <span className={n === 0 ? 'font-medium text-ink' : ''}>{a}</span>
                          {n < p.authors.length - 1 ? ', ' : ''}
                        </span>
                      ))}
                    </p>
                    <p className="mt-1.5 font-display text-lg italic text-ink/85">{p.journal}</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                        View publication <ArrowUpRight size={15} aria-hidden />
                      </a>
                      <button type="button" className="btn" onClick={() => onOpen(p.projectId)}>
                        <Maximize2 size={14} aria-hidden /> Related project
                      </button>
                    </div>
                  </div>

                  <dl className="grid grid-cols-3 gap-px self-start border border-line bg-line lg:grid-cols-1">
                    {[
                      ['Year', p.year],
                      ['Volume', p.volume],
                      ['Pages', p.pages.replace('Pages ', '')],
                    ].map(([k, v]) => (
                      <div key={k} className="bg-card px-3.5 py-3">
                        <dt className="label">{k}</dt>
                        <dd className="mt-1 font-mono text-[0.8125rem] text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
