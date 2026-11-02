import { Float, PerspectiveCamera, Sparkles, Stars } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import { gsap } from '@/components/animations'
import { SceneCanvas } from '../SceneCanvas'
import { Astronaut } from './Astronaut'
import type { PointerSignal } from './types'

interface OrbitConfig {
  radius: number
  color: string
  opacity: number
  rotation: [number, number, number]
  speed: number
}

const orbits: OrbitConfig[] = [
  {
    radius: 1.62,
    color: '#a77bff',
    opacity: 0.55,
    rotation: [1.24, 0.16, 0.3],
    speed: 0.055,
  },
  {
    radius: 1.94,
    color: '#5d8cff',
    opacity: 0.32,
    rotation: [-1.16, 0.42, -0.24],
    speed: -0.038,
  },
  {
    radius: 2.2,
    color: '#ff9c63',
    opacity: 0.17,
    rotation: [1.44, -0.3, 0.92],
    speed: 0.026,
  },
]

const debris = [
  {
    position: [-1.62, 1.22, 0.35] as [number, number, number],
    scale: 0.065,
    color: '#a77bff',
    rotation: [0.4, 0.7, 0.2] as [number, number, number],
  },
  {
    position: [1.72, 0.64, -0.2] as [number, number, number],
    scale: 0.045,
    color: '#5d8cff',
    rotation: [1.1, 0.2, 0.6] as [number, number, number],
  },
  {
    position: [1.38, -1.4, 0.4] as [number, number, number],
    scale: 0.055,
    color: '#ff9c63',
    rotation: [0.2, 1.2, 0.8] as [number, number, number],
  },
  {
    position: [-1.85, -0.72, -0.4] as [number, number, number],
    scale: 0.038,
    color: '#d4c7ff',
    rotation: [0.8, 0.4, 0.1] as [number, number, number],
  },
]

function usePointerSignal(active: boolean) {
  const pointer = useRef<PointerSignal>({ x: 0, y: 0 })

  useEffect(() => {
    if (!active) {
      return
    }

    const handlePointerMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1)
    }

    window.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    })

    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [active])

  return pointer
}

function CameraRig({ pointer }: { pointer: RefObject<PointerSignal> }) {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null)
  const { size } = useThree()
  const focus = useRef(new THREE.Vector3(0, 0.06, 0))

  useFrame((_, delta) => {
    const camera = cameraRef.current

    if (!camera) {
      return
    }

    const signal = pointer.current
    const aspect = size.width / size.height
    const targetZ = aspect < 0.9 ? 8.9 : 8.25

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      signal.x * 0.52,
      2.2,
      delta,
    )
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      0.2 + signal.y * 0.3,
      2.2,
      delta,
    )
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      targetZ,
      2.2,
      delta,
    )
    camera.lookAt(focus.current)
  })

  return (
    <PerspectiveCamera
      ref={cameraRef}
      makeDefault
      position={[0, 0.2, 8.4]}
      fov={38}
      near={0.1}
      far={100}
    />
  )
}

function OrbitRing({ radius, color, opacity, rotation, speed }: OrbitConfig) {
  const spinRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (spinRef.current) {
      spinRef.current.rotation.z += delta * speed
    }
  })

  return (
    <group rotation={rotation}>
      <group ref={spinRef}>
        <mesh>
          <torusGeometry args={[radius, 0.0045, 8, 220]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={opacity}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[radius, 0, 0]}>
          <sphereGeometry args={[0.022, 12, 12]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}

function Debris() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.035
      groupRef.current.rotation.z += delta * 0.012
    }
  })

  return (
    <group ref={groupRef}>
      {debris.map((item) => (
        <mesh
          key={item.position.join('-')}
          position={item.position}
          rotation={item.rotation}
          scale={item.scale}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={item.color}
            emissive={item.color}
            emissiveIntensity={0.45}
            roughness={0.3}
            metalness={0.5}
            transparent
            opacity={0.78}
          />
        </mesh>
      ))}
    </group>
  )
}

function ContextGuard({ onError }: { onError?: () => void }) {
  const gl = useThree((state) => state.gl)

  useEffect(() => {
    const canvas = gl.domElement
    const handleLost = (event: Event) => {
      event.preventDefault()
      onError?.()
    }

    canvas.addEventListener('webglcontextlost', handleLost, { once: true })

    return () => canvas.removeEventListener('webglcontextlost', handleLost)
  }, [gl, onError])

  return null
}

function HeroContents({ pointer }: { pointer: RefObject<PointerSignal> }) {
  const modelRef = useRef<THREE.Group>(null)
  const ringsRef = useRef<THREE.Group>(null)

  useLayoutEffect(() => {
    const model = modelRef.current
    const rings = ringsRef.current

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
      })

      if (model) {
        timeline.from(
          model.scale,
          {
            x: 0.76,
            y: 0.76,
            z: 0.76,
            duration: 1.55,
            ease: 'expo.out',
          },
          0,
        )
        timeline.from(
          model.position,
          {
            y: -0.6,
            duration: 1.65,
            ease: 'expo.out',
          },
          0,
        )
        timeline.from(
          model.rotation,
          {
            y: -0.5,
            duration: 1.8,
            ease: 'power3.out',
          },
          0,
        )
      }

      if (rings) {
        timeline.from(
          rings.scale,
          {
            x: 0.68,
            y: 0.68,
            z: 0.68,
            duration: 1.9,
            ease: 'expo.out',
          },
          0.12,
        )
      }
    })

    return () => context.revert()
  }, [])

  return (
    <>
      <CameraRig pointer={pointer} />

      <ambientLight intensity={0.38} color="#c6bcdd" />
      <hemisphereLight args={['#d9ceff', '#050408', 0.42]} />
      <directionalLight
        position={[4, 5, 6]}
        intensity={2.5}
        color="#fff2e4"
      />
      <pointLight
        position={[-4, 2, 2]}
        intensity={34}
        distance={15}
        color="#a77bff"
      />
      <pointLight
        position={[4, -2, 3]}
        intensity={24}
        distance={13}
        color="#5d8cff"
      />
      <spotLight
        position={[0, 5.5, 2]}
        angle={0.55}
        penumbra={1}
        intensity={28}
        distance={16}
        color="#ff9c63"
      />

      <Stars
        radius={34}
        depth={26}
        count={1100}
        factor={3.4}
        saturation={0}
        fade
        speed={0.4}
      />

      <Sparkles
        count={68}
        scale={[4.6, 4.4, 3]}
        size={2.2}
        speed={0.32}
        opacity={0.55}
        color="#bfa8ff"
        noise={0.4}
      />
      <Sparkles
        count={26}
        scale={[3.8, 3.5, 2.4]}
        size={1.5}
        speed={0.22}
        opacity={0.42}
        color="#ffb38a"
        noise={0.3}
      />

      <mesh position={[0, 0, -2.6]}>
        <circleGeometry args={[2.65, 64]} />
        <meshBasicMaterial
          color="#a77bff"
          transparent
          opacity={0.055}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0.4, -0.25, -2.75]}>
        <circleGeometry args={[2.1, 64]} />
        <meshBasicMaterial
          color="#5d8cff"
          transparent
          opacity={0.05}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <group ref={ringsRef} position={[0, 0.02, -0.55]}>
        {orbits.map((orbit) => (
          <OrbitRing key={orbit.radius} {...orbit} />
        ))}
      </group>

      <Debris />

      <Float
        speed={1.15}
        rotationIntensity={0.24}
        floatIntensity={0.5}
        floatingRange={[-0.08, 0.1]}
      >
        <group ref={modelRef} position={[0, -0.02, 0]}>
          <Astronaut pointer={pointer} />
        </group>
      </Float>
    </>
  )
}

export interface HeroSceneProps {
  active?: boolean
  onReady?: () => void
  onError?: () => void
}

export function HeroScene({ active = true, onReady, onError }: HeroSceneProps) {
  const pointer = usePointerSignal(active)

  return (
    <SceneCanvas
      className="min-h-0"
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.65]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      label="Floating astronaut drifting through a violet starfield"
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.12
        onReady?.()
      }}
    >
      <ContextGuard onError={onError} />
      <HeroContents pointer={pointer} />
    </SceneCanvas>
  )
}
