import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { gearGeometry, plateGeometry, ringGeometry } from './geometry'
import type { Palette } from './palette'

const M = 0.1 // gear module shared by every gear so the teeth mesh
const N_MAIN = 28
const N_PINION = 12
const N_SECOND = 16
const N_THIRD = 20
const PHI = (200 * Math.PI) / 180 // direction from the main shaft to the third shaft

const pitchR = (n: number) => (M * n) / 2
const PINION_POS: [number, number] = [pitchR(N_MAIN) + pitchR(N_PINION), 0]
const D3 = pitchR(N_SECOND) + pitchR(N_THIRD)
const THIRD_POS: [number, number] = [D3 * Math.cos(PHI), D3 * Math.sin(PHI)]

/** Angle of a driven gear so its teeth sit in the gaps of the driver at contact direction `phi`. */
const meshAngle = (a: number, nA: number, nB: number, phi: number) =>
  -(a - phi) * (nA / nB) + phi + Math.PI - Math.PI / nB

type Props = { explode: number; blueprint: boolean; animate: boolean; palette: Palette }

/**
 * Hero model: a compound spur-gear train on a bearing plate.
 * Procedural concept geometry, built for this site. Not a project prototype.
 */
export default function GearAssembly({ explode, blueprint, animate, palette }: Props) {
  const main = useRef<THREE.Group>(null!)
  const pinion = useRef<THREE.Group>(null!)
  const third = useRef<THREE.Group>(null!)
  const layers = useRef<Record<string, THREE.Group | null>>({})
  const angle = useRef(0)
  const lastScroll = useRef(typeof window !== 'undefined' ? window.scrollY : 0)
  const e = useRef(explode)

  const geo = useMemo(
    () => ({
      main: gearGeometry(N_MAIN, M, 0.24, 0.2, 6),
      pinion: gearGeometry(N_PINION, M, 0.3, 0.14),
      second: gearGeometry(N_SECOND, M, 0.2, 0.2, 0),
      third: gearGeometry(N_THIRD, M, 0.2, 0.14, 5),
      plate: plateGeometry(5.5, 3.5, 0.28, 0.14, [
        [0, 0, 0.42],
        [PINION_POS[0], PINION_POS[1], 0.34],
        [THIRD_POS[0], THIRD_POS[1], 0.34],
        [-2.4, 1.4, 0.09],
        [2.4, 1.4, 0.09],
        [-2.4, -1.4, 0.09],
        [2.4, -1.4, 0.09],
        [1.1, 1.15, 0.3],
        [-0.9, 1.2, 0.2],
        [0.9, -1.2, 0.22],
      ]),
      raceOuter: ringGeometry(0.4, 0.31, 0.16),
      raceInner: ringGeometry(0.26, 0.19, 0.16),
      raceOuterS: ringGeometry(0.32, 0.25, 0.14),
      raceInnerS: ringGeometry(0.2, 0.135, 0.14),
      collar: ringGeometry(0.3, 0.2, 0.12),
      washer: ringGeometry(0.34, 0.2, 0.04, 0.006),
    }),
    [],
  )

  // Materials are created once and recoloured in place, so a theme or blueprint change is only a
  // uniform update and never swaps materials on the meshes.
  const mat = useMemo(() => {
    const mk = (roughness: number, metalness = 1) => new THREE.MeshStandardMaterial({ roughness, metalness })
    return { steel: mk(0.28), dark: mk(0.42), plate: mk(0.55, 0.9), accent: mk(0.3, 0.85), brass: mk(0.3), chrome: mk(0.12) }
  }, [])

  useLayoutEffect(() => {
    mat.steel.color.set(palette.steel)
    mat.dark.color.set(palette.darkSteel)
    mat.plate.color.set(palette.plate)
    mat.accent.color.set(palette.accent)
    mat.brass.color.set(palette.brass)
    mat.chrome.color.set(palette.chrome)
    Object.values(mat).forEach((m) => {
      if (m.wireframe !== blueprint) {
        m.wireframe = blueprint
        m.needsUpdate = true
      }
    })
  }, [mat, palette, blueprint])

  useEffect(
    () => () => {
      Object.values(mat).forEach((m) => m.dispose())
      Object.values(geo).forEach((g) => g.dispose())
    },
    [mat, geo],
  )

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05)
    // Scroll drives the train a little, like turning a crank
    const sy = window.scrollY
    const scrollKick = (sy - lastScroll.current) * 0.0016
    lastScroll.current = sy
    angle.current += (animate ? dt * 0.32 : 0) + scrollKick

    const a = angle.current
    main.current.rotation.z = a
    pinion.current.rotation.z = meshAngle(a, N_MAIN, N_PINION, 0)
    third.current.rotation.z = meshAngle(a, N_SECOND, N_THIRD, PHI)

    e.current = THREE.MathUtils.damp(e.current, explode, 6, dt)
    const k = e.current
    const L = layers.current
    if (L.plate) L.plate.position.z = -0.62 - k * 1.5
    if (L.bearings) L.bearings.position.z = -0.38 - k * 0.85
    if (L.front) L.front.position.z = 0.36 + k * 0.85
    if (L.collar) L.collar.position.z = 0.18 + k * 0.42
    if (L.caps) L.caps.position.z = 0.58 + k * 1.55
    if (L.shafts) L.shafts.scale.z = 1 + k * 1.15
  })

  const bearing = (x: number, y: number, small: boolean, key: string) => {
    const balls = small ? 8 : 10
    const rc = small ? 0.225 : 0.285
    return (
      <group key={key} position={[x, y, 0]}>
        <mesh geometry={small ? geo.raceOuterS : geo.raceOuter} material={mat.chrome} castShadow />
        <mesh geometry={small ? geo.raceInnerS : geo.raceInner} material={mat.chrome} />
        {Array.from({ length: balls }, (_, i) => {
          const t = (i / balls) * Math.PI * 2
          return (
            <mesh key={i} position={[rc * Math.cos(t), rc * Math.sin(t), 0]} material={mat.brass}>
              <sphereGeometry args={[small ? 0.032 : 0.036, 14, 10]} />
            </mesh>
          )
        })}
      </group>
    )
  }

  const shaft = (x: number, y: number, r: number, len: number, key: string) => (
    <mesh key={key} position={[x, y, 0.05]} rotation={[Math.PI / 2, 0, 0]} material={mat.chrome} castShadow>
      <cylinderGeometry args={[r, r, len, 32]} />
    </mesh>
  )

  return (
    <group>
      <group ref={(g) => void (layers.current.plate = g)}>
        <mesh geometry={geo.plate} material={mat.plate} receiveShadow castShadow />
        {[
          [-2.4, 1.4],
          [2.4, 1.4],
          [-2.4, -1.4],
          [2.4, -1.4],
        ].map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0.1]} rotation={[Math.PI / 2, 0, 0]} material={mat.steel}>
            <cylinderGeometry args={[0.13, 0.13, 0.1, 6]} />
          </mesh>
        ))}
      </group>

      <group ref={(g) => void (layers.current.bearings = g)}>
        {bearing(0, 0, false, 'b0')}
        {bearing(PINION_POS[0], PINION_POS[1], true, 'b1')}
        {bearing(THIRD_POS[0], THIRD_POS[1], true, 'b2')}
      </group>

      <group ref={(g) => void (layers.current.shafts = g)}>
        {shaft(0, 0, 0.19, 1.75, 's0')}
        {shaft(PINION_POS[0], PINION_POS[1], 0.135, 1.3, 's1')}
        {shaft(THIRD_POS[0], THIRD_POS[1], 0.135, 1.5, 's2')}
      </group>

      {/* Main shaft: driver gear (rear) and second-stage gear (front) turn together */}
      <group ref={main}>
        <mesh geometry={geo.main} material={mat.steel} castShadow receiveShadow />
        <group ref={(g) => void (layers.current.collar = g)}>
          <mesh geometry={geo.collar} material={mat.dark} />
        </group>
        <group ref={(g) => void (layers.current.front = g)}>
          <mesh geometry={geo.second} material={mat.accent} castShadow />
        </group>
      </group>

      <group ref={pinion} position={[PINION_POS[0], PINION_POS[1], 0]}>
        <mesh geometry={geo.pinion} material={mat.dark} castShadow />
      </group>

      {/* Third gear sits in the front plane and meshes with the second-stage gear */}
      <group position={[THIRD_POS[0], THIRD_POS[1], 0]}>
        <group ref={(g) => void (layers.current.front2 = g)}>
          <ThirdGear refGroup={third} layerRef={layers} geometry={geo.third} material={mat.steel} />
        </group>
      </group>

      <group ref={(g) => void (layers.current.caps = g)}>
        <mesh geometry={geo.washer} material={mat.chrome} position={[0, 0, -0.07]} />
        <mesh rotation={[Math.PI / 2, 0, 0]} material={mat.brass} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.14, 6]} />
        </mesh>
        <mesh position={[THIRD_POS[0], THIRD_POS[1], 0]} rotation={[Math.PI / 2, 0, 0]} material={mat.brass}>
          <cylinderGeometry args={[0.22, 0.22, 0.12, 6]} />
        </mesh>
        <mesh position={[PINION_POS[0], PINION_POS[1], -0.2]} rotation={[Math.PI / 2, 0, 0]} material={mat.brass}>
          <cylinderGeometry args={[0.22, 0.22, 0.12, 6]} />
        </mesh>
      </group>
    </group>
  )
}

/** The third gear follows the same Z offset as the front layer of the main shaft. */
function ThirdGear({
  refGroup,
  layerRef,
  geometry,
  material,
}: {
  refGroup: React.RefObject<THREE.Group>
  layerRef: React.RefObject<Record<string, THREE.Group | null>>
  geometry: THREE.BufferGeometry
  material: THREE.Material
}) {
  const wrap = useRef<THREE.Group>(null!)
  useFrame(() => {
    const front = layerRef.current.front
    if (front) wrap.current.position.z = front.position.z
  })
  return (
    <group ref={wrap}>
      <group ref={refGroup}>
        <mesh geometry={geometry} material={material} castShadow />
      </group>
    </group>
  )
}
