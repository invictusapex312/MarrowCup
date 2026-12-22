interface CoffeeBeansProps {
  className?: string;
  count?: 'sparse' | 'cluster';
}

function SingleBean({
  x,
  y,
  rotate = 0,
  scale = 1,
  tone = '#4A2E1B',
}: {
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
  tone?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <ellipse cx="1.5" cy="3" rx="10" ry="7" fill="#2B1C14" opacity="0.16" />
      <ellipse cx="0" cy="0" rx="10" ry="7" fill={tone} />
      <ellipse cx="-2.2" cy="-2.2" rx="4.5" ry="2.2" fill="#FFFFFF" opacity="0.12" />
      <path
        d="M-7.5 1.4 Q0 -2.4 7.5 -1.4"
        stroke="#221208"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M-6.2 0.2 Q0 -1.6 6 -0.8"
        stroke="#9D724E"
        strokeWidth="0.65"
        strokeOpacity="0.4"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

export function CoffeeBeans({ className = '', count = 'sparse' }: CoffeeBeansProps) {
  if (count === 'cluster') {
    return (
      <svg
        viewBox="0 0 180 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        <SingleBean x={122} y={24} rotate={-32} scale={1.08} tone="#4E311E" />
        <SingleBean x={150} y={40} rotate={24} scale={0.95} tone="#3F2415" />
        <SingleBean x={98} y={52} rotate={46} scale={1.12} tone="#5A3A24" />
        <SingleBean x={132} y={64} rotate={-14} scale={1.16} tone="#462A19" />
        <SingleBean x={160} y={76} rotate={52} scale={1.02} tone="#583721" />
        <SingleBean x={78} y={84} rotate={-28} scale={0.92} tone="#422616" />
        <SingleBean x={112} y={96} rotate={18} scale={1.2} tone="#3B2113" />
        <SingleBean x={144} y={102} rotate={-40} scale={1.05} tone="#563520" />
        <SingleBean x={88} y={118} rotate={12} scale={1.08} tone="#4B2E1B" />
        <SingleBean x={124} y={124} rotate={34} scale={0.98} tone="#3A2012" />
        <SingleBean x={58} y={108} rotate={-55} scale={0.82} tone="#5D3D26" />
        <SingleBean x={166} y={116} rotate={-16} scale={0.9} tone="#4A2D1A" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <SingleBean x={24} y={24} rotate={-34} scale={0.95} tone="#4C2E1B" />
      <SingleBean x={88} y={28} rotate={28} scale={0.82} tone="#3E2414" />
      <SingleBean x={46} y={60} rotate={14} scale={0.88} tone="#5A3A24" />
      <SingleBean x={96} y={66} rotate={-20} scale={0.78} tone="#462A19" />
    </svg>
  );
}
