import { Canvas } from '@react-three/fiber'
import type { CanvasProps } from '@react-three/fiber'
import { Suspense, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface SceneCanvasProps
  extends Omit<CanvasProps, 'children' | 'className'> {
  children: ReactNode
  className?: string
  label?: string
}

/**
 * The single WebGL boundary for the portfolio. Future scenes plug into
 * this shell; layout and content remain plain React outside the canvas.
 */
export function SceneCanvas({
  children,
  className,
  label = 'Interactive 3D scene',
  dpr = [1, 1.5],
  camera = { position: [0, 0, 6], fov: 45 },
  gl = {
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  },
  ...props
}: SceneCanvasProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn('relative h-full min-h-96 w-full', className)}
    >
      <Canvas dpr={dpr} camera={camera} gl={gl} {...props}>
        <Suspense fallback={null}>{children}</Suspense>
      </Canvas>
    </div>
  )
}
