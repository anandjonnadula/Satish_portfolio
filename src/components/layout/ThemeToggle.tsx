import { motion } from 'motion/react'
import { useAppState } from '../../hooks/useAppState'

/** Animated sun/moon switch. */
export default function ThemeToggle() {
  const { theme, toggleTheme } = useAppState()
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={`Dark theme ${dark ? 'on' : 'off'}. Switch to ${dark ? 'light' : 'dark'} theme`}
      title={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={toggleTheme}
      className="relative flex h-9 w-[3.75rem] shrink-0 items-center border border-line bg-bg2 px-1 transition-colors hover:border-accent"
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 480, damping: 32 }}
        className="grid size-7 place-items-center bg-accent text-on-accent"
        style={{ marginLeft: dark ? 'auto' : 0 }}
      >
        <motion.svg
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          animate={{ rotate: dark ? 0 : 90 }}
          transition={{ duration: 0.5 }}
          aria-hidden
        >
          {dark ? (
            <path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" />
          ) : (
            <>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
            </>
          )}
        </motion.svg>
      </motion.span>
    </button>
  )
}
