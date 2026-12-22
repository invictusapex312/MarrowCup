import { useEffect, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

export function useIsDesktopPointer(): boolean {
  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return (
      window.matchMedia('(pointer: fine)').matches &&
      window.matchMedia('(min-width: 1024px)').matches
    );
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mqPointer = window.matchMedia('(pointer: fine)');
    const mqWidth = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mqPointer.matches && mqWidth.matches);
    mqPointer.addEventListener('change', update);
    mqWidth.addEventListener('change', update);
    return () => {
      mqPointer.removeEventListener('change', update);
      mqWidth.removeEventListener('change', update);
    };
  }, []);

  return isDesktop;
}
