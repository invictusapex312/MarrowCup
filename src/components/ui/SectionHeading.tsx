import { Reveal } from '../motion/Reveal';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  id?: string;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  align = 'center',
  id,
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-2xl ${alignClass} ${className}`}>
      <Reveal y={18}>
        <h2
          id={id}
          className="font-medium tracking-[-0.02em] text-espresso text-balance"
          style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)', lineHeight: 1.18 }}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.08} y={14}>
          <p
            className="mt-4 text-muted text-pretty"
            style={{ fontSize: 'clamp(0.95rem, 1.05vw, 1.05rem)', lineHeight: 1.7 }}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
