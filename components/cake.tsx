/**
 * Birthday cake, drawn as SVG so it stays crisp at any size and can be
 * themed from CSS. The flames flicker via SMIL-free CSS keyframes declared
 * inline, which keeps the component self-contained and reduced-motion safe
 * (the global media query in globals.css freezes them).
 */
export function Cake({ size = 96 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 96 96"
      width={size}
      height={size}
      role="img"
      aria-label="Birthday cake with lit candles"
      className="overflow-visible"
    >
      <defs>
        <linearGradient id="cake-plate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dbeafe" />
          <stop offset="100%" stopColor="#93c5fd" />
        </linearGradient>
        <linearGradient id="cake-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id="cake-icing" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#bfdbfe" />
        </linearGradient>
        <radialGradient id="cake-flame">
          <stop offset="0%" stopColor="#fff7cc" />
          <stop offset="45%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f97316" />
        </radialGradient>
        <filter id="cake-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="2.4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Candles */}
      {[30, 48, 66].map((x, i) => (
        <g key={x}>
          <rect
            x={x - 2.5}
            y={30}
            width={5}
            height={16}
            rx={2}
            fill={i === 1 ? "#f9fafb" : "#bfdbfe"}
          />
          {/* Wick */}
          <rect x={x - 0.6} y={26} width={1.2} height={4} fill="#334155" />
          {/* Flame */}
          <ellipse
            cx={x}
            cy={22}
            rx={3.2}
            ry={5.4}
            fill="url(#cake-flame)"
            filter="url(#cake-glow)"
            style={{
              transformOrigin: `${x}px 27px`,
              animation: `flame 1.${3 + i}s ease-in-out ${i * 0.18}s infinite`,
            }}
          />
        </g>
      ))}

      {/* Cake body */}
      <rect x={16} y={58} width={64} height={24} rx={5} fill="url(#cake-body)" />
      {/* Icing with drips */}
      <path
        d="M16 58c0-3 2.5-5 5.5-5h53c3 0 5.5 2 5.5 5v4c-3 0-3.5 4-6.5 4s-3.5-4-6.5-4-3.5 4-6.5 4-3.5-4-6.5-4-3.5 4-6.5 4-3.5-4-6.5-4-3.5 4-6.5 4-3.5-4-6.5-4-3.5 4-6.5 4z"
        fill="url(#cake-icing)"
      />
      {/* Middle tier */}
      <rect x={26} y={44} width={44} height={16} rx={4} fill="url(#cake-body)" />
      <path
        d="M26 46c0-2 1.8-3.5 4-3.5h36c2.2 0 4 1.5 4 3.5v2.5c-2.2 0-2.6 3-4.8 3s-2.6-3-4.8-3-2.6 3-4.8 3-2.6-3-4.8-3-2.6 3-4.8 3-2.6-3-4.8-3-2.6 3-4.8 3z"
        fill="url(#cake-icing)"
      />

      {/* Sprinkles */}
      {[
        [26, 70],
        [38, 74],
        [52, 69],
        [64, 74],
        [72, 69],
        [34, 52],
        [58, 53],
      ].map(([cx, cy], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={1.6}
          fill={["#fbbf24", "#f472b6", "#ffffff", "#34d399"][i % 4]}
          opacity={0.9}
        />
      ))}

      {/* Plate */}
      <ellipse cx={48} cy={84} rx={40} ry={5} fill="url(#cake-plate)" />

      <style>{`
        @keyframes flame {
          0%, 100% { transform: scale(1) translateY(0); opacity: 1; }
          50%      { transform: scale(1.16, 0.9) translateY(-1px); opacity: .88; }
        }
      `}</style>
    </svg>
  );
}
