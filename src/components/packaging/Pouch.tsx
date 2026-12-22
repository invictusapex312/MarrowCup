import { useId } from 'react';
import { ACCENT_HEX } from '../../content/site';
import type { AccentKey } from '../../content/types';

export interface PouchProps {
  accent?: AccentKey;
  productName: string;
  label?: string;
  origin?: string;
  weight?: string;
  motif?: 'sun' | 'leaf' | 'berry' | 'ember' | 'wave' | 'drop' | 'bean';
  showShadow?: boolean;
  className?: string;
  imageUrl?: string;
  imageAlt?: string;
}

function shadeHex(hex: string, percent: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, ((num >> 16) & 0xff) + Math.round(255 * percent)));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + Math.round(255 * percent)));
  const b = Math.min(255, Math.max(0, (num & 0xff) + Math.round(255 * percent)));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function MotifArtwork({
  motif,
  color,
}: {
  motif: PouchProps['motif'];
  color: string;
}) {
  switch (motif) {
    case 'sun':
      return (
        <g stroke={color} strokeWidth="1.35" strokeLinecap="round" fill="none" opacity="0.72">
          <circle cx="0" cy="0" r="10" fill={color} fillOpacity="0.14" />
          <path d="M0 -18v4M0 14v4M-18 0h4M14 0h4M-12.5 -12.5l2.8 2.8M9.7 9.7l2.8 2.8M12.5 -12.5l-2.8 2.8M-9.7 9.7l-2.8 2.8" />
        </g>
      );
    case 'leaf':
      return (
        <g stroke={color} strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.74">
          <path d="M-12 12C-12 -6 2 -15 14 -14C14 2 4 14 -12 12Z" fill={color} fillOpacity="0.14" />
          <path d="M-12 12C-4 4 4 -4 12 -11" />
          <path d="M-2 2l-4 -6M2 -2l6 2" />
        </g>
      );
    case 'berry':
      return (
        <g stroke={color} strokeWidth="1.3" strokeLinecap="round" fill="none" opacity="0.74">
          <circle cx="-6" cy="5" r="6" fill={color} fillOpacity="0.16" />
          <circle cx="6" cy="5" r="6" fill={color} fillOpacity="0.16" />
          <circle cx="0" cy="-5" r="6" fill={color} fillOpacity="0.16" />
          <path d="M0 -11c0 -4 3 -7 6 -7" />
        </g>
      );
    case 'ember':
      return (
        <g stroke={color} strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.74">
          <path d="M0 -16C9 -6 12 2 10 9C8 14 4 17 0 17C-4 17 -8 14 -10 9C-12 2 -7 -5 0 -16Z" fill={color} fillOpacity="0.14" />
          <path d="M0 -5C3.5 0 4.5 5 3.5 8.5C2.8 11 1.5 12 0 12C-1.5 12 -2.8 11 -3.5 8.5C-4.5 5 -3 0 0 -5Z" />
        </g>
      );
    default:
      return (
        <g transform="rotate(-20)" opacity="0.74">
          <ellipse cx="0" cy="0" rx="11" ry="7.5" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.3" />
          <path d="M-8 1.5Q0 -2 8 -1.5" stroke={color} strokeWidth="1.3" strokeLinecap="round" fill="none" />
        </g>
      );
  }
}

export function Pouch({
  accent = 'honey',
  productName,
  label = 'Single origin',
  origin = 'Small batch',
  weight = '250 g',
  motif = 'bean',
  showShadow = true,
  className = '',
  imageUrl,
  imageAlt,
}: PouchProps) {
  const uid = useId().replace(/:/g, '');
  const accentHex = ACCENT_HEX[accent];
  const labelLight = shadeHex(accentHex, 0.14);
  const labelDark = shadeHex(accentHex, -0.09);

  // Dark espresso text on Honey/Sage/Peach for crisp WCAG legibility, cream on Mauve
  const useDarkText = accent !== 'mauve';
  const ink = useDarkText ? '#2B1C14' : '#FFFBF5';
  const inkMuted = useDarkText ? 'rgba(43,28,20,0.72)' : 'rgba(255,251,245,0.82)';

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={imageAlt ?? `${productName} coffee pouch`}
        className={`object-contain select-none ${className}`}
        loading="lazy"
        decoding="async"
      />
    );
  }

  // Split product name nicely into 1-2 lines
  const words = productName.split(' ');
  const line1 = words.length >= 2 ? words[0] : productName;
  const line2 = words.length >= 2 ? words.slice(1).join(' ') : '';

  return (
    <svg
      viewBox="0 0 240 316"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none overflow-visible ${className}`}
      role="img"
      aria-label={`${productName} stand-up coffee pouch`}
    >
      <defs>
        {/* Warm kraft stand-up pouch gradient */}
        <linearGradient id={`${uid}-kraft`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#CEB89D" />
          <stop offset="12%" stopColor="#E6D5BF" />
          <stop offset="44%" stopColor="#F1E4D3" />
          <stop offset="76%" stopColor="#E5D2B9" />
          <stop offset="93%" stopColor="#D3BC9F" />
          <stop offset="100%" stopColor="#C1A88A" />
        </linearGradient>

        {/* Vertical belly contour lighting */}
        <linearGradient id={`${uid}-belly`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2B1C14" stopOpacity="0.06" />
          <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.16" />
          <stop offset="68%" stopColor="#FFFFFF" stopOpacity="0.04" />
          <stop offset="90%" stopColor="#2B1C14" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#2B1C14" stopOpacity="0.2" />
        </linearGradient>

        {/* Label panel subtle cylindrical light */}
        <linearGradient id={`${uid}-label`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={labelDark} />
          <stop offset="35%" stopColor={labelLight} />
          <stop offset="72%" stopColor={accentHex} />
          <stop offset="100%" stopColor={labelDark} />
        </linearGradient>

        {/* Heat-seal top strip */}
        <linearGradient id={`${uid}-seal`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D1BC9F" />
          <stop offset="55%" stopColor="#E6D4BC" />
          <stop offset="100%" stopColor="#C4AD8E" />
        </linearGradient>

        {/* Ground shadow */}
        <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2B1C14" stopOpacity="0.2" />
          <stop offset="65%" stopColor="#2B1C14" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#2B1C14" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Elliptical contact shadow */}
      {showShadow && (
        <ellipse cx="120" cy="296" rx="82" ry="12" fill={`url(#${uid}-shadow)`} />
      )}

      {/* Pouch silhouette */}
      <g>
        {/* Top crimp seal bar with tear notches */}
        <path
          d="M44 24 C44 18 48 15 54 15 H186 C192 15 196 18 196 24 V36 L192 38.5 L196 41 V45 H44 V41 L48 38.5 L44 36 Z"
          fill={`url(#${uid}-seal)`}
        />
        {/* Subtle vertical crimp lines */}
        <g opacity="0.18" stroke="#2B1C14" strokeWidth="0.8">
          {Array.from({ length: 24 }).map((_, i) => (
            <line key={i} x1={52 + i * 5.9} y1="16" x2={52 + i * 5.9} y2="33" />
          ))}
        </g>

        {/* Zip-lock seam line */}
        <line x1="45" y1="45" x2="195" y2="45" stroke="#B79E80" strokeWidth="1.2" opacity="0.7" />
        <line x1="45" y1="47" x2="195" y2="47" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.5" />

        {/* Main pillowed stand-up body */}
        <path
          d="M44 45 L30 228 C29 258 34 278 48 286 Q120 299 192 286 C206 278 211 258 210 228 L196 45 Z"
          fill={`url(#${uid}-kraft)`}
        />

        {/* Overlay vertical lighting depth */}
        <path
          d="M44 45 L30 228 C29 258 34 278 48 286 Q120 299 192 286 C206 278 211 258 210 228 L196 45 Z"
          fill={`url(#${uid}-belly)`}
        />

        {/* Side gusset crease shadows */}
        <path
          d="M48 49 C40 135 37 222 48 284"
          stroke="#2B1C14"
          strokeWidth="2.5"
          strokeOpacity="0.06"
          fill="none"
        />
        <path
          d="M192 49 C200 135 203 222 192 284"
          stroke="#2B1C14"
          strokeWidth="2.5"
          strokeOpacity="0.06"
          fill="none"
        />

        {/* Soft specular edge highlight along left shoulder */}
        <path
          d="M54 52 C48 124 44 210 53 268"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeOpacity="0.28"
          strokeLinecap="round"
          fill="none"
        />

        {/* Bottom gusset fold curve */}
        <path
          d="M44 268 Q120 282 196 268"
          stroke="#2B1C14"
          strokeOpacity="0.1"
          strokeWidth="1.4"
          fill="none"
        />
        <path
          d="M50 272 Q120 284 190 272"
          stroke="#FFFFFF"
          strokeOpacity="0.25"
          strokeWidth="1"
          fill="none"
        />

        {/* Metallic degassing valve near top center */}
        <g transform="translate(120 66)">
          <circle cx="0" cy="0" r="8.5" fill="#C4B097" stroke="#A69076" strokeWidth="0.8" />
          <circle cx="0" cy="0" r="5.8" fill="#E3D3BF" />
          <circle cx="-1.8" cy="-1.2" r="0.9" fill="#6F5F55" />
          <circle cx="1.8" cy="-1.2" r="0.9" fill="#6F5F55" />
          <circle cx="0" cy="1.9" r="0.9" fill="#6F5F55" />
        </g>
      </g>

      {/* Front printed tinted label card */}
      <g>
        {/* Subtle sticker shadow */}
        <rect
          x="55"
          y="91"
          width="130"
          height="164"
          rx="6"
          fill="#2B1C14"
          opacity="0.08"
        />
        <rect
          x="55"
          y="88"
          width="130"
          height="164"
          rx="6"
          fill={`url(#${uid}-label)`}
        />
        {/* Inset delicate hairline frame */}
        <rect
          x="61"
          y="94"
          width="118"
          height="152"
          rx="4"
          fill="none"
          stroke={ink}
          strokeOpacity="0.22"
          strokeWidth="0.9"
        />

        {/* Brand mark */}
        <text
          x="120"
          y="116"
          textAnchor="middle"
          fill={ink}
          style={{ fontFamily: '"Damion", cursive', fontSize: '15px' }}
        >
          Morrow Cup
        </text>

        {/* Small motif illustration */}
        <g transform="translate(120 144)">
          <MotifArtwork motif={motif} color={ink} />
        </g>

        {/* Product Name */}
        <text
          x="120"
          y={line2 ? '183' : '192'}
          textAnchor="middle"
          fill={ink}
          style={{
            fontFamily: '"Poppins", sans-serif',
            fontSize: '16.5px',
            fontWeight: 600,
            letterSpacing: '-0.01em',
          }}
        >
          {line1}
        </text>
        {line2 && (
          <text
            x="120"
            y="202"
            textAnchor="middle"
            fill={ink}
            style={{
              fontFamily: '"Poppins", sans-serif',
              fontSize: '16.5px',
              fontWeight: 600,
              letterSpacing: '-0.01em',
            }}
          >
            {line2}
          </text>
        )}

        {/* Fine divider */}
        <line
          x1="88"
          y1="213"
          x2="152"
          y2="213"
          stroke={ink}
          strokeOpacity="0.28"
          strokeWidth="0.8"
        />

        {/* Label & origin */}
        <text
          x="120"
          y="227"
          textAnchor="middle"
          fill={inkMuted}
          style={{
            fontFamily: '"Poppins", sans-serif',
            fontSize: '8.5px',
            fontWeight: 500,
            letterSpacing: '0.09em',
          }}
        >
          {label.toUpperCase()}
        </text>
        <text
          x="120"
          y="240"
          textAnchor="middle"
          fill={inkMuted}
          style={{
            fontFamily: '"Poppins", sans-serif',
            fontSize: '8.2px',
            fontWeight: 400,
          }}
        >
          {origin} · {weight}
        </text>
      </g>
    </svg>
  );
}
