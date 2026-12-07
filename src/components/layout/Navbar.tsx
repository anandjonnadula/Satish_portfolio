import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { Grid3x3, Menu, X } from 'lucide-react'
import { navItems, profile } from '../../data/content'
import { useAppState } from '../../hooks/useAppState'
import { useActiveSection } from '../../hooks/useActiveSection'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const active = useActiveSection()
  const { blueprint, toggleBlueprint } = useAppState()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const drawer = useRef<HTMLDivElement>(null)
  const menuBtn = useRef<HTMLButtonElement>(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  // Drawer: lock scroll, close on Escape or when the viewport grows to desktop
  useEffect(() => {
    if (!open) return
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    drawer.current?.querySelector<HTMLElement>('a')?.focus()
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const mq = window.matchMedia('(min-width: 1024px)')
    const wide = () => mq.matches && setOpen(false)
    window.addEventListener('keydown', key)
    mq.addEventListener('change', wide)
    const btn = menuBtn.current
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', key)
      mq.removeEventListener('change', wide)
      btn?.focus()
    }
  }, [open])

  const bpButton = (
    <button
      type="button"
      aria-pressed={blueprint}
      onClick={toggleBlueprint}
      title="Blueprint mode: show the drawing grid and sheet markings"
      className={`flex h-9 shrink-0 items-center gap-2 border px-2.5 font-mono text-[0.6875rem] uppercase tracking-widest transition-colors hover:border-accent hover:text-accent ${
        blueprint ? 'border-accent bg-accent/10 text-accent' : 'border-line text-mute'
      }`}
    >
      <Grid3x3 size={15} aria-hidden />
      <span className="hidden xl:inline">Blueprint</span>
      <span className="sr-only xl:hidden">Blueprint mode</span>
    </button>
  )

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a href="#about" className="btn btn-primary sr-only focus:not-sr-only! focus:absolute! focus:left-3 focus:top-3 focus:z-10">
        Skip to content
      </a>
      <div className={`transition-colors duration-300 ${scrolled || open ? 'glass border-x-0 border-t-0' : 'border-b border-transparent'}`}>
        <div className="shell flex h-16 items-center justify-between gap-4">
          <a href="#home" className="flex shrink-0 items-center gap-3" aria-label={`${profile.name}, home`}>
            <span className="grid size-9 place-items-center border border-accent font-mono text-xs font-medium tracking-wider text-accent">
              {profile.initials}
            </span>
            <span className="hidden whitespace-nowrap leading-none sm:block lg:hidden xl:block">
              <span className="block font-display text-[1.0625rem] font-semibold uppercase tracking-wide text-ink">{profile.shortName}</span>
              <span className="label mt-1 block text-[0.5938rem]!">Mechanical Engineer</span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center whitespace-nowrap">
              {navItems.map((n) => {
                const on = active === n.id
                return (
                  <li key={n.id}>
                    <a
                      href={`#${n.id}`}
                      aria-current={on ? 'true' : undefined}
                      className={`relative block px-3 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] transition-colors xl:px-3.5 ${
                        on ? 'text-accent' : 'text-mute hover:text-ink'
                      }`}
                    >
                      {n.label}
                      {on && <motion.span layoutId="nav-marker" className="absolute inset-x-3 -bottom-px h-px bg-accent xl:inset-x-3.5" />}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {bpButton}
            <ThemeToggle />
            <button
              ref={menuBtn}
              type="button"
              className="grid size-9 place-items-center border border-line text-ink transition-colors hover:border-accent hover:text-accent lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-drawer"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll progress */}
      <motion.div className="h-0.5 origin-left bg-accent" style={{ scaleX: progress }} aria-hidden />

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 top-16 -z-10 bg-black/50 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.div
              id="mobile-drawer"
              ref={drawer}
              className="grid-bg fixed bottom-0 right-0 top-16 w-[min(22rem,100%)] overflow-y-auto border-l border-line bg-bg lg:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.38, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <nav aria-label="Mobile">
                <ul>
                  {navItems.map((n, i) => (
                    <li key={n.id} className="border-b border-line">
                      <a
                        href={`#${n.id}`}
                        onClick={() => setOpen(false)}
                        aria-current={active === n.id ? 'true' : undefined}
                        className={`flex items-baseline gap-4 px-6 py-4 font-display text-2xl font-semibold uppercase ${
                          active === n.id ? 'text-accent' : 'text-ink'
                        }`}
                      >
                        <span className="label w-6">{String(i).padStart(2, '0')}</span>
                        {n.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="p-6">
                <a href={profile.resumeFile} download className="btn btn-primary w-full">
                  Download Resume
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
