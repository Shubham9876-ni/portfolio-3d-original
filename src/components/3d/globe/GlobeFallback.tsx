const nodePositions = Array.from({ length: 34 }, (_, index) => {
  const y = 1 - (index / 33) * 2
  const radius = Math.sqrt(Math.max(0, 1 - y * y))
  const theta = index * Math.PI * (3 - Math.sqrt(5))

  return {
    x: 320 + Math.cos(theta) * radius * 198,
    y: 320 + y * 198,
    radius: 1.3 + (index % 5) * 0.35,
    opacity: 0.35 + (index % 4) * 0.13,
    glow: index % 5 === 0,
  }
})

const parallels = [-156, -117, -78, -39, 0, 39, 78, 117, 156]
const meridians = [40, 80, 120, 160, 198]

const arcs = [
  'M 168 246 Q 306 74 476 238',
  'M 188 382 Q 320 146 482 366',
  'M 232 170 Q 386 18 512 310',
  'M 138 330 Q 320 238 506 326',
  'M 212 442 Q 352 278 468 428',
]

export function GlobeFallback() {
  return (
    <svg
      viewBox="0 0 640 640"
      role="presentation"
      aria-hidden="true"
      className="h-full w-full"
    >
      <defs>
        <radialGradient id="globe-atmosphere" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#5d8cff" stopOpacity="0.2" />
          <stop offset="48%" stopColor="#a77bff" stopOpacity="0.11" />
          <stop offset="100%" stopColor="#050408" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="globe-ocean" cx="36%" cy="28%" r="78%">
          <stop offset="0%" stopColor="#1b2a4e" />
          <stop offset="42%" stopColor="#101a33" />
          <stop offset="74%" stopColor="#080e20" />
          <stop offset="100%" stopColor="#040711" />
        </radialGradient>

        <radialGradient id="globe-highlight" cx="34%" cy="24%" r="52%">
          <stop offset="0%" stopColor="#dce9ff" stopOpacity="0.22" />
          <stop offset="46%" stopColor="#8cb5ff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#8cb5ff" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="globe-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5d8cff" />
          <stop offset="52%" stopColor="#8d9dff" />
          <stop offset="100%" stopColor="#a77bff" />
        </linearGradient>

        <linearGradient id="globe-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a77bff" stopOpacity="0.65" />
          <stop offset="48%" stopColor="#5d8cff" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#5d8cff" stopOpacity="0.08" />
        </linearGradient>

        <linearGradient id="globe-arc" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5d8cff" stopOpacity="0" />
          <stop offset="28%" stopColor="#5d8cff" stopOpacity="0.7" />
          <stop offset="68%" stopColor="#a77bff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#a77bff" stopOpacity="0" />
        </linearGradient>

        <clipPath id="globe-clip">
          <circle cx="320" cy="320" r="198" />
        </clipPath>

        <filter id="globe-glow" x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur stdDeviation="5" />
        </filter>

        <filter id="globe-soft" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      <circle cx="320" cy="320" r="268" fill="url(#globe-atmosphere)" />
      <circle
        cx="320"
        cy="320"
        r="224"
        fill="none"
        stroke="#5d8cff"
        strokeOpacity="0.12"
        strokeWidth="1"
      />

      <g fill="none" stroke="url(#globe-line)" strokeWidth="1">
        <ellipse
          cx="320"
          cy="320"
          rx="274"
          ry="102"
          transform="rotate(-17 320 320)"
          strokeOpacity="0.24"
        />
        <ellipse
          cx="320"
          cy="320"
          rx="234"
          ry="258"
          transform="rotate(28 320 320)"
          strokeOpacity="0.14"
          strokeDasharray="3 10"
        />
      </g>

      <circle
        cx="320"
        cy="320"
        r="198"
        fill="url(#globe-ocean)"
        stroke="url(#globe-rim)"
        strokeWidth="1.6"
      />
      <circle cx="320" cy="320" r="198" fill="url(#globe-highlight)" />

      <g clipPath="url(#globe-clip)">
        <g
          fill="none"
          stroke="url(#globe-line)"
          strokeOpacity="0.34"
          strokeWidth="0.9"
        >
          {parallels.map((offset) => (
            <ellipse
              key={`parallel-${offset}`}
              cx="320"
              cy={320 + offset}
              rx={Math.sqrt(198 * 198 - offset * offset)}
              ry={9 + 5 * (1 - Math.abs(offset) / 198)}
            />
          ))}

          {meridians.map((rx) => (
            <ellipse key={`meridian-${rx}`} cx="320" cy="320" rx={rx} ry="198" />
          ))}
          <line x1="320" y1="122" x2="320" y2="518" />
        </g>

        <ellipse
          cx="320"
          cy="320"
          rx="198"
          ry="198"
          fill="none"
          stroke="#5d8cff"
          strokeOpacity="0.2"
        />
      </g>

      <g
        fill="none"
        stroke="url(#globe-arc)"
        strokeWidth="1.5"
        strokeLinecap="round"
        filter="url(#globe-glow)"
      >
        {arcs.map((path) => (
          <path key={path} d={path} />
        ))}
      </g>

      <g>
        {nodePositions.map((node, index) =>
          node.glow ? (
            <circle
              key={`node-glow-${index}`}
              cx={node.x}
              cy={node.y}
              r={node.radius * 3.4}
              fill={index % 2 === 0 ? '#a77bff' : '#5d8cff'}
              opacity="0.28"
              filter="url(#globe-glow)"
            />
          ) : null,
        )}
        {nodePositions.map((node, index) => (
          <circle
            key={`node-${index}`}
            cx={node.x}
            cy={node.y}
            r={node.radius}
            fill={index % 3 === 0 ? '#d8ccff' : '#a9c2ff'}
            opacity={node.opacity}
          />
        ))}
      </g>

      <g
        fill="none"
        stroke="#5d8cff"
        strokeOpacity="0.28"
        strokeWidth="1"
        strokeLinecap="round"
      >
        <path d="M320 108 V122 M320 518 V532 M112 320 H126 M514 320 H528" />
      </g>

      <circle cx="536" cy="246" r="3" fill="#ff9c63" opacity="0.75" />
      <circle cx="536" cy="246" r="10" fill="#ff9c63" opacity="0.16" filter="url(#globe-glow)" />
      <circle cx="104" cy="392" r="2" fill="#a77bff" opacity="0.6" />
      <circle cx="458" cy="120" r="2" fill="#5d8cff" opacity="0.6" />

      <ellipse
        cx="320"
        cy="320"
        rx="278"
        ry="278"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.035"
      />
    </svg>
  )
}
