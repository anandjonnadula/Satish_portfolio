import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { gearGeometry } from './geometry'
import type { Palette } from './palette'

/** Blueprint-style edge drawing of a meshing gear pair, used as a quiet backdrop. */
export default function WireGears({ animate, palette }: { animate: boolean; palette: Palette }) {
  const a = useRef<THREE.LineSegments>(null!)
  const b = useRef<THREE.LineSegments>(null!)
  const angle = useRef(0)
  const nA = 30
  const nB = 16
  const m = 0.14
  const geo = useMemo(
    () => ({
      a: new THREE.EdgesGeometry(gearGeometry(nA, m, 0.4, 0.35, 6), 25),
      b: new THREE.EdgesGeometry(gearGeometry(nB, m, 0.4, 0.25, 4), 25),
    }),
    [],
  )
  const d = (m * (nA + nB)) / 2
  useFrame((_, dt) => {
    if (animate) angle.current += Math.min(dt, 0.05) * 0.12
    a.current.rotation.z = angle.current
    b.current.rotation.z = -angle.current * (nA / nB) + Math.PI - Math.PI / nB
  })
  return (
    <group>
      <lineSegments ref={a} geometry={geo.a}>
        <lineBasicMaterial color={palette.line} transparent opacity={0.55} />
      </lineSegments>
      <lineSegments ref={b} geometry={geo.b} position={[d, 0, 0]}>
        <lineBasicMaterial color={palette.accent2} transparent opacity={0.55} />
      </lineSegments>
    </group>
  )
}
