import { lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useAppState } from '../../hooks/useAppState'
import { hasWebGL, useInView, useIsMobile, usePrefersReducedMotion } from '../../hooks/useMedia'
import type { Control, SceneName } from './types'

// three.js, R3F and every scene live in one lazily loaded chunk.
const Stage = lazy(() => import('./Stage'))

type Props = {
  scene: SceneName
  label: string
  className?: string
  fallback: ReactNode
  interactive?: boolean
  explode?: number
  activePart?: string | null
  onPart?: (id: string | null) => void
}

/**
 * DOM host for a 3D scene. Mounts the canvas only once it nears the viewport, pauses rendering
 * when off-screen, handles drag-to-rotate (horizontal drags on touch so the page still scrolls),
 * and shows a static drawing when WebGL is unavailable or still loading.
 */
export default function SceneFrame({
  scene,
  label,
  className = '',
  fallback,
  interactive = true,
  explode,
  activePart,
  onPart,
}: Props) {
  // Blueprint mode restyles the page only; 3D models always render as solids.
  const { theme } = useAppState()
  const reduced = usePrefersReducedMotion()
  const mobile = useIsMobile()
  const { ref, seen, visible } = useInView<HTMLDivElement>('240px')
  const host = useRef<HTMLDivElement | null>(null)
  const control = useRef<Control>({ rx: 0, ry: 0, px: 0, py: 0 })
  const drag = useRef<{ id: number; x: number; y: number; touch: boolean } | null>(null)
  const webgl = hasWebGL()
  // `ready` flips when the canvas has drawn its first frame; until then the line drawing stays visible
  // underneath so there is never an empty frame. The swap is instant (no CSS fade that could stall). `epoch` remounts the canvas if the GPU context is lost.
  const [ready, setReady] = useState(false)
  const [epoch, setEpoch] = useState(0)
  const [failures, setFailures] = useState(0)
  const onReady = useCallback(() => setReady(true), [])
  const onContextLost = useCallback(() => {
    setReady(false)
    setFailures((n) => n + 1)
    window.setTimeout(() => setEpoch((n) => n + 1), 400)
  }, [])
  const use3D = webgl && seen && failures < 3

  // Subtle parallax from the pointer position, desktop only
  useEffect(() => {
    if (!visible || reduced || mobile) return
    const move = (e: PointerEvent) => {
      const r = host.current?.getBoundingClientRect()
      if (!r) return
      control.current.px = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)))
      control.current.py = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [visible, reduced, mobile])

  const onDown = (e: React.PointerEvent) => {
    if (!interactive) return
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, touch: e.pointerType === 'touch' }
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    control.current.ry += (e.clientX - d.x) * 0.008
    if (!d.touch) control.current.rx = Math.max(-0.7, Math.min(0.7, control.current.rx + (e.clientY - d.y) * 0.006))
    d.x = e.clientX
    d.y = e.clientY
  }
  const onUp = () => {
    drag.current = null
  }
  const onKey = (e: React.KeyboardEvent) => {
    if (!interactive) return
    if (e.key === 'ArrowLeft') control.current.ry -= 0.2
    else if (e.key === 'ArrowRight') control.current.ry += 0.2
    else if (e.key === 'ArrowUp') control.current.rx = Math.max(-0.7, control.current.rx - 0.12)
    else if (e.key === 'ArrowDown') control.current.rx = Math.min(0.7, control.current.rx + 0.12)
    else if (e.key === 'Home') control.current.rx = control.current.ry = 0
    else return
    e.preventDefault()
  }

  return (
    <div
      ref={(el) => {
        host.current = el
        ref(el)
      }}
      className={`relative select-none ${interactive ? 'cursor-grab active:cursor-grabbing' : ''} ${className}`}
      style={{ touchAction: interactive ? 'pan-y' : 'auto' }}
      role={interactive ? 'application' : 'img'}
      aria-label={interactive ? `${label}. Drag or use arrow keys to rotate.` : label}
      tabIndex={interactive ? 0 : undefined}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onDoubleClick={() => interactive && (control.current.rx = control.current.ry = 0)}
      onKeyDown={onKey}
      data-cursor={interactive ? 'drag' : undefined}
    >
      {use3D ? (
        <>
          {/* The canvas is always fully visible. While it starts up there is only a quiet text label,
              never a line drawing, so the model is only ever seen as a solid. */}
          {!ready && (
            <span className="label pointer-events-none absolute inset-0 grid place-items-center opacity-60" aria-hidden>
              {label ? 'Loading 3D model' : ''}
            </span>
          )}
          <Suspense fallback={null}>
            <div className="absolute inset-0" data-stage>
              <Stage
                key={epoch}
                scene={scene}
                theme={theme}
                blueprint={false}
                animate={!reduced}
                lowPower={mobile}
                running={visible}
                control={control}
                explode={explode}
                activePart={activePart}
                onPart={onPart}
                onReady={onReady}
                onContextLost={onContextLost}
              />
            </div>
          </Suspense>
        </>
      ) : (
        // Static drawing only where 3D genuinely cannot run (no WebGL, or not yet scrolled near)
        <div className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden>
          {webgl && failures < 3 ? null : fallback}
        </div>
      )}
    </div>
  )
}
