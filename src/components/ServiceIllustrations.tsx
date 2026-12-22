/*
 * Hand-drawn style line illustrations for the three marketing services.
 * They sit still until their tab is hovered, focused or (on touch screens)
 * always; the motion lives in globals.css under ".svc-*".
 */

const line = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const thin = { ...line, strokeWidth: 1.2 } as const;

function Heart({ x, y, s = 1, className = "" }: { x: number; y: number; s?: number; className?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        className={className}
        d="M0 4 C0 -1 -7 -1 -7 4 C-7 8 -2 11 0 13 C2 11 7 8 7 4 C7 -1 0 -1 0 4 Z"
        {...line}
        strokeWidth={1.6}
      />
    </g>
  );
}

/* 01 · Event sponsorship: stadium stands with an LED perimeter board that scrolls the sponsor's brand. */
export function EventIllustration({ brand }: { brand: string }) {
  const rows = [34, 56, 78];
  const seats = Array.from({ length: 19 }, (_, i) => 22 + i * 19);
  const panels = [0, 1, 2, 3];
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden>
      <defs>
        <clipPath id="svc-board-clip">
          <rect x="24" y="140" width="352" height="48" rx="3" />
        </clipPath>
      </defs>

      {/* spotlights */}
      <path className="svc-beam svc-fill-soft" d="M18 0 L70 0 L160 130 L110 130 Z" />
      <path className="svc-beam svc-beam-2 svc-fill-soft" d="M330 0 L382 0 L290 130 L240 130 Z" />

      {/* stands */}
      {rows.map((y, r) => (
        <g key={y}>
          <path d={`M12 ${y + 12} H388`} {...line} />
          {seats.map((x) => (
            <path key={x} d={`M${x + (r % 2) * 6} ${y + 12} v-9 q0 -4 4 -4 h6 q4 0 4 4 v9`} {...thin} />
          ))}
        </g>
      ))}
      <path d="M12 112 H388" {...line} />
      {[30, 100, 170, 240, 310, 370].map((x) => (
        <path key={x} d={`M${x} 112 V96`} {...thin} />
      ))}
      <path d="M12 96 H388" {...thin} />

      {/* confetti */}
      {[
        [60, 20],
        [140, 8],
        [210, 26],
        [280, 12],
        [350, 22],
        [100, 34],
        [250, 40],
      ].map(([x, y], i) => (
        <rect key={i} className={`svc-confetti svc-fill d${i % 4}`} x={x} y={y} width="6" height="9" rx="1" {...thin} />
      ))}

      {/* LED board */}
      <rect x="18" y="134" width="364" height="60" rx="6" {...line} strokeWidth={2.4} />
      <g clipPath="url(#svc-board-clip)">
        <g className="svc-marquee">
          {panels.map((p) => (
            <g key={p} transform={`translate(${24 + p * 176} 140)`}>
              <rect width="176" height="48" className="svc-fill" {...thin} />
              <path d="M8 4 L32 24 L8 44 Z" fill="currentColor" />
              <path d="M32 4 L32 24 L52 4 Z" fill="currentColor" opacity="0.85" />
              <text x="112" y="30" textAnchor="middle" className="svc-text" fontSize="15" fontWeight="800" fill="currentColor">
                {brand}
              </text>
            </g>
          ))}
        </g>
      </g>
      <path d="M40 194 V204 M360 194 V204" {...line} />

      {/* pitch */}
      <path d="M0 204 H400" {...line} />
      {Array.from({ length: 26 }, (_, i) => (
        <path key={i} d={`M${8 + i * 15} 216 l4 -7 M${14 + i * 15} 232 l3 -6`} {...thin} />
      ))}
    </svg>
  );
}

/* 02 · Billboards & screens: skyline, palm, a lit billboard rotating ads, moving traffic. */
export function BillboardIllustration({ ads }: { ads: [string, string, string] }) {
  const buildings = [
    [14, 110, 30, 100],
    [48, 80, 26, 130],
    [78, 120, 34, 90],
    [116, 60, 24, 150],
    [144, 100, 30, 110],
    [180, 130, 22, 80],
    [336, 90, 26, 120],
    [366, 120, 28, 90],
  ];
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden>
      <defs>
        <clipPath id="svc-ad-clip">
          <rect x="206" y="44" width="160" height="78" rx="2" />
        </clipPath>
      </defs>

      {/* clouds */}
      <g className="svc-cloud">
        <path d="M30 34 q6 -14 20 -8 q8 -12 22 -2 q14 -2 12 10 Z" {...line} />
      </g>
      <g className="svc-cloud svc-cloud-2">
        <path d="M250 22 q5 -10 16 -6 q7 -9 17 -1 q11 -1 9 7 Z" {...line} />
      </g>

      {/* skyline */}
      {buildings.map(([x, y, w, h], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} {...line} strokeWidth={1.6} />
          {Array.from({ length: Math.floor(h / 14) - 1 }, (_, r) => (
            <path key={r} className={r % 3 === i % 3 ? "svc-window" : undefined} d={`M${x + 6} ${y + 10 + r * 14} h${w - 12}`} {...thin} />
          ))}
        </g>
      ))}
      <path d="M124 60 V44 M128 50 V40" {...line} />

      {/* billboard */}
      <path d="M278 122 V210 M294 122 V210" {...line} strokeWidth={2.4} />
      <path d="M278 140 L294 156 M294 140 L278 156 M278 170 L294 186 M294 170 L278 186" {...thin} />
      <path d="M196 128 H376" {...line} />
      <rect x="200" y="38" width="172" height="90" rx="4" {...line} strokeWidth={2.6} />
      {[222, 262, 302, 342].map((x) => (
        <g key={x}>
          <path className="svc-lamp-beam svc-fill-soft" d={`M${x - 4} 32 L${x - 18} 60 L${x + 18} 60 L${x + 4} 32 Z`} stroke="none" />
          <path d={`M${x} 38 V30 M${x - 6} 28 h12`} {...line} />
        </g>
      ))}
      <g clipPath="url(#svc-ad-clip)">
        <g className="svc-ads">
          {[...ads, ads[0]].map((text, i) => (
            <g key={i} transform={`translate(${206 + i * 160} 44)`}>
              <rect width="160" height="78" className={i % 2 ? "svc-paper" : "svc-fill"} {...thin} />
              <text x="80" y="47" textAnchor="middle" fontSize="16" fontWeight="900" fill="currentColor" className="svc-text">
                {text}
              </text>
            </g>
          ))}
        </g>
      </g>

      {/* palm */}
      <path d="M58 214 C62 180 56 150 64 118" {...line} strokeWidth={2.6} />
      <g className="svc-palm">
        <path d="M64 118 C48 104 30 108 20 118 M64 118 C52 98 58 86 70 78 M64 118 C80 100 98 102 110 112 M64 118 C74 108 92 92 104 96 M64 118 C46 116 36 128 32 140" {...line} />
      </g>

      {/* road */}
      <path d="M0 212 H400 M0 252 H400" {...line} />
      <path className="svc-road" d="M0 232 H400" {...line} strokeDasharray="18 14" />

      {/* car */}
      <g className="svc-car">
        <path d="M0 226 h46 l-6 -10 h-24 l-8 10" {...line} className="svc-fill" />
        <circle cx="10" cy="228" r="4" {...line} />
        <circle cx="36" cy="228" r="4" {...line} />
      </g>
    </svg>
  );
}

/* 03 · Influencer campaigns: a phone going live, hearts floating up, follower count ticking, reactions popping. */
export function InfluencerIllustration({ live }: { live: string }) {
  const counts = ["12.4k", "12.9k", "13.6k", "14.2k", "12.4k"];
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden>
      <defs>
        <clipPath id="svc-count-clip">
          <rect x="166" y="190" width="68" height="18" />
        </clipPath>
      </defs>

      {/* dashed flight path with paper plane */}
      <path className="svc-dash" d="M40 220 C 40 120, 120 40, 200 24 S 340 30, 366 70" {...thin} strokeDasharray="5 6" />
      <g className="svc-plane">
        <path d="M352 52 L386 40 L370 74 L364 62 Z M364 62 L386 40" {...line} className="svc-paper" />
      </g>

      {/* phone */}
      <rect x="146" y="18" width="108" height="214" rx="18" {...line} strokeWidth={2.6} className="svc-paper" />
      <path d="M186 30 h28" {...line} strokeWidth={3} />
      <rect x="156" y="42" width="88" height="140" rx="8" {...thin} />
      <circle cx="200" cy="94" r="26" {...line} className="svc-fill" />
      <circle cx="191" cy="90" r="2" fill="currentColor" />
      <circle cx="209" cy="90" r="2" fill="currentColor" />
      <path d="M190 102 q10 8 20 0" {...line} />
      <path d="M176 128 q24 -14 48 0 v30 h-48 Z" {...line} />
      <g className="svc-live">
        <rect x="162" y="48" width="34" height="14" rx="7" className="svc-fill" {...thin} />
        <circle cx="170" cy="55" r="2.4" fill="currentColor" />
        <text x="183" y="58.5" textAnchor="middle" fontSize="8" fontWeight="800" fill="currentColor" className="svc-text">
          {live}
        </text>
      </g>
      <g clipPath="url(#svc-count-clip)">
        <g className="svc-count">
          {counts.map((c, i) => (
            <text key={i} x="200" y={204 + i * 18} textAnchor="middle" fontSize="13" fontWeight="800" fill="currentColor" className="svc-text">
              {c}
            </text>
          ))}
        </g>
      </g>
      <Heart x={234} y={162} s={1.1} className="svc-fill" />

      {/* floating hearts */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i} className={`svc-float d${i}`}>
          <Heart x={262 + (i % 2) * 14} y={150} s={0.9 + (i % 3) * 0.2} className="svc-fill" />
        </g>
      ))}

      {/* reactions */}
      <g className="svc-pop d0">
        <rect x="58" y="92" width="62" height="36" rx="10" {...line} className="svc-paper" />
        <path d="M70 134 l6 -6 h8" {...line} />
        <path d="M74 120 v-12 h6 l4 -8 q6 0 4 8 h10 q4 0 3 5 l-3 9 q-1 3 -5 3 Z" {...thin} className="svc-fill" />
      </g>
      <g className="svc-pop d1">
        <rect x="278" y="96" width="78" height="40" rx="10" {...line} className="svc-paper" />
        <path d="M290 110 h50 M290 122 h34" {...thin} />
        <path d="M344 142 l-6 -6" {...line} />
      </g>
      <g className="svc-pop d2">
        <path d="M86 52 l5 10 11 2 -8 8 2 11 -10 -5 -10 5 2 -11 -8 -8 11 -2 Z" {...line} className="svc-fill" />
      </g>
      <g className="svc-pop d3">
        <circle cx="318" cy="186" r="16" {...line} className="svc-paper" />
        <path d="M311 192 h14 l-2 -3 v-6 a5 5 0 0 0 -10 0 v6 Z M316 195 h4" {...thin} />
      </g>
    </svg>
  );
}
