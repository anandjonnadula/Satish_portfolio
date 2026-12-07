import { createContext, useContext, useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Palette } from './palette'

type Ctx = { active: boolean; blueprint: boolean; accent: string }
const PartCtx = createContext<Ctx>({ active: false, blueprint: false, accent: '#00c2ff' })

function Mat({
  color,
  metalness = 0.9,
  roughness = 0.35,
  transparent,
  opacity,
}: {
  color: string
  metalness?: number
  roughness?: number
  transparent?: boolean
  opacity?: number
}) {
  const { active, blueprint, accent } = useContext(PartCtx)
  return (
    <meshStandardMaterial
      color={color}
      metalness={metalness}
      roughness={roughness}
      wireframe={blueprint}
      transparent={transparent}
      opacity={opacity}
      emissive={active ? accent : '#000000'}
      emissiveIntensity={active ? 0.9 : 0}
    />
  )
}

type Props = {
  explode: number
  blueprint: boolean
  animate: boolean
  palette: Palette
  activePart: string | null
  onPart: (id: string | null) => void
}

/**
 * Concept model of the fire-fighting robot's system layout.
 * Procedural geometry created for this website; it is not the prototype's CAD.
 */
export default function RobotModel({ explode, blueprint, animate, palette, activePart, onPart }: Props) {
  const e = useRef(explode)
  const t = useRef(0)
  const groups = useRef<Record<string, THREE.Group | null>>({})
  const wheels = useRef<(THREE.Group | null)[]>([])
  const root = useRef<THREE.Group>(null!)
  const pan = useRef<THREE.Group>(null!)
  const tilt = useRef<THREE.Group>(null!)

  const wheelPos = useMemo<[number, number, number][]>(
    () => [
      [0.78, 0, 0.86],
      [-0.78, 0, 0.86],
      [0.78, 0, -0.86],
      [-0.78, 0, -0.86],
    ],
    [],
  )

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05)
    if (animate) t.current += dt
    e.current = THREE.MathUtils.damp(e.current, explode, 6, dt)
    const k = e.current
    const G = groups.current
    // Shrink and lower the model as it separates so the exploded stack stays inside the viewport
    root.current.scale.setScalar(1 - k * 0.3)
    root.current.position.y = -0.55 - k * 0.5
    if (G.upper) G.upper.position.y = 0.46 + k * 0.75
    if (G.controller) G.controller.position.y = 0.08 + k * 0.35
    if (G.tank) G.tank.position.y = 0.5 + k * 1.55
    if (G.nozzle) G.nozzle.position.set(0.62 + k * 0.25, 0.5 + k * 1.35, 0)
    if (G.sensors) G.sensors.position.x = 1.22 + k * 0.55
    wheels.current.forEach((w, i) => {
      if (!w) return
      const side = wheelPos[i][2] > 0 ? 1 : -1
      w.position.z = wheelPos[i][2] + side * k * 0.55
      const wheel = w.children[0]
      if (wheel && animate) wheel.rotation.z -= dt * 1.4 * (1 - k)
    })
    pan.current.rotation.y = Math.sin(t.current * 0.9) * 0.55
    tilt.current.rotation.z = 0.12 + Math.sin(t.current * 1.3) * 0.16
  })

  const part = (id: string, children: ReactNode) => (
    <PartCtx.Provider value={{ active: activePart === id, blueprint, accent: palette.accent }}>
      <group
        onPointerOver={(ev) => {
          ev.stopPropagation()
          onPart(id)
        }}
        onPointerOut={() => onPart(null)}
      >
        {children}
      </group>
    </PartCtx.Provider>
  )

  return (
    <group ref={root} position={[0, -0.55, 0]}>
      {/* CHASSIS: lower plate + upper deck with standoffs */}
      {part(
        'chassis',
        <>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.5, 0.07, 1.36]} />
            <Mat color={palette.darkSteel} roughness={0.45} />
          </mesh>
          <mesh position={[1.27, 0.02, 0]} castShadow>
            <boxGeometry args={[0.06, 0.2, 1.36]} />
            <Mat color={palette.steel} />
          </mesh>
          <group ref={(g) => void (groups.current.upper = g)} position={[0, 0.46, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[2.1, 0.05, 1.16]} />
              <Mat color={palette.steel} roughness={0.3} />
            </mesh>
            {[
              [0.95, 0.5],
              [-0.95, 0.5],
              [0.95, -0.5],
              [-0.95, -0.5],
            ].map(([x, z], i) => (
              <mesh key={i} position={[x, -0.23, z]}>
                <cylinderGeometry args={[0.035, 0.035, 0.46, 6]} />
                <Mat color={palette.brass} roughness={0.3} />
              </mesh>
            ))}
          </group>
        </>,
      )}

      {/* DRIVE: wheels and DC gear motors */}
      {part(
        'drive',
        wheelPos.map((p, i) => {
          const side = p[2] > 0 ? 1 : -1
          return (
            <group key={i} ref={(g) => void (wheels.current[i] = g)} position={p}>
              <group>
                <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
                  <cylinderGeometry args={[0.36, 0.36, 0.24, 36]} />
                  <Mat color={palette.rubber} metalness={0.1} roughness={0.85} />
                </mesh>
                <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, side * 0.005]}>
                  <cylinderGeometry args={[0.2, 0.2, 0.26, 6]} />
                  <Mat color={palette.accent} metalness={0.8} roughness={0.3} />
                </mesh>
              </group>
              <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -side * 0.4]}>
                <cylinderGeometry args={[0.13, 0.13, 0.44, 20]} />
                <Mat color={palette.brass} roughness={0.35} />
              </mesh>
              <mesh position={[0, 0, -side * 0.2]}>
                <boxGeometry args={[0.24, 0.26, 0.14]} />
                <Mat color={palette.steel} />
              </mesh>
            </group>
          )
        }),
      )}

      {/* FLAME SENSORS: forward array */}
      {part(
        'sensors',
        <group ref={(g) => void (groups.current.sensors = g)} position={[1.22, 0.16, 0]}>
          <mesh position={[0.05, 0, 0]}>
            <boxGeometry args={[0.04, 0.16, 1.0]} />
            <Mat color="#1d5c3f" metalness={0.3} roughness={0.6} />
          </mesh>
          {[-0.36, 0, 0.36].map((z, i) => (
            <group key={i} position={[0.1, 0, z]} rotation={[0, -z * 0.9, 0]}>
              <mesh rotation={[0, 0, Math.PI / 2]} position={[0.07, 0, 0]}>
                <cylinderGeometry args={[0.045, 0.045, 0.14, 14]} />
                <Mat color="#0b0e12" metalness={0.2} roughness={0.25} />
              </mesh>
              <mesh position={[0.15, 0, 0]}>
                <sphereGeometry args={[0.045, 14, 10]} />
                <meshStandardMaterial
                  color="#ff7a3d"
                  emissive="#ff5a1f"
                  emissiveIntensity={blueprint ? 0 : 1.4}
                  wireframe={blueprint}
                />
              </mesh>
            </group>
          ))}
        </group>,
      )}

      {/* MICROCONTROLLER board on the lower deck */}
      {part(
        'controller',
        <group ref={(g) => void (groups.current.controller = g)} position={[-0.15, 0.08, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.74, 0.035, 0.42]} />
            <Mat color="#16684a" metalness={0.25} roughness={0.55} />
          </mesh>
          <mesh position={[0.08, 0.04, 0]}>
            <boxGeometry args={[0.28, 0.05, 0.24]} />
            <Mat color={palette.chrome} roughness={0.25} />
          </mesh>
          <mesh position={[-0.24, 0.035, 0]}>
            <boxGeometry args={[0.12, 0.04, 0.14]} />
            <Mat color="#0b0e12" metalness={0.3} roughness={0.4} />
          </mesh>
          {[-0.17, 0.17].map((z) => (
            <mesh key={z} position={[0, 0.03, z]}>
              <boxGeometry args={[0.66, 0.03, 0.03]} />
              <Mat color={palette.brass} roughness={0.3} />
            </mesh>
          ))}
        </group>,
      )}

      {/* WATER TANK and pump on the upper deck */}
      {part(
        'tank',
        <group ref={(g) => void (groups.current.tank = g)} position={[0, 0.5, 0]}>
          <group position={[-0.5, 0.36, 0]}>
            <mesh>
              <cylinderGeometry args={[0.4, 0.4, 0.68, 36, 1, true]} />
              <meshPhysicalMaterial
                color={palette.accent}
                transparent
                opacity={blueprint ? 1 : 0.22}
                roughness={0.08}
                metalness={0}
                side={THREE.DoubleSide}
                wireframe={blueprint}
                depthWrite={false}
              />
            </mesh>
            <mesh position={[0, -0.1, 0]}>
              <cylinderGeometry args={[0.37, 0.37, 0.44, 32]} />
              <meshStandardMaterial
                color={palette.accent}
                transparent
                opacity={blueprint ? 0.2 : 0.55}
                roughness={0.15}
                metalness={0.1}
                wireframe={blueprint}
              />
            </mesh>
            <mesh position={[0, 0.35, 0]}>
              <cylinderGeometry args={[0.42, 0.42, 0.04, 36]} />
              <Mat color={palette.steel} />
            </mesh>
            <mesh position={[0, -0.34, 0]}>
              <cylinderGeometry args={[0.42, 0.42, 0.04, 36]} />
              <Mat color={palette.steel} />
            </mesh>
            <mesh position={[0, 0.41, 0]}>
              <cylinderGeometry args={[0.11, 0.11, 0.08, 20]} />
              <Mat color={palette.darkSteel} />
            </mesh>
          </group>
          {/* pump */}
          <group position={[0.12, 0.14, 0.3]}>
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.11, 0.11, 0.3, 20]} />
              <Mat color={palette.darkSteel} />
            </mesh>
            <mesh position={[0.19, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.13, 0.13, 0.08, 20]} />
              <Mat color={palette.brass} roughness={0.3} />
            </mesh>
            <mesh position={[-0.22, 0, -0.14]} rotation={[Math.PI / 2, 0, 0.9]}>
              <cylinderGeometry args={[0.03, 0.03, 0.34, 10]} />
              <Mat color={palette.rubber} metalness={0.1} roughness={0.7} />
            </mesh>
            <mesh position={[0.34, 0.02, -0.15]} rotation={[Math.PI / 2, 0, -0.75]}>
              <cylinderGeometry args={[0.03, 0.03, 0.4, 10]} />
              <Mat color={palette.rubber} metalness={0.1} roughness={0.7} />
            </mesh>
          </group>
        </group>,
      )}

      {/* MULTI-AXIS NOZZLE: pan base + tilt yoke + barrel */}
      {part(
        'nozzle',
        <group ref={(g) => void (groups.current.nozzle = g)} position={[0.62, 0.5, 0]}>
          <mesh position={[0, 0.08, 0]} castShadow>
            <cylinderGeometry args={[0.17, 0.2, 0.14, 24]} />
            <Mat color={palette.darkSteel} />
          </mesh>
          <group ref={pan} position={[0, 0.15, 0]}>
            <mesh position={[0, 0.03, 0]}>
              <cylinderGeometry args={[0.15, 0.15, 0.05, 24]} />
              <Mat color={palette.accent} metalness={0.8} roughness={0.3} />
            </mesh>
            {[-0.12, 0.12].map((z) => (
              <mesh key={z} position={[0, 0.2, z]}>
                <boxGeometry args={[0.14, 0.32, 0.03]} />
                <Mat color={palette.steel} />
              </mesh>
            ))}
            <group ref={tilt} position={[0, 0.28, 0]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.05, 0.05, 0.3, 14]} />
                <Mat color={palette.brass} roughness={0.3} />
              </mesh>
              <mesh position={[0.16, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.065, 0.085, 0.5, 20]} />
                <Mat color={palette.chrome} roughness={0.18} />
              </mesh>
              <mesh position={[0.47, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
                <coneGeometry args={[0.065, 0.14, 20]} />
                <Mat color={palette.brass} roughness={0.25} />
              </mesh>
            </group>
          </group>
        </group>,
      )}
    </group>
  )
}
