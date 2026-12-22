import type { ReactNode } from 'react';
import { useIsDesktopPointer, usePrefersReducedMotion } from '../../hooks/useReducedMotion';

interface ParallaxProps {
  children: ReactNode;
  /** Offset in normalized pointer coords (-1..1) */
  pointerX: number;
  pointerY: number;
  /** Max pixel shift (capped at 12px per brief) */
  depth?: number;
  className?: string;
}

export function Parallax({
  children,
  pointerX,
  pointerY,
  depth = 8,
  className = '',
}: ParallaxProps) {
  const reduced = usePrefersReducedMotion();
  const isDesktop = useIsDesktopPointer();
  const capped = Math.min(12, Math.max(-12, depth));
  const active = isDesktop && !reduced;

  const tx = active ? pointerX * capped : 0;
  const ty = active ? pointerY * capped : 0;

  return (
    <div
      className={className}
      style={{
        transform: active ? `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)` : undefined,
        transition: active ? 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)' : undefined,
        willChange: active ? 'transform' : undefined,
      }}
    >
      {children}
    </div>
  );
}
