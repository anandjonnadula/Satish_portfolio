import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Maximize2 } from 'lucide-react'
import { projectCategories, projects, type Project, type ProjectCategory } from '../data/content'
import SectionHeading from '../components/ui/SectionHeading'
import InfillLab from '../components/projects/InfillLab'
import RobotLab from '../components/projects/RobotLab'
import EnergyDashboard from '../components/projects/EnergyDashboard'

function Visual({ project }: { project: Project }) {
  if (project.id === 'epoxy-polymers') return <InfillLab />
  if (project.id === 'fire-robot') return <RobotLab />
  return <EnergyDashboard results={project.results} />
}

const windowTitle: Record<string, string> = {
  'epoxy-polymers': 'Materials testing lab',
  'fire-robot': 'Robot assembly viewer',
  'hybrid-energy': 'Energy system dashboard',
}

export default function Projects({ onOpen }: { onOpen: (id: string) => void }) {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all')
  const list = projects.filter((p) => filter === 'all' || p.category === filter)

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="shell">
        <SectionHeading
          id="projects-title"
          index="03"
          eyebrow="Projects"
          title={
            <>
              Built, tested <span className="text-mute">and published</span>
            </>
          }
          intro="Three investigations across additive manufacturing, robotics and renewable energy. Each one is interactive: rotate the models, switch the inputs, open the deep dive."
        />

        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {projectCategories.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
              className={`btn min-h-10! px-3.5! py-2! ${filter === c.id ? 'btn-primary' : ''}`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="space-y-20 lg:space-y-28">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p) => (
              <motion.article
                key={p.id}
                layout="position"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
                aria-labelledby={`${p.id}-title`}
              >
                {/* Title block */}
                <div className="grid gap-x-10 gap-y-5 lg:grid-cols-[auto_minmax(0,1fr)]">
                  <span
                    className="font-display text-7xl font-bold leading-[0.8] text-transparent sm:text-8xl lg:text-[9rem]"
                    style={{ WebkitTextStroke: '1px var(--accent)' }}
                    aria-hidden
                  >
                    {p.index}
                  </span>
                  <div className="lg:pt-1">
                    <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1">
                      <span className="label text-accent!">{p.kind}</span>
                      <span className="label">{p.period}</span>
                    </div>
                    <h3 id={`${p.id}-title`} className="max-w-4xl text-2xl font-semibold leading-[1.12] text-ink sm:text-3xl lg:text-[2.125rem]">
                      {p.title}
                    </h3>
                  </div>
                </div>

                {/* Showcase */}
                <div className="panel ticks mt-8 overflow-hidden shadow-(--shadow)">
                  <div className="flex items-center justify-between gap-4 border-b border-line bg-bg2 px-4 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="size-2 bg-accent" aria-hidden />
                      <span className="label text-ink!">{windowTitle[p.id]}</span>
                    </div>
                    <span className="label hidden sm:block">PRJ-{p.index}</span>
                  </div>
                  <Visual project={p} />
                </div>

                {/* Brief */}
                <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-14">
                  <div>
                    <p className="text-lg text-ink">{p.description}</p>
                    <p className="mt-3 text-xs italic text-mute">{p.visualNote}</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <button type="button" className="btn btn-primary" onClick={() => onOpen(p.id)}>
                        <Maximize2 size={14} aria-hidden /> Open deep dive
                      </button>
                      {p.publication && (
                        <a href={p.publication.url} target="_blank" rel="noopener noreferrer" className="btn">
                          Read the paper <ArrowUpRight size={15} aria-hidden />
                        </a>
                      )}
                    </div>
                  </div>
                  <div>
                    <p className="label mb-3">Technologies and concepts</p>
                    <ul className="flex flex-wrap gap-1.5">
                      {p.concepts.map((c) => (
                        <li key={c} className="chip">
                          {c}
                        </li>
                      ))}
                    </ul>
                    <p className="label mb-2 mt-6">Key contribution</p>
                    <p className="text-sm text-mute">{p.contributions[0]}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
