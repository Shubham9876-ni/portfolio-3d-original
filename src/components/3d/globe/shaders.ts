export const globeVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vPosition;

  void main() {
    vPosition = position;
    vNormal = normalize(normalMatrix * normal);

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;

    gl_Position = projectionMatrix * mvPosition;
  }
`

export const globeFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec3 uDeep;
  uniform vec3 uAzure;
  uniform vec3 uAura;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vPosition;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(
        mix(hash(i + vec3(0.0, 0.0, 0.0)), hash(i + vec3(1.0, 0.0, 0.0)), f.x),
        mix(hash(i + vec3(0.0, 1.0, 0.0)), hash(i + vec3(1.0, 1.0, 0.0)), f.x),
        f.y
      ),
      mix(
        mix(hash(i + vec3(0.0, 0.0, 1.0)), hash(i + vec3(1.0, 0.0, 1.0)), f.x),
        mix(hash(i + vec3(0.0, 1.0, 1.0)), hash(i + vec3(1.0, 1.0, 1.0)), f.x),
        f.y
      ),
      f.z
    );
  }

  float fbm(vec3 p) {
    float value = 0.0;
    float amplitude = 0.5;

    for (int i = 0; i < 3; i++) {
      value += amplitude * noise(p);
      p *= 2.07;
      amplitude *= 0.5;
    }

    return value;
  }

  void main() {
    vec3 direction = normalize(vPosition);
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    float landNoise = fbm(direction * 2.7 + vec3(0.0, 0.4, 0.0));
    float land = smoothstep(0.53, 0.63, landNoise);
    float coast =
      smoothstep(0.49, 0.55, landNoise) *
      (1.0 - smoothstep(0.58, 0.64, landNoise));

    float latitude = asin(clamp(direction.y, -1.0, 1.0));
    float longitude = atan(direction.z, direction.x);
    vec2 cell = vec2(longitude * 16.0, latitude * 20.0);
    vec2 gridDistance = abs(fract(cell) - 0.5);
    float dots = smoothstep(0.32, 0.08, length(gridDistance));

    float fresnel = pow(
      1.0 - clamp(dot(normal, viewDir), 0.0, 1.0),
      2.8
    );
    float scan = smoothstep(
      0.06,
      0.0,
      abs(direction.y - sin(uTime * 0.22) * 0.86)
    );

    vec3 color = uDeep;
    color = mix(color, uAzure * 0.28, land * 0.72);
    color += uAura * coast * 0.16;
    color += uAzure * dots * land * 0.28;
    color += mix(uAzure, uAura, 0.45) * fresnel * 0.95;
    color += uAzure * scan * 0.08;
    color += uDeep * 0.16;

    gl_FragColor = vec4(color, 1.0);

    #include <colorspace_fragment>
  }
`

export const atmosphereVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;

    gl_Position = projectionMatrix * mvPosition;
  }
`

export const atmosphereFragmentShader = /* glsl */ `
  precision highp float;

  uniform vec3 uAzure;
  uniform vec3 uAura;
  uniform float uIntensity;

  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float rim = pow(1.0 - clamp(dot(normal, viewDir), 0.0, 1.0), 3.2);
    vec3 color = mix(uAzure, uAura, 0.35 + 0.65 * (1.0 - rim));

    gl_FragColor = vec4(color, rim * uIntensity);

    #include <colorspace_fragment>
  }
`

export const lineVertexShader = /* glsl */ `
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vHeight;

  void main() {
    vColor = aColor;
    vHeight = position.y;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const lineFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uOpacity;

  varying vec3 vColor;
  varying float vHeight;

  void main() {
    float wave = 0.55 + 0.45 * sin(vHeight * 10.0 + uTime * 0.8);

    gl_FragColor = vec4(vColor, uOpacity * wave);

    #include <colorspace_fragment>
  }
`

export const nodeVertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;

  varying float vPhase;

  void main() {
    vPhase = aPhase;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (330.0 / max(-mvPosition.z, 0.1));
    gl_Position = projectionMatrix * mvPosition;
  }
`

export const nodeFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec3 uAzure;
  uniform vec3 uAura;

  varying float vPhase;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float distanceToCenter = length(uv);

    if (distanceToCenter > 0.5) discard;

    float core = smoothstep(0.18, 0.0, distanceToCenter);
    float halo = smoothstep(0.5, 0.05, distanceToCenter);
    float pulse = 0.6 + 0.4 * sin(uTime * 1.5 + vPhase * 6.28318);
    vec3 color = mix(uAzure, uAura, vPhase);

    gl_FragColor = vec4(color, (core * 0.95 + halo * 0.3) * pulse);

    #include <colorspace_fragment>
  }
`

export const arcVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const arcFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uOffset;
  uniform vec3 uAzure;
  uniform vec3 uAura;

  varying vec2 vUv;

  void main() {
    float travel = fract(uTime * 0.11 + uOffset);
    float distanceToHead = abs(fract(vUv.x - travel + 0.5) - 0.5);
    float head = smoothstep(0.12, 0.0, distanceToHead);
    float shimmer = 0.28 + 0.06 * sin(vUv.x * 20.0 + uTime * 1.2);
    vec3 route = mix(uAzure, uAura, smoothstep(0.0, 1.0, vUv.x));
    vec3 color = mix(route, vec3(0.78, 0.88, 1.0), 0.18);

    gl_FragColor = vec4(color, shimmer + head * 1.0);

    #include <colorspace_fragment>
  }
`
