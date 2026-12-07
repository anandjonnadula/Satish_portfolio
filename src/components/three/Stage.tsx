import { memo, useEffect, useRef, type ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { palettes, type Palette } from './palette'
import type { Control, SceneName, StageProps } from './types'
import GearAssembly from './GearAssembly'
import RobotModel from './RobotModel'
import TensileRig from './TensileRig'
import Medals from './Medals'
import WireGears from './WireGears'

type Setup = {
  camera: [number, number, number]
  fov: number
  base: [number, number]
  sway: number
  spin?: number
  shadowY?: number
  shadowScale?: number
}

const setups: Record<SceneName, Setup> = {
  gears: { camera: [0, 0, 9.2], fov: 34, base: [-0.2, -0.42], sway: 0.16, shadowY: -2.35, shadowScale: 11 },
  robot: { camera: [0, 1.5, 6.6], fov: 34, base: [0.18, -0.65], sway: 0.14, shadowY: -0.94, shadowScale: 8 },
  rig: { camera: [0, 0.75, 8.2], fov: 34, base: [0.02, -0.5], sway: 0.1, shadowY: -1.66, shadowScale: 7 },
  medals: { camera: [0, 0.35, 7.4], fov: 32, base: [0, 0], sway: 0 },
  wire: { camera: [0, 0, 8], fov: 40, base: [-0.75, 0.5], sway: 0.05 },
}

/** Applies drag rotation, pointer parallax and a slow sway to whatever it wraps. */
function Rig({
  control,
  setup,
  animate,
  explode,
  children,
}: {
  control: React.RefObject<Control>
  setup: Setup
  animate: boolean
  explode: number
  children: ReactNode
}) {
  const g = useRef<THREE.Group>(null!)
  const t = useRef(0)
  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05)
    if (animate) t.current += dt
    const c = control.current
    // Exploding turns the assembly side-on so the separation along the shaft axis reads clearly
    const ty = setup.base[1] * (1 + explode * 1.1) + c.ry + c.px * 0.22 + Math.sin(t.current * 0.35) * setup.sway
    const tx = setup.base[0] + c.rx - c.py * 0.1
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, ty, 5, dt)
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, tx, 5, dt)
  })
  return (
    <group ref={g} rotation={[setup.base[0], setup.base[1], 0]}>
      {children}
    </group>
  )
}

/** Keeps the framing sensible on narrow canvases by pulling the camera back. */
function ResponsiveCamera({ setup }: { setup: Setup }) {
  const { camera, size } = useThree()
  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1)
    const k = aspect < 1.15 ? Math.min(1.15 / aspect, 1.7) : 1
    camera.position.set(setup.camera[0], setup.camera[1], setup.camera[2] * k)
    camera.lookAt(0, 0, 0)
    camera.updateProjectionMatrix()
  }, [camera, size, setup])
  return null
}

/**
 * Procedural studio environment (no network HDRI). It takes no props and is memoised, so it is built
 * exactly once per canvas: switching theme, dragging a slider or hovering a part never rebuilds the
 * reflection map, which is what keeps the metal surfaces stable.
 */
const Studio = memo(function Studio() {
  return (
    <Environment resolution={256} frames={1}>
      <color attach="background" args={['#66707c']} />
      <Lightformer form="rect" intensity={4.6} position={[0, 6, 1]} scale={[12, 5, 1]} target={ORIGIN} />
      <Lightformer form="rect" intensity={2.8} position={[7, 1, 4]} scale={[3, 9, 1]} target={ORIGIN} />
      <Lightformer form="rect" intensity={1} color="#38b6e8" position={[-7, 0, 3]} scale={[2.5, 9, 1]} target={ORIGIN} />
      <Lightformer form="rect" intensity={1.8} position={[0, -5, 3]} scale={[12, 3, 1]} target={ORIGIN} />
      <Lightformer form="ring" intensity={2.4} position={[0, 1, 9]} scale={3.5} target={ORIGIN} />
    </Environment>
  )
})
const ORIGIN: [number, number, number] = [0, 0, 0]

/** Theme-dependent lighting: plain lights plus the strength of the (fixed) environment. */
function ThemeLights({ palette, dark }: { palette: Palette; dark: boolean }) {
  const scene = useThree((s) => s.scene)
  const invalidate = useThree((s) => s.invalidate)
  useEffect(() => {
    scene.environmentIntensity = dark ? 0.62 : 1.75
    invalidate()
  }, [scene, dark, invalidate])
  return (
    <>
      <ambientLight intensity={dark ? 0.25 : 0.7} />
      <directionalLight position={[4, 6, 5]} intensity={dark ? 1.6 : 2} />
      <directionalLight position={[-5, 2, -3]} intensity={0.3} color={palette.accent} />
    </>
  )
}

const noop = () => {}

/** Reports the first drawn frame, and a lost WebGL context, back to the DOM host. */
function Lifecycle({ onReady, onContextLost }: { onReady?: () => void; onContextLost?: () => void }) {
  const gl = useThree((s) => s.gl)
  const scene = useThree((s) => s.scene)
  const camera = useThree((s) => s.camera)
  // Draw one frame directly (not via the animation loop) and only then reveal the canvas. This works
  // even while the render loop is paused or the tab is throttled, so the placeholder can never get stuck.
  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        gl.render(scene, camera)
      } catch {
        /* the render loop will draw the first frame instead */
      }
      onReady?.()
    }, 60)
    return () => window.clearTimeout(id)
  }, [gl, scene, camera, onReady])
  useEffect(() => {
    const el = gl.domElement
    const lost = (e: Event) => {
      e.preventDefault()
      onContextLost?.()
    }
    el.addEventListener('webglcontextlost', lost)
    return () => el.removeEventListener('webglcontextlost', lost)
  }, [gl, onContextLost])
  return null
}

export default function Stage(props: StageProps) {
  const { scene, theme, blueprint, animate, lowPower, running, control } = props
  const setup = setups[scene]
  const palette = palettes[theme]
  const dark = theme === 'dark'

  return (
    <Canvas
      dpr={[1, lowPower ? 1.5 : 2]}
      frameloop={running ? 'always' : 'never'}
      camera={{ position: setup.camera, fov: setup.fov, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Lifecycle onReady={props.onReady} onContextLost={props.onContextLost} />
      <ResponsiveCamera setup={setup} />
      {scene !== 'wire' && <Studio />}
      {scene !== 'wire' && <ThemeLights palette={palette} dark={dark} />}
      <Rig control={control} setup={setup} animate={animate} explode={props.explode ?? 0}>
        {scene === 'gears' && (
          <GearAssembly explode={props.explode ?? 0} blueprint={blueprint} animate={animate} palette={palette} />
        )}
        {scene === 'robot' && (
          <RobotModel
            explode={props.explode ?? 0}
            blueprint={blueprint}
            animate={animate}
            palette={palette}
            activePart={props.activePart ?? null}
            onPart={props.onPart ?? noop}
          />
        )}
        {scene === 'rig' && <TensileRig blueprint={blueprint} animate={animate} palette={palette} />}
        {scene === 'medals' && <Medals blueprint={blueprint} animate={animate} palette={palette} />}
        {scene === 'wire' && <WireGears animate={animate} palette={palette} />}
      </Rig>
      {setup.shadowY !== undefined && !lowPower && !blueprint && (
        <ContactShadows
          position={[0, setup.shadowY, 0]}
          scale={setup.shadowScale}
          opacity={dark ? 0.55 : 0.28}
          blur={2.6}
          far={4.5}
          resolution={512}
          frames={scene === 'rig' ? 1 : Infinity}
        />
      )}
    </Canvas>
  )
}
