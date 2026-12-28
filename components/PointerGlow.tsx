'use client';

import { useEffect, useRef } from 'react';

// A soft light that follows the cursor. It only moves a fixed-size layer with a transform,
// so it stays cheap. Skipped on touch screens and when "reduce motion" is on.
export function PointerGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const half = 340;
    let x = -1000;
    let y = -1000;
    let frame = 0;

    const paint = () => {
      frame = 0;
      el.style.transform = `translate3d(${x - half}px, ${y - half}px, 0)`;
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.style.opacity = '1';
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="pointer-glow" />;
}
