import { RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef, type RefObject } from 'react'
import * as THREE from 'three'
import type { PointerSignal } from './types'

const suit = {
  color: '#e9e3f3',
  roughness: 0.52,
  metalness: 0.14,
} as const

const suitShade = {
  color: '#bdb3cd',
  roughness: 0.62,
  metalness: 0.1,
} as const

const dark = {
  color: '#171220',
  roughness: 0.3,
  metalness: 0.58,
} as const

const visor = {
  color: '#07050c',
  roughness: 0.08,
  metalness: 0.92,
  clearcoat: 1,
  clearcoatRoughness: 0.08,
  emissive: '#2c1556',
  emissiveIntensity: 0.42,
} as const

function GlowBar({
  position,
  color,
}: {
  position: [number, number, number]
  color: string
}) {
  return (
    <mesh position={position}>
      <boxGeometry args={[0.16, 0.022, 0.014]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  )
}

function Arm({ side }: { side: -1 | 1 }) {
  return (
    <group
      position={[side * 0.5, 0.36, 0]}
      rotation={[0.12, 0, side * 0.34]}
    >
      <RoundedBox
        args={[0.23, 0.5, 0.23]}
        radius={0.105}
        smoothness={4}
        position={[0, -0.24, 0]}
      >
        <meshStandardMaterial {...suit} />
      </RoundedBox>

      <group
        position={[0, -0.47, 0]}
        rotation={[side * -0.18, 0, side * 0.16]}
      >
        <RoundedBox
          args={[0.2, 0.44, 0.2]}
          radius={0.09}
          smoothness={4}
          position={[0, -0.2, 0]}
        >
          <meshStandardMaterial {...suitShade} />
        </RoundedBox>

        <mesh position={[0, -0.45, 0.015]} scale={[1, 0.88, 1]}>
          <sphereGeometry args={[0.145, 24, 24]} />
          <meshStandardMaterial {...dark} />
        </mesh>
      </group>
    </group>
  )
}

function Leg({ side }: { side: -1 | 1 }) {
  return (
    <group
      position={[side * 0.24, -0.58, 0]}
      rotation={[side * 0.04, side * 0.06, side * 0.08]}
    >
      <RoundedBox
        args={[0.31, 0.62, 0.31]}
        radius={0.13}
        smoothness={4}
        position={[0, -0.27, 0]}
      >
        <meshStandardMaterial {...suit} />
      </RoundedBox>

      <RoundedBox
        args={[0.27, 0.5, 0.28]}
        radius={0.11}
        smoothness={4}
        position={[0, -0.79, 0.02]}
      >
        <meshStandardMaterial {...suitShade} />
      </RoundedBox>

      <RoundedBox
        args={[0.29, 0.19, 0.46]}
        radius={0.06}
        smoothness={4}
        position={[0, -1.06, 0.11]}
        rotation={[0, 0, side * 0.03]}
      >
        <meshStandardMaterial {...dark} />
      </RoundedBox>
    </group>
  )
}

export interface AstronautProps {
  pointer: RefObject<PointerSignal>
  reducedMotion?: boolean
}

/**
 * An original low-orbit explorer assembled entirely from primitives.
 * No external models or textures are required.
 */
export function Astronaut({ pointer, reducedMotion = false }: AstronautProps) {
  const tiltRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    const group = tiltRef.current

    if (!group || reducedMotion) {
      return
    }

    const signal = pointer.current

    group.rotation.y = THREE.MathUtils.damp(
      group.rotation.y,
      0.16 + signal.x * 0.18,
      2.4,
      delta,
    )
    group.rotation.x = THREE.MathUtils.damp(
      group.rotation.x,
      signal.y * -0.08,
      2.4,
      delta,
    )
    group.rotation.z = THREE.MathUtils.damp(
      group.rotation.z,
      signal.x * -0.025,
      2.4,
      delta,
    )
  })

  return (
    <group ref={tiltRef} rotation={[0, 0.16, 0]}>
      {/* Backpack and tanks */}
      <group position={[0, 0.02, -0.42]}>
        <RoundedBox args={[0.72, 0.84, 0.3]} radius={0.11} smoothness={4}>
          <meshStandardMaterial {...dark} />
        </RoundedBox>

        <mesh position={[-0.22, 0.02, -0.17]}>
          <cylinderGeometry args={[0.085, 0.085, 0.52, 20]} />
          <meshStandardMaterial
            color="#342a48"
            roughness={0.34}
            metalness={0.66}
          />
        </mesh>
        <mesh position={[0.22, 0.02, -0.17]}>
          <cylinderGeometry args={[0.085, 0.085, 0.52, 20]} />
          <meshStandardMaterial
            color="#342a48"
            roughness={0.34}
            metalness={0.66}
          />
        </mesh>

        <mesh position={[0, 0.3, -0.155]}>
          <boxGeometry args={[0.3, 0.02, 0.012]} />
          <meshBasicMaterial color="#a77bff" toneMapped={false} />
        </mesh>
      </group>

      {/* Torso */}
      <RoundedBox args={[0.92, 1.06, 0.58]} radius={0.22} smoothness={5}>
        <meshStandardMaterial {...suit} />
      </RoundedBox>

      <RoundedBox
        args={[0.86, 0.15, 0.6]}
        radius={0.06}
        smoothness={4}
        position={[0, -0.55, 0]}
      >
        <meshStandardMaterial {...dark} />
      </RoundedBox>

      {/* Chest console */}
      <RoundedBox
        args={[0.58, 0.46, 0.12]}
        radius={0.08}
        smoothness={4}
        position={[0, 0.16, 0.31]}
      >
        <meshStandardMaterial {...dark} />
      </RoundedBox>
      <GlowBar position={[-0.15, 0.29, 0.376]} color="#a77bff" />
      <GlowBar position={[0.01, 0.29, 0.376]} color="#5d8cff" />
      <GlowBar position={[0.17, 0.29, 0.376]} color="#ff9c63" />

      <mesh position={[0.14, 0.06, 0.375]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.058, 0.007, 8, 32]} />
        <meshBasicMaterial color="#a77bff" toneMapped={false} />
      </mesh>
      <mesh position={[0.14, 0.06, 0.371]}>
        <circleGeometry args={[0.052, 28]} />
        <meshBasicMaterial color="#1b1228" />
      </mesh>

      {/* Shoulder joints */}
      <mesh position={[-0.44, 0.35, 0]}>
        <sphereGeometry args={[0.155, 24, 24]} />
        <meshStandardMaterial {...suitShade} />
      </mesh>
      <mesh position={[0.44, 0.35, 0]}>
        <sphereGeometry args={[0.155, 24, 24]} />
        <meshStandardMaterial {...suitShade} />
      </mesh>

      <Arm side={-1} />
      <Arm side={1} />
      <Leg side={-1} />
      <Leg side={1} />

      {/* Neck ring */}
      <mesh position={[0, 0.62, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.235, 0.045, 12, 40]} />
        <meshStandardMaterial {...dark} />
      </mesh>

      {/* Helmet shell */}
      <group position={[0, 1.02, 0]}>
        <mesh scale={[1, 1, 0.9]}>
          <sphereGeometry args={[0.55, 48, 40]} />
          <meshStandardMaterial {...suit} />
        </mesh>

        {/* Visor dome */}
        <mesh position={[0, -0.01, 0.2]} scale={[0.84, 0.9, 0.62]}>
          <sphereGeometry args={[0.55, 48, 40]} />
          <meshPhysicalMaterial {...visor} />
        </mesh>

        <mesh position={[0, -0.01, 0.315]}>
          <torusGeometry args={[0.437, 0.018, 12, 64]} />
          <meshStandardMaterial
            color="#d9d2e6"
            roughness={0.28}
            metalness={0.72}
          />
        </mesh>

        <mesh
          position={[-0.15, 0.13, 0.535]}
          rotation={[0.25, -0.15, -0.55]}
          scale={[0.15, 0.045, 0.012]}
        >
          <sphereGeometry args={[1, 16, 16]} />
          <meshBasicMaterial
            color="#eee8ff"
            transparent
            opacity={0.52}
            toneMapped={false}
          />
        </mesh>

        {/* Ear modules */}
        <mesh position={[-0.53, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.14, 0.14, 0.1, 28]} />
          <meshStandardMaterial {...suitShade} />
        </mesh>
        <mesh position={[0.53, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.14, 0.14, 0.1, 28]} />
          <meshStandardMaterial {...suitShade} />
        </mesh>

        {/* Antenna */}
        <mesh position={[0.63, 0.33, 0]} rotation={[0, 0, -0.3]}>
          <cylinderGeometry args={[0.008, 0.008, 0.5, 8]} />
          <meshStandardMaterial
            color="#d6cde6"
            roughness={0.25}
            metalness={0.8}
          />
        </mesh>
        <mesh position={[0.704, 0.569, 0]}>
          <sphereGeometry args={[0.03, 16, 16]} />
          <meshBasicMaterial color="#ff9c63" toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}
