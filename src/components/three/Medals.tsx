import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { gearGeometry, ringGeometry } from './geometry'
import type { Palette } from './palette'

const metals = {
  bronze: { face: '#b87440', rim: '#8f5327', ribbon: '#0b6f9a' },
  silver: { face: '#d3d9df', rim: '#9aa5b0', ribbon: '#0b8f83' },
}

function Medal({
  metal,
  x,
  phase,
  blueprint,
  animate,
}: {
  metal: keyof typeof metals
  x: number
  phase: number
  blueprint: boolean
  animate: boolean
}) {
  const coin = useRef<THREE.Group>(null!)
  const t = useRef(phase)
  const c = metals[metal]
  const geo = useMemo(
    () => ({
      rim: ringGeometry(1, 0.84, 0.18, 0.03),
      inner: ringGeometry(0.72, 0.66, 0.16, 0.01),
      emblem: gearGeometry(14, 0.07, 0.17, 0.16, 0),
      loop: new THREE.TorusGeometry(0.16, 0.035, 10, 28),
    }),
    [],
  )
  useFrame((_, dt) => {
    if (animate) t.current += Math.min(dt, 0.05)
    coin.current.rotation.y = animate ? t.current * 0.7 : phase * 0.4
    coin.current.position.y = Math.sin(t.current * 1.1) * 0.04
  })
  const face = (
    <meshStandardMaterial color={c.face} metalness={1} roughness={0.26} wireframe={blueprint} />
  )
  const rim = <meshStandardMaterial color={c.rim} metalness={1} roughness={0.34} wireframe={blueprint} />
  return (
    <group position={[x, -0.35, 0]}>
      {/* ribbon */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.3, 1.72, -0.05]} rotation={[0, 0, s * 0.3]}>
          <boxGeometry args={[0.42, 1.5, 0.03]} />
          <meshStandardMaterial color={c.ribbon} metalness={0.1} roughness={0.7} wireframe={blueprint} />
        </mesh>
      ))}
      <group ref={coin}>
        <mesh geometry={geo.loop} position={[0, 1.1, 0]}>
          {rim}
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.86, 0.86, 0.1, 64]} />
          {face}
        </mesh>
        <mesh geometry={geo.rim} castShadow>
          {rim}
        </mesh>
        <mesh geometry={geo.inner}>{rim}</mesh>
        <mesh geometry={geo.emblem}>{face}</mesh>
      </group>
    </group>
  )
}

export default function Medals({ blueprint, animate }: { blueprint: boolean; animate: boolean; palette: Palette }) {
  return (
    <group>
      <Medal metal="bronze" x={-1.75} phase={0} blueprint={blueprint} animate={animate} />
      <Medal metal="silver" x={1.75} phase={1.6} blueprint={blueprint} animate={animate} />
    </group>
  )
}
