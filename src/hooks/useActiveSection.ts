import { useEffect, useState } from 'react'

/** Tracks which top-level section currently sits under a line 40% down the viewport. */
export function useActiveSection(fallback = 'home') {
  const [active, setActive] = useState(fallback)
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section[id]'))
    let raf = 0
    const measure = () => {
      raf = 0
      const line = window.innerHeight * 0.4
      let current = sections[0]
      for (const s of sections) {
        if (s.getBoundingClientRect().top <= line) current = s
        else break
      }
      // At the very bottom the last section wins even if it is short
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1]
      }
      if (current) setActive(current.dataset.nav ?? current.id)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
  return active
}
