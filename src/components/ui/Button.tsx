import { ArrowRight } from 'lucide-react';
import { forwardRef, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useIsDesktopPointer, usePrefersReducedMotion } from '../../hooks/useReducedMotion';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'soft';
  size?: 'default' | 'sm';
  withArrow?: boolean;
  magnetic?: boolean;
  children: ReactNode;
}

const BASE_CLASSES =
  'group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[background-color,color,border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none whitespace-nowrap shrink-0 disabled:opacity-55 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-caramel focus-visible:outline-offset-2';

const VARIANT_CLASSES = {
  primary: 'bg-caramel text-white hover:bg-caramel-hover',
  secondary: 'bg-white text-espresso border border-latte hover:border-caramel hover:text-caramel',
  soft: 'bg-white text-espresso hover:bg-cream border border-espresso/8',
  ghost: 'bg-transparent text-caramel hover:text-caramel-hover px-2',
} as const;

const SIZE_CLASSES = {
  default: 'h-12 px-7 text-[0.95rem]',
  sm: 'h-11 px-5 text-[0.875rem]',
} as const;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'default',
    withArrow = false,
    magnetic = true,
    className = '',
    children,
    onMouseMove,
    onMouseLeave,
    style,
    ...rest
  },
  forwardedRef
) {
  const prefersReduced = usePrefersReducedMotion();
  const isDesktop = useIsDesktopPointer();
  const localRef = useRef<HTMLButtonElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const canMagnet = magnetic && isDesktop && !prefersReduced && variant === 'primary';

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (canMagnet) {
      const rect = e.currentTarget.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      setOffset({ x: Math.max(-5, Math.min(5, dx)), y: Math.max(-4, Math.min(4, dy)) });
    }
    onMouseMove?.(e);
  };

  const handleLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (canMagnet) setOffset({ x: 0, y: 0 });
    onMouseLeave?.(e);
  };

  return (
    <button
      ref={(node) => {
        localRef.current = node;
        if (typeof forwardedRef === 'function') forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      }}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        ...style,
        transform: canMagnet
          ? `translate3d(${offset.x}px, ${offset.y}px, 0)`
          : style?.transform,
      }}
      {...rest}
    >
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      )}
    </button>
  );
});

interface LinkButtonProps {
  to: string;
  variant?: 'primary' | 'secondary' | 'soft' | 'ghost';
  size?: 'default' | 'sm';
  withArrow?: boolean;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}

export function LinkButton({
  to,
  variant = 'primary',
  size = 'default',
  withArrow = false,
  className = '',
  children,
  onClick,
}: LinkButtonProps) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
    >
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
