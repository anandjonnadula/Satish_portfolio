import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { dogboneHalfGeometry, DOGBONE_HALF_LENGTH as L } from './geometry'
import type { Palette } from './palette'

type Props = { blueprint: boolean; animate: boolean; palette: Palette }

const CYCLE = 9 // seconds for one load-to-failure loop
const MAX_STRAIN = 0.13

/**
 * Illustrative universal testing machine pulling an epoxy-bonded specimen in tension.
 * The motion is a visual explanation of a tensile test, not measured data.
 */
export default function TensileRig({ blueprint, animate, palette }: Props) {
  const t = useRef(0)
  const cross = useRef<THREE.Group>(null!)
  const top = useRef<THREE.Mesh>(null!)
  const bottom = useRef<THREE.Mesh>(null!)
  const bond = useRef<THREE.Mesh>(null!)
  const half = useMemo(() => dogboneHalfGeometry(), [])

  const baseY = -1.35
  const lowerGripY = baseY + 0.55

  useFrame((_, dtRaw) => {
    if (animate) t.current = (t.current + Math.min(dtRaw, 0.05)) % CYCLE
    const p = animate ? t.current / CYCLE : 0.25
    let strain = 0
    let lift = 0
    let broken = false
    if (p < 0.62) {
      strain = (p / 0.62) * MAX_STRAIN
      lift = 2 * L * strain
    } else if (p < 0.88) {
      broken = true
      lift = 2 * L * MAX_STRAIN + (p - 0.62) * 0.35
    } else {
      const back = 1 - (p - 0.88) / 0.12
      lift = (2 * L * MAX_STRAIN + 0.26 * 0.35) * back
      broken = back > 0.05
    }
    const s = broken ? 1 : 1 + strain
    bottom.current.scale.y = s
    top.current.scale.y = s
    cross.current.position.y = lowerGripY + 2 * L + lift
    bond.current.visible = !broken
    bond.current.position.y = lowerGripY + L * s
  })

  const m = (color: string, rough = 0.35, metal = 0.95) => (
    <meshStandardMaterial color={color} roughness={rough} metalness={metal} wireframe={blueprint} />
  )

  return (
    <group>
      {/* base and frame */}
      <mesh position={[0, baseY - 0.12, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.3, 0.34, 1.1]} />
        {m(palette.darkSteel, 0.5)}
      </mesh>
      <mesh position={[0, baseY + 0.07, 0]}>
        <boxGeometry args={[2.1, 0.05, 0.95]} />
        {m(palette.steel, 0.3)}
      </mesh>
      {[-0.85, 0.85].map((x) => (
        <mesh key={x} position={[x, baseY + 1.95, 0]} castShadow>
          <cylinderGeometry args={[0.075, 0.075, 3.8, 24]} />
          {m(palette.chrome, 0.14)}
        </mesh>
      ))}
      <mesh position={[0, baseY + 3.9, 0]} castShadow>
        <boxGeometry args={[2.1, 0.26, 0.5]} />
        {m(palette.darkSteel, 0.45)}
      </mesh>

      {/* fixed lower grip */}
      <group position={[0, lowerGripY, 0]}>
        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[0.12, 0.16, 0.4, 20]} />
          {m(palette.steel)}
        </mesh>
        {[-0.11, 0.11].map((z) => (
          <mesh key={z} position={[0, 0.16, z]}>
            <boxGeometry args={[0.56, 0.42, 0.1]} />
            {m(palette.darkSteel, 0.4)}
          </mesh>
        ))}
        <mesh ref={bottom} geometry={half}>
          <meshStandardMaterial color={palette.accent} roughness={0.6} metalness={0.1} wireframe={blueprint} />
        </mesh>
      </group>

      {/* epoxy bond line between the two printed halves */}
      <mesh ref={bond}>
        <boxGeometry args={[0.2, 0.03, 0.09]} />
        <meshStandardMaterial color="#f2b950" roughness={0.25} metalness={0.1} emissive="#f2b950" emissiveIntensity={0.35} />
      </mesh>

      {/* moving crosshead with the upper grip and load cell */}
      <group ref={cross}>
        <mesh ref={top} geometry={half} rotation={[0, 0, Math.PI]}>
          <meshStandardMaterial color={palette.accent2} roughness={0.6} metalness={0.1} wireframe={blueprint} />
        </mesh>
        {[-0.11, 0.11].map((z) => (
          <mesh key={z} position={[0, -0.16, z]}>
            <boxGeometry args={[0.56, 0.42, 0.1]} />
            {m(palette.darkSteel, 0.4)}
          </mesh>
        ))}
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.15, 0.11, 0.36, 20]} />
          {m(palette.brass, 0.3)}
        </mesh>
        <mesh position={[0, 0.52, 0]} castShadow>
          <boxGeometry args={[1.95, 0.24, 0.44]} />
          {m(palette.steel, 0.3)}
        </mesh>
        {[-0.85, 0.85].map((x) => (
          <mesh key={x} position={[x, 0.52, 0]}>
            <cylinderGeometry args={[0.13, 0.13, 0.3, 20]} />
            {m(palette.darkSteel, 0.4)}
          </mesh>
        ))}
      </group>
    </group>
  )
}
