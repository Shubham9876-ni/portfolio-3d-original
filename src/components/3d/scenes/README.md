# Scenes

The first scene lives in `src/components/3d/hero/` and is mounted behind the
`SceneCanvas` boundary. It is a procedural, primitive-built astronaut with
orbit rings, particles, pointer-driven camera motion and a GSAP entrance.

## Contract

- One scene entry component per experience.
- Assets loaded through Drei loaders and suspended with `useLoader`.
- Scroll and pointer input passed through refs or a typed context — never
  by coupling scene code to portfolio section markup.
- Geometry, materials and post-processing live next to their scene.
- Scene modules are dynamically imported so the main bundle never pays for
  WebGL until the experience is actually eligible and visible.
- Provide a static HTML/SVG fallback for compact or WebGL-less environments.

The globe and later story scenes belong here when they are explicitly
approved.
