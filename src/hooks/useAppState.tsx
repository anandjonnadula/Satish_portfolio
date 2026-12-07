import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react'

export type Theme = 'dark' | 'light'

type AppState = {
  theme: Theme
  toggleTheme: () => void
  blueprint: boolean
  toggleBlueprint: () => void
}

const Ctx = createContext<AppState | null>(null)

const read = (key: string) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* storage unavailable: preference lasts for this visit only */
  }
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => (read('jsr-theme') === 'light' ? 'light' : 'dark'))
  const [blueprint, setBlueprint] = useState(() => read('jsr-blueprint') === 'on')

  useLayoutEffect(() => {
    const root = document.documentElement
    if (root.getAttribute('data-theme') !== theme) {
      // Flip every colour in one frame: pause transitions, switch, force a style flush, resume.
      root.classList.add('theme-switching')
      root.setAttribute('data-theme', theme)
      void getComputedStyle(root).backgroundColor
      const id = window.setTimeout(() => root.classList.remove('theme-switching'), 80)
      write('jsr-theme', theme)
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0A0D12' : '#F5F8FC')
      return () => {
        window.clearTimeout(id)
        root.classList.remove('theme-switching')
      }
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0A0D12' : '#F5F8FC')
    write('jsr-theme', theme)
  }, [theme])

  useEffect(() => {
    if (blueprint) document.documentElement.setAttribute('data-blueprint', 'on')
    else document.documentElement.removeAttribute('data-blueprint')
    write('jsr-blueprint', blueprint ? 'on' : 'off')
  }, [blueprint])

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])
  const toggleBlueprint = useCallback(() => setBlueprint((b) => !b), [])

  const value = useMemo(
    () => ({ theme, toggleTheme, blueprint, toggleBlueprint }),
    [theme, toggleTheme, blueprint, toggleBlueprint],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useAppState() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useAppState must be used inside AppStateProvider')
  return v
}
