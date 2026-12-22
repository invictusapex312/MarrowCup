import { useId } from 'react';
import { ACCENT_HEX } from '../../content/site';
import type { AccentKey } from '../../content/types';

export interface CupProps {
  accent?: AccentKey;
  productName?: string;
  label?: string;
  lidColor?: 'espresso' | 'accent';
  sleeveColor?: string;
  showShadow?: boolean;
  className?: string;
  imageUrl?: string;
  imageAlt?: string;
  variant?: 'hero' | 'compact' | 'featured';
}

function shadeHex(hex: string, percent: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, ((num >> 16) & 0xff) + Math.round(255 * percent)));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + Math.round(255 * percent)));
  const b = Math.min(255, Math.max(0, (num & 0xff) + Math.round(255 * percent)));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export function Cup({
  accent = 'honey',
  productName = 'Morrow Cup',
  label = 'Fresh pour',
  lidColor = 'espresso',
  sleeveColor,
  showShadow = true,
  className = '',
  imageUrl,
  imageAlt,
  variant = 'featured',
}: CupProps) {
  const uid = useId().replace(/:/g, '');
  const baseAccent = sleeveColor ?? ACCENT_HEX[accent];
  const sleeveLight = shadeHex(baseAccent, 0.14);
  const sleeveDark = shadeHex(baseAccent, -0.18);
  const sleeveEdge = shadeHex(baseAccent, -0.28);

  const lidBase = lidColor === 'accent' ? shadeHex(baseAccent, -0.24) : '#3B2519';
  const lidLight = lidColor === 'accent' ? shadeHex(baseAccent, -0.06) : '#5C3C2A';
  const lidDark = lidColor === 'accent' ? shadeHex(baseAccent, -0.36) : '#21130C';

  // Use dark ink on bright honey sleeve, crisp cream on deeper shades for legibility
  const isLightSleeve =
    baseAccent.toLowerCase() === '#e3b866' || baseAccent.toLowerCase() === '#e59a76';
  const inkColor = isLightSleeve ? '#2B1C14' : '#FFFBF5';
  const inkMuted = isLightSleeve ? 'rgba(43,28,20,0.68)' : 'rgba(255,251,245,0.78)';

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={imageAlt ?? productName}
        className={`object-contain select-none ${className}`}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <svg
      viewBox="0 0 260 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none overflow-visible ${className}`}
      role="img"
      aria-label={`${productName} takeaway cup`}
    >
      <defs>
        {/* Cylindrical matte white paper body */}
        <linearGradient id={`${uid}-body`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E4D7C8" />
          <stop offset="16%" stopColor="#FAF4EC" />
          <stop offset="44%" stopColor="#FFFFFF" />
          <stop offset="76%" stopColor="#F5ECE1" />
          <stop offset="93%" stopColor="#E0CFC0" />
          <stop offset="100%" stopColor="#CEB9A5" />
        </linearGradient>

        {/* Sleeve cylindrical lighting */}
        <linearGradient id={`${uid}-sleeve`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={sleeveEdge} />
          <stop offset="18%" stopColor={sleeveDark} />
          <stop offset="44%" stopColor={sleeveLight} />
          <stop offset="74%" stopColor={baseAccent} />
          <stop offset="94%" stopColor={sleeveDark} />
          <stop offset="100%" stopColor={sleeveEdge} />
        </linearGradient>

        {/* Lid lighting */}
        <linearGradient id={`${uid}-lid`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={lidDark} />
          <stop offset="22%" stopColor={lidLight} />
          <stop offset="52%" stopColor={lidBase} />
          <stop offset="86%" stopColor={lidDark} />
          <stop offset="100%" stopColor={lidDark} />
        </linearGradient>

        {/* Lid top sheen */}
        <linearGradient id={`${uid}-lid-top`} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor={lidLight} />
          <stop offset="60%" stopColor={lidBase} />
          <stop offset="100%" stopColor={lidDark} />
        </linearGradient>

        {/* Vertical contact shadow under lid */}
        <linearGradient id={`${uid}-lip-shadow`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2B1C14" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#2B1C14" stopOpacity="0" />
        </linearGradient>

        {/* Soft ground shadow */}
        <radialGradient id={`${uid}-ground`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2B1C14" stopOpacity="0.22" />
          <stop offset="60%" stopColor="#2B1C14" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#2B1C14" stopOpacity="0" />
        </radialGradient>

        {/* Clip sleeve ribs */}
        <clipPath id={`${uid}-sleeve-clip`}>
          <path d="M51 124 Q130 137 209 124 L199 242 Q130 253 61 242 Z" />
        </clipPath>
      </defs>

      {/* Soft contact shadow on surface */}
      {showShadow && (
        <ellipse cx="130" cy="336" rx="76" ry="15" fill={`url(#${uid}-ground)`} />
      )}

      {/* Cup main body (tapered cylinder) */}
      <g>
        <path
          d="M44 74 Q130 88 216 74 L192 318 Q130 331 68 318 Z"
          fill={`url(#${uid}-body)`}
        />
        {/* Subtle bottom rim contour */}
        <path
          d="M68 314 Q130 326 192 314 L190 322 Q130 334 70 322 Z"
          fill="#D4C2B0"
          opacity="0.55"
        />
        {/* Right-edge soft rim light */}
        <path
          d="M198 78 L178 316"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
        {/* Soft left cylindrical ambient shade */}
        <path
          d="M52 78 L75 316"
          stroke="#2B1C14"
          strokeWidth="6"
          strokeOpacity="0.03"
          strokeLinecap="round"
        />
        {/* Cast shadow immediately below lid overhang */}
        <path
          d="M44 74 Q130 88 216 74 L213 102 Q130 116 47 102 Z"
          fill={`url(#${uid}-lip-shadow)`}
        />
      </g>

      {/* Cast shadow beneath cardboard sleeve */}
      <path
        d="M61 240 Q130 251 199 240 L197 254 Q130 264 63 254 Z"
        fill="#2B1C14"
        opacity="0.11"
      />

      {/* Corrugated cardboard sleeve */}
      <g>
        <path
          d="M51 124 Q130 137 209 124 L199 242 Q130 253 61 242 Z"
          fill={`url(#${uid}-sleeve)`}
        />

        {/* Delicate vertical sleeve ribbing */}
        <g clipPath={`url(#${uid}-sleeve-clip)`} opacity="0.12">
          {Array.from({ length: 19 }).map((_, idx) => {
            const x = 58 + idx * 8.2;
            return (
              <line
                key={idx}
                x1={x}
                y1="120"
                x2={x - 1.5}
                y2="256"
                stroke={idx % 2 === 0 ? '#FFFFFF' : '#2B1C14'}
                strokeWidth="1.2"
              />
            );
          })}
        </g>

        {/* Top and bottom crimped sleeve edge highlights */}
        <path
          d="M51 124 Q130 137 209 124"
          stroke="#FFFFFF"
          strokeOpacity="0.4"
          strokeWidth="1.6"
          fill="none"
        />
        <path
          d="M61 242 Q130 253 199 242"
          stroke="#2B1C14"
          strokeOpacity="0.24"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Subtle geometric center band ring */}
        <path
          d="M78 147 Q130 154 182 147"
          stroke={inkMuted}
          strokeWidth="0.8"
          strokeOpacity="0.5"
          fill="none"
        />
        <path
          d="M84 226 Q130 232 176 226"
          stroke={inkMuted}
          strokeWidth="0.8"
          strokeOpacity="0.5"
          fill="none"
        />

        {/* Small coffee bean emblem */}
        <g transform="translate(130 163)">
          <ellipse
            cx="0"
            cy="0"
            rx="7.5"
            ry="5.2"
            transform="rotate(-24)"
            fill={inkColor}
            fillOpacity="0.92"
          />
          <path
            d="M-4.8 1.5 Q0 -1 4.8 -1.5"
            stroke={baseAccent}
            strokeWidth="1.25"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Morrow Cup script wordmark on sleeve */}
        <text
          x="130"
          y={variant === 'compact' ? 198 : 196}
          textAnchor="middle"
          fill={inkColor}
          style={{
            fontFamily: '"Damion", cursive',
            fontSize: variant === 'compact' ? '26px' : '28px',
          }}
        >
          Morrow
        </text>
        <text
          x="130"
          y={variant === 'compact' ? 214 : 213}
          textAnchor="middle"
          fill={inkMuted}
          style={{
            fontFamily: '"Poppins", sans-serif',
            fontSize: '9.5px',
            fontWeight: 500,
            letterSpacing: '0.16em',
          }}
        >
          {label.toUpperCase()}
        </text>
      </g>

      {/* Domed takeaway lid assembly */}
      <g>
        {/* Lid lower collar gripping rim */}
        <path
          d="M36 62 Q130 78 224 62 L222 76 Q130 92 38 76 Z"
          fill={`url(#${uid}-lid)`}
        />
        {/* Rim catchlight */}
        <path
          d="M38 62 Q130 77 222 62"
          stroke="#FFFFFF"
          strokeOpacity="0.28"
          strokeWidth="1.4"
          fill="none"
        />
        {/* Mid stepped shelf */}
        <path
          d="M42 52 Q130 67 218 52 L223 62 Q130 78 37 62 Z"
          fill={`url(#${uid}-lid-top)`}
        />
        {/* Upper crown wall */}
        <path
          d="M54 36 Q130 48 206 36 L216 52 Q130 66 44 52 Z"
          fill={`url(#${uid}-lid)`}
        />
        {/* Flat recessed top ellipse */}
        <ellipse
          cx="130"
          cy="35"
          rx="76"
          ry="11"
          fill={`url(#${uid}-lid-top)`}
        />
        <ellipse
          cx="130"
          cy="35"
          rx="66"
          ry="8.2"
          fill={lidDark}
          fillOpacity="0.4"
        />
        {/* Sip opening raised tab */}
        <path
          d="M170 35 L194 37 Q196 42 190 43 L168 41 Z"
          fill={lidDark}
          opacity="0.7"
        />
        <ellipse cx="182" cy="39" rx="7" ry="1.8" fill="#120A06" opacity="0.75" />
        {/* Tiny vent pinhole */}
        <circle cx="88" cy="36" r="1.9" fill="#120A06" opacity="0.75" />
        {/* Top specular highlight arc */}
        <path
          d="M72 31 Q124 26 176 31"
          stroke="#FFFFFF"
          strokeOpacity="0.24"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
        {/* Front highlight along lower collar */}
        <path
          d="M56 71 Q98 79 138 79"
          stroke="#FFFFFF"
          strokeOpacity="0.18"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}
