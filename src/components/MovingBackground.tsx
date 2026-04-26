import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

const BACKGROUND_BLOBS = [
  {
    left: '7%',
    top: '16%',
    width: 320,
    height: 250,
    speed: 0.75,
    blur: 5,
    gradient:
      'radial-gradient(circle at 30% 30%, rgba(202,255,0,0.9) 0%, rgba(176,220,49,0.78) 52%, rgba(176,220,49,0.16) 100%)',
  },
  {
    left: '23%',
    top: '51%',
    width: 430,
    height: 340,
    speed: 1.08,
    blur: 7,
    gradient:
      'radial-gradient(circle at 34% 28%, rgba(170,59,255,0.8) 0%, rgba(152,88,235,0.64) 52%, rgba(152,88,235,0.14) 100%)',
  },
  {
    left: '52%',
    top: '10%',
    width: 370,
    height: 290,
    speed: 0.9,
    blur: 6,
    gradient:
      'radial-gradient(circle at 36% 30%, rgba(201,168,138,0.8) 0%, rgba(186,152,123,0.62) 50%, rgba(186,152,123,0.14) 100%)',
  },
  {
    left: '65%',
    top: '49%',
    width: 470,
    height: 360,
    speed: 1.32,
    blur: 8,
    gradient:
      'radial-gradient(circle at 30% 31%, rgba(202,255,0,0.74) 0%, rgba(152,206,49,0.6) 48%, rgba(152,206,49,0.12) 100%)',
  },
  {
    left: '82%',
    top: '26%',
    width: 250,
    height: 210,
    speed: 1.5,
    blur: 4,
    gradient:
      'radial-gradient(circle at 36% 31%, rgba(170,59,255,0.66) 0%, rgba(140,90,212,0.52) 52%, rgba(140,90,212,0.1) 100%)',
  },
];

const FLUID_CURSOR_NODES = [
  { size: 28, alpha: 0.95, dx: 0, dy: 0, lag: 0.08 },
  { size: 26, alpha: 0.74, dx: -8, dy: 4, lag: 0.13 },
  { size: 22, alpha: 0.65, dx: -16, dy: 8, lag: 0.18 },
  { size: 18, alpha: 0.54, dx: -22, dy: 11, lag: 0.24 },
  { size: 14, alpha: 0.42, dx: -26, dy: 12, lag: 0.31 },
];

export default function MovingBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return undefined;

    const root = containerRef.current;
    const blobElements = Array.from(root.querySelectorAll<HTMLElement>('[data-bg-blob]'));
    const fluidElements = Array.from(root.querySelectorAll<HTMLElement>('[data-fluid-node]'));
    const ambientTweens: gsap.core.Tween[] = [];
    let detachListeners = () => {};

    const ctx = gsap.context(() => {
      blobElements.forEach((blob, index) => {
        ambientTweens.push(
          gsap.to(blob, {
            x: `random(-${22 + index * 4}, ${22 + index * 4})`,
            y: `random(-${17 + index * 3}, ${17 + index * 3})`,
            rotation: `random(-${4 + index}, ${4 + index})`,
            scale: `random(0.97, 1.06)`,
            duration: 10 + index * 1.7,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }),
        );
      });

      const blobHandlers = blobElements.map((blob) => {
        const speed = Number(blob.dataset.speed || 1);
        return {
          blob,
          speed,
          xTo: gsap.quickTo(blob, 'x', { duration: 0.5, ease: 'power3.out' }),
          yTo: gsap.quickTo(blob, 'y', { duration: 0.5, ease: 'power3.out' }),
        };
      });

      const canUseFluid = fluidElements.length > 0 && window.matchMedia('(any-pointer: fine)').matches;
      let fluidVisible = false;

      const fluidHandlers = fluidElements.map((node, index) => ({
        xTo: gsap.quickTo(node, 'x', {
          duration: FLUID_CURSOR_NODES[index]?.lag ?? 0.2,
          ease: 'power3.out',
        }),
        yTo: gsap.quickTo(node, 'y', {
          duration: FLUID_CURSOR_NODES[index]?.lag ?? 0.2,
          ease: 'power3.out',
        }),
      }));

      gsap.set(fluidElements, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.65 });

      const showFluid = () => {
        if (!canUseFluid || fluidVisible) return;
        fluidVisible = true;
        gsap.to(fluidElements, {
          opacity: 1,
          scale: 1,
          duration: 0.22,
          ease: 'power2.out',
          overwrite: true,
        });
      };

      const hideFluid = () => {
        if (!canUseFluid) return;
        fluidVisible = false;
        gsap.to(fluidElements, {
          opacity: 0,
          scale: 0.7,
          duration: 0.24,
          ease: 'power2.out',
          overwrite: true,
        });
      };

      const onPointerMove = (event: PointerEvent) => {
        const width = window.innerWidth || 1;
        const height = window.innerHeight || 1;
        const normX = event.clientX / width - 0.5;
        const normY = event.clientY / height - 0.5;

        blobHandlers.forEach(({ blob, speed, xTo, yTo }) => {
          const rect = blob.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const dx = event.clientX - centerX;
          const dy = event.clientY - centerY;
          const distance = Math.hypot(dx, dy);
          const influence = Math.max(0, 1 - distance / 500);

          const followX = dx * 0.18 * speed * influence;
          const followY = dy * 0.18 * speed * influence;
          const parallaxX = normX * 20 * speed;
          const parallaxY = normY * 14 * speed;

          xTo(parallaxX + followX);
          yTo(parallaxY + followY);
        });

        if (!canUseFluid) return;
        showFluid();

        fluidHandlers.forEach((handler, index) => {
          const node = FLUID_CURSOR_NODES[index] ?? FLUID_CURSOR_NODES[0];
          handler.xTo(event.clientX + node.dx);
          handler.yTo(event.clientY + node.dy);
        });
      };

      const resetBackground = () => {
        blobHandlers.forEach(({ xTo, yTo }) => {
          xTo(0);
          yTo(0);
        });
      };

      const onPointerLeave = () => {
        resetBackground();
        hideFluid();
      };

      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerleave', onPointerLeave);
      window.addEventListener('pointercancel', onPointerLeave);
      window.addEventListener('blur', onPointerLeave);

      detachListeners = () => {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerleave', onPointerLeave);
        window.removeEventListener('pointercancel', onPointerLeave);
        window.removeEventListener('blur', onPointerLeave);
      };

      ambientTweens.push(
        gsap.fromTo(
          '.bg-blob-highlight',
          { opacity: 0.34 },
          {
            opacity: 0.58,
            duration: 3.2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          },
        ),
      );
    }, root);

    return () => {
      detachListeners();
      ambientTweens.forEach((tween) => tween.kill());
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-[rgb(244,_244,_237)]"
    >
      <div className="absolute inset-0">
        {BACKGROUND_BLOBS.map((blob, index) => (
          <div
            key={`${blob.left}-${blob.top}-${index}`}
            data-bg-blob
            data-speed={blob.speed}
            className="absolute will-change-transform"
            style={{
              left: blob.left,
              top: blob.top,
              width: `${blob.width}px`,
              height: `${blob.height}px`,
              borderRadius: '42% 58% 61% 39% / 44% 36% 64% 56%',
              background: blob.gradient,
              border: '1px solid rgba(34, 47, 38, 0.18)',
              boxShadow: '0 14px 48px rgba(60, 70, 53, 0.18)',
              filter: `blur(${blob.blur}px) saturate(122%)`,
              opacity: 0.96,
            }}
          >
            <div
              className="bg-blob-highlight absolute inset-0"
              style={{
                borderRadius: 'inherit',
                background:
                  'radial-gradient(circle at 30% 24%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.14) 40%, rgba(255,255,255,0) 72%)',
                mixBlendMode: 'screen',
              }}
            />
          </div>
        ))}
      </div>

      <div className="absolute inset-0 z-10">
        <svg className="absolute h-0 w-0">
          <defs>
            <filter id="fluid-cursor-goo">
              <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
                result="goo"
              />
              <feBlend in="SourceGraphic" in2="goo" />
            </filter>
          </defs>
        </svg>
        <div className="absolute inset-0" style={{ filter: 'url(#fluid-cursor-goo)' }}>
          {FLUID_CURSOR_NODES.map((node, index) => (
            <span
              key={`fluid-node-${index}`}
              data-fluid-node
              className="absolute rounded-full will-change-transform"
              style={{
                width: `${node.size}px`,
                height: `${node.size}px`,
                background:
                  'radial-gradient(circle at 30% 30%, rgba(220,255,55,1) 0%, rgba(188,236,35,0.95) 62%, rgba(170,210,20,0.86) 100%)',
                opacity: node.alpha,
              }}
            />
          ))}
        </div>
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(255,255,255,0.34),transparent_44%),radial-gradient(circle_at_76%_72%,rgba(255,255,255,0.26),transparent_52%)] opacity-72" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[rgba(244,244,237,0.55)]" />
      <div
        className="absolute inset-0 opacity-[0.038]"
        style={{
          backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")',
          filter: 'contrast(165%) brightness(1050%)',
        }}
      />
    </div>
  );
}
