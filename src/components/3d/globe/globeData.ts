import * as THREE from 'three'
import {
  GLOBE_ARC_COUNT,
  GLOBE_LINE_RADIUS,
  GLOBE_NODE_COUNT,
  GLOBE_NODE_RADIUS,
  GLOBE_RADIUS,
} from './globeConfig'

const TAU = Math.PI * 2

export interface GlobeData {
  nodeGeometry: THREE.BufferGeometry
  lineGeometry: THREE.BufferGeometry
  arcs: THREE.QuadraticBezierCurve3[]
  nodes: THREE.Vector3[]
}

function fibonacciPoint(index: number, total: number, radius: number) {
  const y = 1 - (index / Math.max(total - 1, 1)) * 2
  const horizontal = Math.sqrt(Math.max(0, 1 - y * y))
  const theta = index * Math.PI * (3 - Math.sqrt(5))

  return new THREE.Vector3(
    Math.cos(theta) * horizontal * radius,
    y * radius,
    Math.sin(theta) * horizontal * radius,
  )
}

function createNodeGeometry() {
  const positions = new Float32Array(GLOBE_NODE_COUNT * 3)
  const sizes = new Float32Array(GLOBE_NODE_COUNT)
  const phases = new Float32Array(GLOBE_NODE_COUNT)
  const nodes: THREE.Vector3[] = []

  for (let index = 0; index < GLOBE_NODE_COUNT; index++) {
    const point = fibonacciPoint(index, GLOBE_NODE_COUNT, GLOBE_NODE_RADIUS)
    nodes.push(point)
    positions.set([point.x, point.y, point.z], index * 3)
    sizes[index] =
      index % 17 === 0 ? 0.46 : index % 7 === 0 ? 0.3 : 0.17 + (index % 5) * 0.022
    phases[index] = (index * 0.61803398875) % 1
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))

  return { geometry, nodes }
}

function createLineGeometry() {
  const positions: number[] = []
  const colors: number[] = []
  const azure = new THREE.Color('#5d8cff')
  const aura = new THREE.Color('#a77bff')
  const tint = new THREE.Color()

  const pushSegment = (from: THREE.Vector3, to: THREE.Vector3) => {
    positions.push(from.x, from.y, from.z, to.x, to.y, to.z)
    colors.push(tint.r, tint.g, tint.b, tint.r, tint.g, tint.b)
  }

  // Meridians: 24 longitude bands made from small line segments.
  for (let meridian = 0; meridian < 24; meridian++) {
    const longitude = (meridian / 24) * TAU
    tint.copy(azure).lerp(aura, 0.25 + 0.5 * Math.abs(Math.sin(longitude / 2)))

    let previous: THREE.Vector3 | null = null

    for (let step = 0; step <= 48; step++) {
      const latitude =
        -Math.PI / 2 + 0.08 + (step / 48) * (Math.PI - 0.16)
      const point = new THREE.Vector3(
        Math.cos(latitude) * Math.cos(longitude),
        Math.sin(latitude),
        Math.cos(latitude) * Math.sin(longitude),
      ).multiplyScalar(GLOBE_LINE_RADIUS)

      if (previous) pushSegment(previous, point)
      previous = point
    }
  }

  // Parallels: 13 latitude rings.
  for (let parallel = 0; parallel <= 12; parallel++) {
    const latitude = -Math.PI / 2 + 0.16 + (parallel / 12) * (Math.PI - 0.32)
    const y = Math.sin(latitude) * GLOBE_LINE_RADIUS
    const ring = Math.cos(latitude) * GLOBE_LINE_RADIUS
    tint
      .copy(azure)
      .lerp(aura, 0.2 + 0.55 * (Math.abs(latitude) / (Math.PI / 2)))

    let previous: THREE.Vector3 | null = null

    for (let step = 0; step <= 72; step++) {
      const longitude = (step / 72) * TAU
      const point = new THREE.Vector3(
        Math.cos(longitude) * ring,
        y,
        Math.sin(longitude) * ring,
      )

      if (previous) pushSegment(previous, point)
      previous = point
    }
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(positions, 3),
  )
  geometry.setAttribute('aColor', new THREE.Float32BufferAttribute(colors, 3))

  return geometry
}

const ARC_PAIRS: Array<[number, number]> = [
  [19, 42],
  [38, 61],
  [57, 80],
  [76, 99],
  [13, 36],
  [32, 55],
  [51, 74],
  [70, 93],
  [89, 112],
  [7, 30],
  [26, 49],
  [45, 68],
]

function createArcs(nodes: THREE.Vector3[]) {
  return ARC_PAIRS.slice(0, GLOBE_ARC_COUNT).map(([from, to]) => {
    const start = nodes[from % nodes.length].clone()
    const end = nodes[to % nodes.length].clone()
    const angularDistance = start.angleTo(end)
    const clearance = 0.16 + angularDistance * 0.06

    // Solve the Bezier midpoint so every route peaks a consistent distance
    // above the surface instead of dipping through the globe on long hops.
    const controlRadius =
      2 * (GLOBE_RADIUS + clearance) -
      GLOBE_RADIUS * Math.cos(angularDistance / 2)
    const control = start.clone().add(end)

    if (control.lengthSq() < 0.001) {
      control.set(0, 1, 0)
    }

    control.normalize().multiplyScalar(controlRadius)

    return new THREE.QuadraticBezierCurve3(start, control, end)
  })
}

export function createGlobeData(): GlobeData {
  const { geometry: nodeGeometry, nodes } = createNodeGeometry()

  return {
    nodeGeometry,
    lineGeometry: createLineGeometry(),
    arcs: createArcs(nodes),
    nodes,
  }
}
