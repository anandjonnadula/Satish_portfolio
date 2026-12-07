import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { projects, type Project } from '../../data/content'

type Props = { project: Project; onClose: () => void; onNavigate: (id: string) => void }

/** Full-screen project detail view with focus trapping and keyboard support. */
export default function ProjectDeepDive({ project, onClose, onNavigate }: Props) {
  const dialog = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const i = projects.findIndex((p) => p.id === project.id)
  const prev = projects[(i - 1 + projects.length) % projects.length]
  const next = projects[(i + 1) % projects.length]

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    return () => {
      document.body.style.overflow = overflow
      before?.focus?.()
    }
  }, [])

  useEffect(() => {
    dialog.current?.scrollTo({ top: 0 })
  }, [project.id])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') return onClose()
    if (e.key !== 'Tab' || !dialog.current) return
    const items = dialog.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    if (!items.length) return
    const first = items[0]
    const last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex justify-end"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onKeyDown={onKeyDown}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <motion.div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="deepdive-title"
        className="grid-bg relative h-full w-full max-w-5xl overflow-y-auto border-l border-line bg-bg"
        initial={{ x: '6%', clipPath: 'inset(0 0 0 100%)' }}
        animate={{ x: 0, clipPath: 'inset(0 0 0 0%)' }}
        exit={{ x: '4%', clipPath: 'inset(0 0 0 100%)' }}
        transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <div className="glass sticky top-0 z-10 flex items-center justify-between border-x-0 border-t-0 px-5 py-3 sm:px-10">
          <span className="label">
            <span className="text-accent">PRJ-{project.index}</span> / Deep dive
          </span>
          <button ref={closeBtn} type="button" onClick={onClose} className="btn min-h-9! px-3! py-1.5!">
            Close <X size={15} aria-hidden />
          </button>
        </div>

        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="px-5 pb-16 pt-10 sm:px-10 sm:pt-14"
        >
          <div className="mb-4 flex flex-wrap gap-x-4 gap-y-1">
            <span className="label text-accent!">{project.kind}</span>
            <span className="label">{project.period}</span>
          </div>
          <h2 id="deepdive-title" className="max-w-3xl text-3xl font-semibold leading-[1.08] text-ink sm:text-[2.6rem]">
            {project.title}
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-mute">{project.description}</p>

          {/* Process flow */}
          <h3 className="label mb-4 mt-12 text-ink!">Approach</h3>
          <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {project.approach.map((s, n) => (
              <li key={s.step} className="relative bg-card p-5">
                <span className="font-display text-4xl font-semibold leading-none text-accent/35">{String(n + 1).padStart(2, '0')}</span>
                <p className="mt-3 font-display text-xl font-semibold uppercase text-ink">{s.step}</p>
                <p className="mt-2 text-sm text-mute">{s.text}</p>
                {n < project.approach.length - 1 && (
                  <ArrowRight size={16} className="absolute -right-2 top-6 z-10 hidden bg-card text-accent lg:block" aria-hidden />
                )}
              </li>
            ))}
          </ol>

          <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div>
              <h3 className="label mb-4 text-ink!">Technical contributions</h3>
              <ul className="space-y-3">
                {project.contributions.map((c) => (
                  <li key={c} className="grid grid-cols-[auto_1fr] gap-3 text-mute">
                    <span className="mt-[0.7em] h-px w-3 bg-accent" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="label mb-4 text-ink!">Technologies and concepts</h3>
              <ul className="flex flex-wrap gap-1.5">
                {project.concepts.map((c) => (
                  <li key={c} className="chip">
                    {c}
                  </li>
                ))}
              </ul>

              {project.results && (
                <>
                  <h3 className="label mb-3 mt-8 text-ink!">Documented results</h3>
                  <dl className="grid grid-cols-2 gap-px border border-line bg-line">
                    {project.results.map((r) => (
                      <div key={r.label} className="bg-card p-4">
                        <dd className="font-display text-3xl font-semibold text-accent">{r.value}</dd>
                        <dt className="label mt-1">{r.label}</dt>
                      </div>
                    ))}
                  </dl>
                </>
              )}
            </div>
          </div>

          {project.publication && (
            <div className="panel ticks mt-12 flex flex-wrap items-center justify-between gap-4 p-5">
              <div>
                <p className="label text-accent!">Published research</p>
                <p className="mt-1.5 text-sm text-ink">{project.publication.journal}</p>
              </div>
              <a href={project.publication.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Read the paper <ArrowUpRight size={15} aria-hidden />
              </a>
            </div>
          )}

          <nav className="mt-14 grid gap-3 border-t border-line pt-6 sm:grid-cols-2" aria-label="Other projects">
            <button type="button" onClick={() => onNavigate(prev.id)} className="btn h-auto justify-start whitespace-normal! py-3! text-left">
              <ArrowLeft size={15} className="shrink-0" aria-hidden />
              <span>
                <span className="block opacity-60">Previous</span>
                {prev.short}
              </span>
            </button>
            <button type="button" onClick={() => onNavigate(next.id)} className="btn h-auto justify-end whitespace-normal! py-3! text-right">
              <span>
                <span className="block opacity-60">Next</span>
                {next.short}
              </span>
              <ArrowRight size={15} className="shrink-0" aria-hidden />
            </button>
          </nav>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
