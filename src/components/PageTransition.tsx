import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

interface PageTransitionProps {
  children: React.ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = overlayRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 1, pointerEvents: 'all' },
        {
          opacity: 0,
          pointerEvents: 'none',
          duration: 0.6,
          ease: 'power2.out',
          onComplete: () => {
            el.style.display = 'none';
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Overlay fade-out — không clip content, không gây giựt */}
      <div
        ref={overlayRef}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgb(17, 17, 18)',
          zIndex: 9999,
          pointerEvents: 'all',
        }}
      />
      {children}
    </>
  );
}
