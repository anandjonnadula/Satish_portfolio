import { certifications } from '../data/content'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'

/** Engraved-style seal drawn in SVG. A stand-in, not a reproduction of any real certificate. */
function Seal() {
  return (
    <svg viewBox="-24 -24 48 48" className="size-12 text-accent" fill="none" stroke="currentColor" aria-hidden>
      <circle r="22" strokeWidth=".8" strokeDasharray="1.5 2.2" />
      <circle r="17" strokeWidth=".9" />
      <circle r="12.5" strokeWidth=".6" />
      <path d="M-6 0L-2 4.5L6.5 -5" strokeWidth="1.6" />
    </svg>
  )
}

export default function Certifications() {
  return (
    <section id="certifications" data-nav="education" className="section" aria-labelledby="cert-title">
      <div className="shell">
        <SectionHeading
          id="cert-title"
          index="07"
          eyebrow="Certifications"
          title={
            <>
              Professional <span className="text-mute">training</span>
            </>
          }
          intro="Short programmes that extend the degree into CAD, tooling, robotics, CAE and language."
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <li key={c.id}>
              <Reveal delay={(i % 3) * 0.07} className="h-full">
                <article className="group relative h-full border border-line bg-card p-1.5 transition-transform duration-300 hover:-translate-y-1">
                  {/* inner certificate border */}
                  <div className="flex h-full min-h-56 flex-col border border-line/80 p-5 transition-colors group-hover:border-accent/60">
                    <div className="flex items-start justify-between">
                      <span className="label">Certificate No. {String(i + 1).padStart(2, '0')}</span>
                      <span className="chip">{c.field}</span>
                    </div>
                    <h3 className="mt-7 text-2xl font-semibold leading-tight text-ink">{c.title}</h3>
                    <div className="mt-auto flex items-end justify-between gap-4 pt-7">
                      <div>
                        <p className="label">Issued by</p>
                        <p className="mt-1 font-display text-lg font-semibold text-accent">{c.issuer}</p>
                      </div>
                      <Seal />
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
