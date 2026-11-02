import { Sparkles } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  type RefObject,
} from 'react'
import * as THREE from 'three'
import { gsap } from '@/components/animations'
import { SceneCanvas } from '../SceneCanvas'
import { createGlobeData } from './globeData'
import {
  GLOBE_FIT_RADIUS,
  GLOBE_FOV,
  GLOBE_RADIUS,
} from './globeConfig'
import {
  arcFragmentShader,
  arcVertexShader,
  atmosphereFragmentShader,
  atmosphereVertexShader,
  globeFragmentShader,
  globeVertexShader,
  lineFragmentShader,
  lineVertexShader,
  nodeFragmentShader,
  nodeVertexShader,
} from './shaders'
import type { PointerSignal } from './types'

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

function CameraRig({ pointer }: { pointer: RefObject<PointerSignal> }) {
  useFrame((state, delta) => {
    const { camera, size } = state
    const aspect = size.width / Math.max(size.height, 1)
    const halfFov = (GLOBE_FOV * Math.PI) / 360
    const fitDistance =
      GLOBE_FIT_RADIUS / (Math.tan(halfFov) * Math.min(aspect, 1))
    const targetZ = Math.max(6.2, fitDistance)

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      pointer.current.x * 0.24,
      2,
      delta,
    )
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      0.02 + pointer.current.y * 0.16,
      2,
      delta,
    )
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      targetZ,
      2.4,
      delta,
    )
    camera.lookAt(0, 0, 0)
  })

  return null
}

interface OrbitRingProps {
  radius: number
  color: string
  opacity: number
  rotation: [number, number, number]
  speed: number
  dotSize: number
}

function OrbitRing({
  radius,
  color,
  opacity,
  rotation,
  speed,
  dotSize,
}: OrbitRingProps) {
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
          <torusGeometry args={[radius, 0.0028, 5, 220]} />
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
          <sphereGeometry args={[dotSize, 10, 10]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}

interface NetworkArcProps {
  curve: THREE.QuadraticBezierCurve3
  offset: number
  registerMaterial: (material: THREE.ShaderMaterial | null) => void
}

function NetworkArc({ curve, offset, registerMaterial }: NetworkArcProps) {
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOffset: { value: offset },
      uAzure: { value: new THREE.Color('#5d8cff') },
      uAura: { value: new THREE.Color('#a77bff') },
    }),
    [offset],
  )

  return (
    <mesh>
      <tubeGeometry args={[curve, 64, 0.008, 8, false]} />
      <shaderMaterial
        ref={registerMaterial}
        uniforms={uniforms}
        vertexShader={arcVertexShader}
        fragmentShader={arcFragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  )
}

function GlobeContents({ pointer }: { pointer: RefObject<PointerSignal> }) {
  const tiltRef = useRef<THREE.Group>(null)
  const spinRef = useRef<THREE.Group>(null)
  const ringsRef = useRef<THREE.Group>(null)
  const materialsRef = useRef<Set<THREE.ShaderMaterial>>(new Set())
  const data = useMemo(() => createGlobeData(), [])

  const registerMaterial = useCallback(
    (material: THREE.ShaderMaterial | null) => {
      if (material) {
        materialsRef.current.add(material)
      }
    },
    [],
  )

  useEffect(() => {
    return () => {
      data.nodeGeometry.dispose()
      data.lineGeometry.dispose()
    }
  }, [data])

  const surfaceUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color('#040812') },
      uAzure: { value: new THREE.Color('#5d8cff') },
      uAura: { value: new THREE.Color('#a77bff') },
    }),
    [],
  )

  const lineUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: 0.46 },
    }),
    [],
  )

  const nodeUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAzure: { value: new THREE.Color('#5d8cff') },
      uAura: { value: new THREE.Color('#a77bff') },
    }),
    [],
  )

  const atmosphereUniforms = useMemo(
    () => ({
      uAzure: { value: new THREE.Color('#5d8cff') },
      uAura: { value: new THREE.Color('#a77bff') },
      uIntensity: { value: 0.82 },
    }),
    [],
  )

  useFrame((state, delta) => {
    const elapsed = state.clock.elapsedTime

    materialsRef.current.forEach((material) => {
      const uniform = material.uniforms.uTime
      if (uniform) {
        uniform.value = elapsed
      }
    })

    if (spinRef.current) {
      spinRef.current.rotation.y += delta * 0.065
    }

    if (tiltRef.current) {
      tiltRef.current.rotation.x = THREE.MathUtils.damp(
        tiltRef.current.rotation.x,
        0.12 + pointer.current.y * -0.16,
        2.2,
        delta,
      )
      tiltRef.current.rotation.z = THREE.MathUtils.damp(
        tiltRef.current.rotation.z,
        -0.16 + pointer.current.x * -0.06,
        2.2,
        delta,
      )
    }
  })

  useLayoutEffect(() => {
    const tilt = tiltRef.current
    const rings = ringsRef.current

    if (!tilt) {
      return
    }

    const context = gsap.context(() => {
      gsap.from(tilt.scale, {
        x: 0.84,
        y: 0.84,
        z: 0.84,
        duration: 1.5,
        ease: 'expo.out',
      })
      gsap.from(tilt.position, {
        y: -0.35,
        duration: 1.6,
        ease: 'expo.out',
      })
      gsap.from(tilt.rotation, {
        y: -0.55,
        duration: 1.8,
        ease: 'power3.out',
      })

      if (rings) {
        gsap.from(
          rings.scale,
          {
            x: 0.86,
            y: 0.86,
            z: 0.86,
            duration: 1.7,
            delay: 0.1,
            ease: 'expo.out',
          },
        )
      }
    })

    return () => context.revert()
  }, [])

  return (
    <>
      <CameraRig pointer={pointer} />

      <Sparkles
        count={32}
        scale={[4.4, 4.4, 3.2]}
        size={1.6}
        speed={0.25}
        opacity={0.35}
        color="#a77bff"
        noise={0.4}
      />

      <group ref={tiltRef} rotation={[0.12, 0, -0.16]}>
        <group ref={ringsRef}>
          <OrbitRing
            radius={2.08}
            color="#5d8cff"
            opacity={0.2}
            rotation={[1.12, 0.2, 0.3]}
            speed={0.12}
            dotSize={0.018}
          />
          <OrbitRing
            radius={2.34}
            color="#a77bff"
            opacity={0.14}
            rotation={[-1.18, 0.38, -0.22]}
            speed={-0.08}
            dotSize={0.014}
          />
        </group>

        <group ref={spinRef}>
          <mesh>
            <sphereGeometry args={[GLOBE_RADIUS, 96, 96]} />
            <shaderMaterial
              ref={registerMaterial}
              uniforms={surfaceUniforms}
              vertexShader={globeVertexShader}
              fragmentShader={globeFragmentShader}
              toneMapped={false}
            />
          </mesh>

          <lineSegments geometry={data.lineGeometry}>
            <shaderMaterial
              ref={registerMaterial}
              uniforms={lineUniforms}
              vertexShader={lineVertexShader}
              fragmentShader={lineFragmentShader}
              transparent
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              toneMapped={false}
            />
          </lineSegments>

          <points geometry={data.nodeGeometry}>
            <shaderMaterial
              ref={registerMaterial}
              uniforms={nodeUniforms}
              vertexShader={nodeVertexShader}
              fragmentShader={nodeFragmentShader}
              transparent
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              toneMapped={false}
            />
          </points>

          {data.arcs.map((curve, index) => (
            <NetworkArc
              key={index}
              curve={curve}
              offset={index / data.arcs.length}
              registerMaterial={registerMaterial}
            />
          ))}
        </group>

        <mesh scale={1.14}>
          <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
          <shaderMaterial
            uniforms={atmosphereUniforms}
            vertexShader={atmosphereVertexShader}
            fragmentShader={atmosphereFragmentShader}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </mesh>
      </group>
    </>
  )
}

export interface GlobeSceneProps {
  active?: boolean
  onReady?: () => void
  onError?: () => void
}

export function GlobeScene({ active = true, onReady, onError }: GlobeSceneProps) {
  const pointer = usePointerSignal(active)

  return (
    <SceneCanvas
      className="min-h-0"
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 6.6], fov: GLOBE_FOV }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      label="Interactive digital globe with network nodes and connecting arcs"
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.08
        onReady?.()
      }}
    >
      <ContextGuard onError={onError} />
      <GlobeContents pointer={pointer} />
    </SceneCanvas>
  )
}
