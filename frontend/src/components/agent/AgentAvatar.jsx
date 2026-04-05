/**
 * Unique SVG avatar illustrations for each agent.
 * Each avatar is 80x80, designed to be vivid against the dark gradient background.
 */

export function DesignAgentAvatar() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="dg1" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#c084fc"/>
          <stop offset="100%" stopColor="#7c3aed"/>
        </radialGradient>
        <radialGradient id="dg2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e9d5ff" stopOpacity="0.3"/>
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0"/>
        </radialGradient>
      </defs>
      {/* Glow */}
      <circle cx="40" cy="40" r="38" fill="url(#dg2)"/>
      {/* Base circle */}
      <circle cx="40" cy="40" r="34" fill="url(#dg1)" opacity="0.15"/>
      <circle cx="40" cy="40" r="34" stroke="#a855f7" strokeWidth="1" strokeOpacity="0.4"/>
      {/* Compass/pencil design */}
      <circle cx="40" cy="40" r="22" stroke="#c084fc" strokeWidth="1.5" strokeOpacity="0.5" strokeDasharray="3 3"/>
      {/* Pencil */}
      <g transform="translate(40,40) rotate(-35)">
        <rect x="-4" y="-18" width="8" height="22" rx="1.5" fill="#c084fc" opacity="0.9"/>
        <polygon points="-4,4 4,4 0,12" fill="#e9d5ff"/>
        <rect x="-4" y="-22" width="8" height="5" rx="1" fill="#7c3aed"/>
        <line x1="0" y1="10" x2="0" y2="13" stroke="#fbbf24" strokeWidth="1.5"/>
      </g>
      {/* Dots */}
      {[0, 60, 120, 180, 240, 300].map((a, i) => (
        <circle key={i} cx={40 + 28 * Math.cos(a * Math.PI / 180)} cy={40 + 28 * Math.sin(a * Math.PI / 180)} r="2" fill="#a855f7" opacity="0.6"/>
      ))}
    </svg>
  )
}

export function GovernanceAgentAvatar() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="gg1" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#6ee7b7"/>
          <stop offset="100%" stopColor="#059669"/>
        </radialGradient>
      </defs>
      <circle cx="40" cy="40" r="34" fill="#059669" opacity="0.12"/>
      <circle cx="40" cy="40" r="34" stroke="#10b981" strokeWidth="1" strokeOpacity="0.3"/>
      {/* Shield */}
      <path d="M40 18 L56 24 L56 40 Q56 54 40 62 Q24 54 24 40 L24 24 Z"
        fill="url(#gg1)" opacity="0.25" stroke="#10b981" strokeWidth="1.5"/>
      {/* Checkmark */}
      <path d="M32 40 L38 46 L50 34" stroke="#6ee7b7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Stars */}
      {[[28, 24], [52, 30], [52, 52], [28, 56]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2" fill="#34d399" opacity="0.5"/>
      ))}
    </svg>
  )
}

export function ApiAgentAvatar() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ag1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8"/>
          <stop offset="100%" stopColor="#0284c7"/>
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="34" fill="#0284c7" opacity="0.12"/>
      <circle cx="40" cy="40" r="34" stroke="#0ea5e9" strokeWidth="1" strokeOpacity="0.3"/>
      {/* Brackets */}
      <path d="M24 28 L18 40 L24 52" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M56 28 L62 40 L56 52" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      {/* API text lines */}
      <rect x="32" y="33" width="16" height="2.5" rx="1.25" fill="#7dd3fc" opacity="0.9"/>
      <rect x="29" y="39" width="22" height="2.5" rx="1.25" fill="#38bdf8" opacity="0.7"/>
      <rect x="34" y="45" width="12" height="2.5" rx="1.25" fill="#7dd3fc" opacity="0.5"/>
    </svg>
  )
}

export function TechAgentAvatar() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="tg1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#c4b5fd"/>
          <stop offset="100%" stopColor="#6d28d9"/>
        </radialGradient>
      </defs>
      <circle cx="40" cy="40" r="34" fill="#6d28d9" opacity="0.12"/>
      <circle cx="40" cy="40" r="34" stroke="#a78bfa" strokeWidth="1" strokeOpacity="0.3"/>
      {/* CPU chip */}
      <rect x="28" y="28" width="24" height="24" rx="3" fill="#a78bfa" opacity="0.15" stroke="#a78bfa" strokeWidth="1.5"/>
      <rect x="33" y="33" width="14" height="14" rx="2" fill="#c4b5fd" opacity="0.3"/>
      {/* Pins */}
      {[32, 38, 44].map(y => (
        <g key={y}>
          <line x1="22" y1={y} x2="28" y2={y} stroke="#a78bfa" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="52" y1={y} x2="58" y2={y} stroke="#a78bfa" strokeWidth="1.5" strokeLinecap="round"/>
        </g>
      ))}
      {[32, 38, 44].map(x => (
        <g key={x}>
          <line x1={x} y1="22" x2={x} y2="28" stroke="#a78bfa" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1={x} y1="52" x2={x} y2="58" stroke="#a78bfa" strokeWidth="1.5" strokeLinecap="round"/>
        </g>
      ))}
      {/* Center dot */}
      <circle cx="40" cy="40" r="3" fill="#e9d5ff"/>
    </svg>
  )
}

export function AdrAgentAvatar() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="rg1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fb7185"/>
          <stop offset="100%" stopColor="#be123c"/>
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="34" fill="#be123c" opacity="0.12"/>
      <circle cx="40" cy="40" r="34" stroke="#f43f5e" strokeWidth="1" strokeOpacity="0.3"/>
      {/* Document */}
      <rect x="26" y="20" width="28" height="36" rx="3" fill="#f43f5e" opacity="0.12" stroke="#fb7185" strokeWidth="1.5"/>
      {/* Fold corner */}
      <path d="M46 20 L54 28" stroke="#fb7185" strokeWidth="1.5"/>
      <path d="M46 20 L46 28 L54 28" fill="#fb7185" opacity="0.2"/>
      {/* Lines */}
      <line x1="31" y1="34" x2="49" y2="34" stroke="#fb7185" strokeWidth="1.5" strokeLinecap="round" opacity="0.8"/>
      <line x1="31" y1="40" x2="49" y2="40" stroke="#fb7185" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
      <line x1="31" y1="46" x2="42" y2="46" stroke="#fb7185" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
    </svg>
  )
}

export function PatternsAgentAvatar() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="pg1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#67e8f9"/>
          <stop offset="100%" stopColor="#0891b2"/>
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="34" fill="#0891b2" opacity="0.12"/>
      <circle cx="40" cy="40" r="34" stroke="#06b6d4" strokeWidth="1" strokeOpacity="0.3"/>
      {/* Hexagons */}
      {[
        [40, 26, 9],
        [27, 33, 9],
        [53, 33, 9],
        [40, 54, 9],
        [27, 47, 9],
        [53, 47, 9],
      ].map(([cx, cy, r], i) => (
        <polygon key={i}
          points={Array.from({length:6},(_,j)=>`${cx+r*Math.cos((j*60-30)*Math.PI/180)},${cy+r*Math.sin((j*60-30)*Math.PI/180)}`).join(' ')}
          fill="#06b6d4"
          fillOpacity={i === 0 ? 0.3 : 0.12}
          stroke="#22d3ee"
          strokeWidth="1"
          strokeOpacity={i === 0 ? 0.8 : 0.4}
        />
      ))}
    </svg>
  )
}

export function RefArchAgentAvatar() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fdba74"/>
          <stop offset="100%" stopColor="#c2410c"/>
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="34" fill="#c2410c" opacity="0.12"/>
      <circle cx="40" cy="40" r="34" stroke="#f97316" strokeWidth="1" strokeOpacity="0.3"/>
      {/* Building */}
      <rect x="26" y="38" width="28" height="22" rx="1.5" fill="#f97316" opacity="0.15" stroke="#fb923c" strokeWidth="1.5"/>
      {/* Roof / triangle */}
      <path d="M22 38 L40 22 L58 38" fill="#f97316" opacity="0.2" stroke="#fb923c" strokeWidth="1.5" strokeLinejoin="round"/>
      {/* Windows */}
      {[[30,43],[37,43],[44,43],[30,52],[44,52]].map(([x,y],i) => (
        <rect key={i} x={x} y={y} width="6" height="6" rx="1" fill="#fdba74" opacity="0.5"/>
      ))}
      {/* Door */}
      <rect x="37" y="52" width="6" height="8" rx="1" fill="#fdba74" opacity="0.7"/>
      {/* Flag */}
      <line x1="40" y1="22" x2="40" y2="16" stroke="#fdba74" strokeWidth="1.5"/>
      <polygon points="40,16 47,19 40,22" fill="#fbbf24" opacity="0.9"/>
    </svg>
  )
}