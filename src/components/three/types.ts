import type { RefObject } from 'react'
import type { Theme } from '../../hooks/useAppState'

/** Mutable pointer state shared between the DOM wrapper and the 3D rig. */
export type Control = { rx: number; ry: number; px: number; py: number }

export type SceneName = 'gears' | 'robot' | 'rig' | 'medals' | 'wire'

export type StageProps = {
  scene: SceneName
  theme: Theme
  blueprint: boolean
  animate: boolean
  lowPower: boolean
  running: boolean
  control: RefObject<Control>
  explode?: number
  activePart?: string | null
  onPart?: (id: string | null) => void
  /** Called once the first frame has actually been drawn. */
  onReady?: () => void
  /** Called if the browser drops the WebGL context. */
  onContextLost?: () => void
}
