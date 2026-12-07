import { about, profile } from '../data/content'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import AnimatedNumber from '../components/ui/AnimatedNumber'

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="shell">
        <SectionHeading
          id="about-title"
          index="01"
          eyebrow="About"
          title={
            <>
              The engineer <span className="text-mute">behind the designs</span>
            </>
          }
          intro="A mechanical engineer who moves between the CAD seat and the shop floor, from first sketch to a part that can be manufactured."
        />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          {/* Portrait and data panels */}
          <Reveal>
            <div className="panel ticks grid-bg overflow-hidden">
              <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                <span className="label">Fig. 01 / Profile</span>
                <span className="label text-accent!">REV A</span>
              </div>
              <div className="grid gap-6 p-5 sm:grid-cols-[auto_1fr] sm:items-center sm:p-7">
                <div className="relative mx-auto w-44 sm:w-48">
                  <img
                    src={profile.photo}
                    alt="Portrait of Jakkireddy Satish Reddy"
                    width={250}
                    height={250}
                    loading="lazy"
                    decoding="async"
                    className="aspect-square w-full border border-line object-cover"
                  />
                  <span className="absolute -left-2 -top-2 size-4 border-l border-t border-accent" aria-hidden />
                  <span className="absolute -bottom-2 -right-2 size-4 border-b border-r border-accent" aria-hidden />
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold uppercase leading-none">{profile.name}</p>
                  <p className="label mt-2.5">Mechanical Engineer</p>
                  <p className="mt-4 text-sm text-mute">{profile.support}</p>
                </div>
              </div>
              <dl className="grid grid-cols-1 border-t border-line xs:grid-cols-2">
                {about.panels.map((p, i) => (
                  <div
                    key={p.k}
                    className={`border-line px-4 py-3.5 ${i < about.panels.length - 2 ? 'xs:border-b' : ''} ${
                      i < about.panels.length - 1 ? 'max-xs:border-b' : ''
                    } ${i % 2 === 0 ? 'xs:border-r' : ''}`}
                  >
                    <dt className="label">{p.k}</dt>
                    <dd className="mt-1 text-sm font-medium text-ink">{p.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          {/* Narrative */}
          <div>
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <p className={i === 0 ? 'text-xl leading-relaxed text-ink sm:text-[1.375rem]' : 'mt-5 text-mute'}>{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <p className="label mb-3 mt-9">Focus areas</p>
              <ul className="flex flex-wrap gap-2">
                {about.interests.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* Statistics, taken directly from the CV */}
        <dl className="mt-16 grid grid-cols-2 border-l border-t border-line lg:grid-cols-4">
          {about.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="border-b border-r border-line">
              <div className="flex h-full flex-col px-4 py-6 sm:px-6 sm:py-8">
                <dt className="label order-2 mt-3 text-ink!">{s.label}</dt>
                <dd className="order-1 font-display text-5xl font-semibold leading-none text-accent sm:text-6xl">
                  <AnimatedNumber value={s.value} decimals={s.decimals} />
                </dd>
                <p className="order-3 mt-1.5 text-xs text-mute">{s.note}</p>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
