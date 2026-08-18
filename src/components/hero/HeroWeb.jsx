/**
 * Renders public/svg/web/hero-web.svg inline (rather than via <img>) so GSAP
 * can target individual paths/nodes for stroke-draw and glow animation.
 * Geometry matches the static asset file 1:1.
 */
export default function HeroWeb({ rootRef, primaryRefs, nodeRefs }) {
  return (
    <svg
      ref={rootRef}
      className="hero-web"
      viewBox="0 0 1200 1200"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id="heroWebGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="heroWebNodeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF2A32" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FF2A32" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* secondary spokes — static, low emphasis */}
      <g stroke="#666666" strokeOpacity="0.35" strokeWidth="1">
        <path d="M600,600 L1023.81,825.35" />
        <path d="M600,600 L504.6,1090.81" />
        <path d="M600,600 L130,600" />
        <path d="M600,600 L367.61,162.94" />
        <path d="M600,600 L719.22,83.58" />
        <path d="M600,600 L1041.68,355.17" />
      </g>

      {/* primary spokes — draw-animated */}
      <g stroke="#D71920" strokeOpacity="0.85" strokeWidth="1.5">
        {[
          "M600,600 L1120,600",
          "M600,600 L854.23,1098.96",
          "M600,600 L137.13,878.12",
          "M600,600 L144.03,292.44",
        ].map((d, i) => (
          <path
            key={d}
            ref={(el) => (primaryRefs.current[i] = el)}
            d={d}
            pathLength="1"
            strokeDasharray="1"
          />
        ))}
      </g>

      <path
        d="M782,600 L748.34,678.87 L688.98,774.64 L566.61,771.78 L438,697.34 L435.5,600 L440.41,492.36 L518.66,447.03 L641.73,419.25 L754.59,514.31 Z"
        stroke="#666666"
        strokeOpacity="0.3"
        strokeWidth="0.75"
      />

      <path
        ref={(el) => (primaryRefs.current[4] = el)}
        d="M912,600 L854.29,735.21 L752.54,899.38 L542.76,894.49 L322.28,766.87 L318,600 L326.42,415.47 L460.57,337.76 L671.53,290.15 L865.01,453.1 Z"
        stroke="#D71920"
        strokeOpacity="0.9"
        strokeWidth="1.5"
        pathLength="1"
        strokeDasharray="1"
      />

      <path
        d="M1026.4,600 L947.53,784.78 L808.47,1009.15 L521.77,1002.47 L220.45,828.06 L214.6,600 L226.1,347.8 L409.44,241.61 L697.76,176.54 L962.18,399.24 Z"
        stroke="#666666"
        strokeOpacity="0.25"
        strokeWidth="0.75"
      />

      <g filter="url(#heroWebGlow)">
        {[
          [912, 600],
          [322.28, 766.87],
          [671.53, 290.15],
        ].map(([cx, cy], i) => (
          <circle
            key={`${cx}-${cy}`}
            ref={(el) => (nodeRefs.current[i] = el)}
            cx={cx}
            cy={cy}
            r="16"
            fill="url(#heroWebNodeGlow)"
          />
        ))}
        <circle
          ref={(el) => (nodeRefs.current[3] = el)}
          cx="600"
          cy="600"
          r="5"
          fill="#FF2A32"
        />
      </g>
    </svg>
  );
}
