import React from 'react';

interface BrandLogoProps {
  tone?: 'dark' | 'light';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandLogo({
  tone = 'dark',
  showTagline = true,
  size = 'md',
  className = '',
}: BrandLogoProps) {
  const color = tone === 'light' ? '#FBF5EE' : '#2B1C14';
  const subColor = tone === 'light' ? 'rgba(251, 245, 238, 0.72)' : '#6F5F55';
  const sizeClass =
    size === 'lg'
      ? 'text-[2.1rem] leading-[1.0]'
      : size === 'sm'
      ? 'text-[1.45rem] leading-[1.0]'
      : 'text-[1.75rem] leading-[1.0]';

  return (
    <span className={`inline-flex flex-col items-start select-none ${className}`}>
      <span
        className={`font-script tracking-tight ${sizeClass}`}
        style={{ color }}
      >
        Morrow Cup
      </span>
      {showTagline && (
        <span
          className="text-[12px] tracking-[0.14em] lowercase -mt-0.5 pl-1"
          style={{ color: subColor }}
        >
          coffee shop
        </span>
      )}
    </span>
  );
}
