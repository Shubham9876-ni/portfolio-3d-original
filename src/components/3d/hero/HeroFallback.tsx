const stars = [
  [68, 132, 1.6, 0.65],
  [132, 78, 1, 0.32],
  [205, 158, 1.2, 0.4],
  [268, 62, 1.8, 0.58],
  [334, 118, 0.9, 0.28],
  [414, 54, 1.3, 0.42],
  [486, 102, 1.7, 0.62],
  [566, 70, 1, 0.34],
  [638, 148, 1.4, 0.5],
  [672, 236, 1.1, 0.3],
  [598, 286, 0.8, 0.25],
  [116, 300, 1.2, 0.36],
  [62, 386, 1.5, 0.48],
  [154, 442, 0.9, 0.26],
  [684, 398, 1.3, 0.4],
  [642, 486, 1, 0.3],
  [84, 548, 1.2, 0.32],
  [188, 604, 1.6, 0.4],
  [538, 612, 1.1, 0.3],
  [636, 566, 1.4, 0.44],
  [324, 690, 0.9, 0.22],
  [438, 706, 1.2, 0.3],
] as const

const motes = [
  [-212, 128, 3.4],
  [218, 96, 2.6],
  [246, 302, 2.1],
  [-240, 348, 2.8],
  [176, -18, 2.2],
  [-168, -44, 1.9],
] as const

export function HeroFallback() {
  return (
    <svg
      viewBox="0 0 720 780"
      role="presentation"
      aria-hidden="true"
      className="h-full w-full"
    >
      <defs>
        <radialGradient id="hero-aura" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#a77bff" stopOpacity="0.3" />
          <stop offset="52%" stopColor="#5d8cff" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#050408" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="hero-suit" x1="0.12" y1="0" x2="0.88" y2="1">
          <stop offset="0%" stopColor="#fffaff" />
          <stop offset="42%" stopColor="#e8e2f0" />
          <stop offset="100%" stopColor="#a79db9" />
        </linearGradient>

        <linearGradient id="hero-suit-shade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d8d0e4" />
          <stop offset="100%" stopColor="#9187a6" />
        </linearGradient>

        <linearGradient id="hero-visor" x1="0.18" y1="0.08" x2="0.82" y2="0.94">
          <stop offset="0%" stopColor="#3a2562" />
          <stop offset="38%" stopColor="#130d21" />
          <stop offset="100%" stopColor="#05040a" />
        </linearGradient>

        <linearGradient id="hero-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a77bff" stopOpacity="0.7" />
          <stop offset="55%" stopColor="#5d8cff" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#ff9c63" stopOpacity="0.55" />
        </linearGradient>

        <linearGradient id="hero-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a77bff" stopOpacity="0" />
          <stop offset="50%" stopColor="#a77bff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#5d8cff" stopOpacity="0" />
        </linearGradient>

        <filter id="hero-soft" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <filter id="hero-tight" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* Atmospheric wash */}
      <circle cx="360" cy="374" r="330" fill="url(#hero-aura)" />

      {/* Orbital paths */}
      <g fill="none">
        <ellipse
          cx="360"
          cy="388"
          rx="286"
          ry="120"
          transform="rotate(-17 360 388)"
          stroke="#a77bff"
          strokeOpacity="0.34"
          strokeWidth="1.1"
        />
        <ellipse
          cx="360"
          cy="388"
          rx="318"
          ry="150"
          transform="rotate(23 360 388)"
          stroke="#5d8cff"
          strokeOpacity="0.2"
          strokeWidth="1"
          strokeDasharray="2 11"
        />
        <circle
          cx="360"
          cy="380"
          r="252"
          stroke="#a77bff"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
      </g>

      {/* Distant star field */}
      <g fill="#e6ddff">
        {stars.map(([x, y, radius, opacity]) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r={radius}
            opacity={opacity}
          />
        ))}
      </g>

      <g fill="#ffb38a">
        <circle cx="196" cy="196" r="2.2" opacity="0.7" />
        <circle cx="556" cy="214" r="1.8" opacity="0.55" />
        <circle cx="502" cy="652" r="2" opacity="0.45" />
      </g>

      {/* Central explorer */}
      <g transform="translate(360 380) scale(0.9)">
        <circle cx="0" cy="-18" r="248" fill="url(#hero-aura)" filter="url(#hero-soft)" />

        <g className="hero-float">
          {/* Backpack silhouette */}
          <rect
            x="-90"
            y="-14"
            width="180"
            height="240"
            rx="68"
            fill="#191423"
            stroke="#3a3150"
            strokeWidth="2"
          />
          <rect x="-68" y="4" width="38" height="194" rx="19" fill="#282037" />
          <rect x="30" y="4" width="38" height="194" rx="19" fill="#282037" />
          <rect x="-14" y="14" width="28" height="8" rx="4" fill="#a77bff" opacity="0.72" />

          {/* Torso */}
          <rect
            x="-96"
            y="-76"
            width="192"
            height="268"
            rx="82"
            fill="url(#hero-suit)"
            stroke="#fbf7ff"
            strokeOpacity="0.42"
            strokeWidth="2"
          />
          <path
            d="M-84 62 C-58 78 -22 84 0 84 C26 84 62 76 86 58"
            fill="none"
            stroke="#a79db9"
            strokeOpacity="0.4"
            strokeWidth="2"
          />
          <rect x="-88" y="158" width="176" height="22" rx="11" fill="#211a2d" />

          {/* Chest console */}
          <rect
            x="-56"
            y="-24"
            width="112"
            height="92"
            rx="23"
            fill="#15101f"
            stroke="#43385d"
            strokeWidth="1.6"
          />
          <rect x="-36" y="-2" width="18" height="4" rx="2" fill="#a77bff" />
          <rect x="-11" y="-2" width="18" height="4" rx="2" fill="#5d8cff" />
          <rect x="14" y="-2" width="18" height="4" rx="2" fill="#ff9c63" />
          <circle cx="30" cy="36" r="13" fill="none" stroke="#a77bff" strokeWidth="1.6" />
          <circle cx="30" cy="36" r="5" fill="#a77bff" opacity="0.7" />
          <path d="M-32 30 H-6" stroke="#5d8cff" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
          <path d="M-32 40 H-12" stroke="#a77bff" strokeOpacity="0.42" strokeWidth="2" strokeLinecap="round" />

          {/* Shoulders */}
          <circle cx="-80" cy="10" r="27" fill="url(#hero-suit-shade)" />
          <circle cx="80" cy="10" r="27" fill="url(#hero-suit-shade)" />

          {/* Arms */}
          <path
            d="M-91 18 C-142 46 -157 114 -144 176"
            fill="none"
            stroke="url(#hero-suit)"
            strokeWidth="42"
            strokeLinecap="round"
          />
          <path
            d="M-102 112 C-119 128 -130 148 -136 168"
            fill="none"
            stroke="#9187a6"
            strokeOpacity="0.4"
            strokeWidth="2"
          />
          <circle cx="-141" cy="192" r="23" fill="#171120" />
          <circle cx="-147" cy="187" r="7" fill="#a77bff" opacity="0.55" />

          <path
            d="M91 18 C145 38 170 100 160 158"
            fill="none"
            stroke="url(#hero-suit)"
            strokeWidth="42"
            strokeLinecap="round"
          />
          <path
            d="M106 108 C126 124 142 140 151 156"
            fill="none"
            stroke="#9187a6"
            strokeOpacity="0.4"
            strokeWidth="2"
          />
          <circle cx="157" cy="176" r="23" fill="#171120" />
          <circle cx="152" cy="171" r="7" fill="#5d8cff" opacity="0.55" />

          {/* Legs */}
          <path
            d="M-50 186 C-56 246 -60 292 -66 330"
            fill="none"
            stroke="url(#hero-suit)"
            strokeWidth="58"
            strokeLinecap="round"
          />
          <path
            d="M50 186 C56 246 60 292 66 330"
            fill="none"
            stroke="url(#hero-suit)"
            strokeWidth="58"
            strokeLinecap="round"
          />
          <path d="M-50 208 H-24" stroke="#9187a6" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
          <path d="M48 208 H24" stroke="#9187a6" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />

          {/* Boots */}
          <g transform="rotate(-4 -66 356)">
            <rect x="-106" y="328" width="80" height="50" rx="21" fill="url(#hero-suit-shade)" />
            <rect x="-106" y="360" width="80" height="18" rx="9" fill="#171120" />
          </g>
          <g transform="rotate(4 66 356)">
            <rect x="26" y="328" width="80" height="50" rx="21" fill="url(#hero-suit-shade)" />
            <rect x="26" y="360" width="80" height="18" rx="9" fill="#171120" />
          </g>

          {/* Neck ring */}
          <rect x="-48" y="-86" width="96" height="22" rx="11" fill="#211a2d" />

          {/* Helmet */}
          <circle
            cx="0"
            cy="-166"
            r="116"
            fill="url(#hero-suit)"
            stroke="#fffaff"
            strokeOpacity="0.5"
            strokeWidth="2"
          />
          <ellipse
            cx="0"
            cy="-158"
            rx="89"
            ry="83"
            fill="url(#hero-visor)"
            stroke="url(#hero-rim)"
            strokeWidth="3"
          />
          <path
            d="M-72 -184 C-55 -221 -16 -234 24 -225"
            fill="none"
            stroke="#f2ecff"
            strokeOpacity="0.34"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="-56" cy="-190" r="5" fill="#d7c8ff" opacity="0.75" />

          {/* Ear modules */}
          <rect x="-136" y="-188" width="30" height="54" rx="15" fill="url(#hero-suit-shade)" />
          <rect x="106" y="-188" width="30" height="54" rx="15" fill="url(#hero-suit-shade)" />

          {/* Antenna */}
          <path d="M124 -180 L154 -252" stroke="#cec4df" strokeWidth="3" strokeLinecap="round" />
          <circle cx="155" cy="-255" r="6" fill="#ff9c63" />
          <circle cx="155" cy="-255" r="13" fill="#ff9c63" opacity="0.2" filter="url(#hero-tight)" />
        </g>
      </g>

      {/* Floating fragments */}
      <g>
        <rect
          x="168"
          y="272"
          width="18"
          height="18"
          rx="4"
          transform="rotate(24 177 281)"
          fill="none"
          stroke="#a77bff"
          strokeOpacity="0.5"
        />
        <path d="M545 322 L557 338 L539 342 Z" fill="none" stroke="#5d8cff" strokeOpacity="0.45" />
        <circle cx="536" cy="470" r="4" fill="#ff9c63" opacity="0.6" />
        <circle cx="152" cy="526" r="3" fill="#a77bff" opacity="0.5" />
      </g>

      <g fill="#d9cdff">
        {motes.map(([x, y, radius]) => (
          <circle
            key={`${x}-${y}`}
            cx={360 + x}
            cy={380 + y}
            r={radius}
            opacity="0.28"
          />
        ))}
      </g>

      <path
        d="M44 704 Q 360 610 676 704"
        fill="none"
        stroke="url(#hero-beam)"
        strokeWidth="1.2"
        opacity="0.45"
      />
    </svg>
  )
}
