import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUp } from 'lucide-react'
import { navItems, profile } from '../../data/content'
import { useFinePointer, usePrefersReducedMotion } from '../../hooks/useMedia'

export function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.9)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#home"
          aria-label="Back to top"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          className="glass fixed bottom-5 right-5 z-40 grid size-11 place-items-center text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <ArrowUp size={18} aria-hidden />
        </motion.a>
      )}
    </AnimatePresence>
  )
}

/** Fixed drawing-sheet furniture shown only in blueprint mode (visibility is controlled in CSS). */
export function BlueprintOverlay() {
  return (
    <div className="bp-overlay pointer-events-none fixed inset-0 z-30" aria-hidden>
      <div className="grid-bg absolute inset-0 opacity-90" />
      <div className="absolute inset-2 border border-accent/40" />
      <div
        className="absolute inset-x-2 top-2 h-2.5 opacity-70"
        style={{ backgroundImage: 'repeating-linear-gradient(90deg, var(--accent) 0 1px, transparent 1px 24px)' }}
      />
      <div
        className="absolute inset-y-2 left-2 w-2.5 opacity-70"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg, var(--accent) 0 1px, transparent 1px 24px)' }}
      />
      <div className="glass absolute bottom-2 left-2 hidden border-accent/50! sm:grid sm:grid-cols-[auto_auto]">
        {[
          ['Drawing', 'JSR-PORTFOLIO'],
          ['Mode', 'Blueprint'],
          ['Scale', '1 : 1'],
          ['Sheet', '1 / 1'],
        ].map(([k, v]) => (
          <div key={k} className="border-b border-r border-line px-3 py-1.5 last:border-r-0 nth-[n+3]:border-b-0 even:border-r-0">
            <span className="label block text-[0.5625rem]!">{k}</span>
            <span className="label block text-accent!">{v}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** Subtle trailing ring that reacts to interactive targets. The native cursor stays visible. */
export function CustomCursor() {
  const fine = useFinePointer()
  const reduced = usePrefersReducedMotion()
  const ring = useRef<HTMLDivElement>(null)
  const tag = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!fine || reduced) return
    const el = ring.current
    if (!el) return
    let x = -100
    let y = -100
    let tx = x
    let ty = y
    let scale = 1
    let ts = 1
    let raf = 0
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      tx = e.clientX
      ty = e.clientY
      el.style.opacity = '1'
      const t = e.target as Element | null
      const drag = t?.closest?.('[data-cursor="drag"]')
      const hit = t?.closest?.('a, button, [role="tab"], input, textarea, label')
      ts = drag ? 2.1 : hit ? 1.6 : 1
      if (tag.current) tag.current.style.opacity = drag && !hit ? '1' : '0'
    }
    const leave = () => (el.style.opacity = '0')
    const tick = () => {
      x += (tx - x) * 0.2
      y += (ty - y) * 0.2
      scale += (ts - scale) * 0.18
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
      cancelAnimationFrame(raf)
    }
  }, [fine, reduced])

  if (!fine || reduced) return null
  return (
    <div
      ref={ring}
      className="pointer-events-none fixed left-0 top-0 z-[100] grid size-7 place-items-center border border-accent opacity-0 transition-opacity duration-300"
      aria-hidden
    >
      <span ref={tag} className="font-mono text-[5px] uppercase tracking-widest text-accent opacity-0 transition-opacity">
        Drag
      </span>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg2">
      <div className="shell flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-xl font-semibold uppercase text-ink">{profile.name}</p>
          <p className="label mt-1.5">{profile.role}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {navItems.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="label transition-colors hover:text-accent">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <p className="shell label py-4">
          &copy; {new Date().getFullYear()} {profile.name}. 3D models on this site are procedural concept illustrations.
        </p>
      </div>
    </footer>
  )
}
