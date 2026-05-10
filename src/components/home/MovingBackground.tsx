import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

// Các hình tròn background với màu xanh phát sáng - đậm và nhạt
const BACKGROUND_CIRCLES = [
  {
    left: '8%',
    top: '5%',
    size: 150,
    color: 'rgba(26, 187, 240, 0.55)',   // xanh đậm
    speed: 0.8,
    type: 'filled' as const,
  },
  {
    left: '15%',
    top: '45%',
    size: 200,
    color: 'rgba(56, 189, 248, 0.25)',   // xanh nhạt
    speed: 1.2,
    type: 'filled' as const,
  },
  {
    left: '25%',
    top: '15%',
    size: 100,
    color: 'rgba(14, 165, 233, 0.5)',    // xanh đậm vừa
    speed: 0.6,
    type: 'outline' as const,
  },
  {
    left: '45%',
    top: '8%',
    size: 180,
    color: 'rgba(125, 211, 252, 0.2)',   // xanh rất nhạt
    speed: 1.0,
    type: 'filled' as const,
  },
  {
    left: '65%',
    top: '25%',
    size: 120,
    color: 'rgba(26, 187, 240, 0.45)',   // xanh đậm
    speed: 0.9,
    type: 'outline' as const,
  },
  {
    left: '75%',
    top: '12%',
    size: 160,
    color: 'rgba(56, 189, 248, 0.35)',   // xanh vừa
    speed: 1.1,
    type: 'filled' as const,
  },
  {
    left: '85%',
    top: '35%',
    size: 90,
    color: 'rgba(14, 165, 233, 0.6)',    // xanh đậm nhất
    speed: 0.7,
    type: 'outline' as const,
  },
  {
    left: '12%',
    top: '70%',
    size: 190,
    color: 'rgba(125, 211, 252, 0.18)',  // xanh rất nhạt
    speed: 1.3,
    type: 'filled' as const,
  },
  {
    left: '40%',
    top: '75%',
    size: 110,
    color: 'rgba(26, 187, 240, 0.4)',    // xanh đậm vừa
    speed: 0.85,
    type: 'outline' as const,
  },
  {
    left: '70%',
    top: '65%',
    size: 170,
    color: 'rgba(56, 189, 248, 0.28)',   // xanh nhạt
    speed: 1.05,
    type: 'filled' as const,
  },
  {
    left: '50%',
    top: '50%',
    size: 140,
    color: 'rgba(14, 165, 233, 0.35)',   // xanh vừa
    speed: 1.15,
    type: 'filled' as const,
  },
];

export default function MovingBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return undefined;

    const root = containerRef.current;
    const circleElements = Array.from(root.querySelectorAll<HTMLElement>('[data-bg-circle]'));
    const ambientTweens: gsap.core.Tween[] = [];
    let detachListeners = () => {};

    const ctx = gsap.context(() => {
      // Animation tự động cho các hình tròn
      circleElements.forEach((circle, index) => {
        ambientTweens.push(
          gsap.to(circle, {
            x: `random(-20, 20)`,
            y: `random(-20, 20)`,
            duration: 6 + index * 0.3,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }),
        );
      });

      // Xử lý di chuyển theo chuột
      const circleHandlers = circleElements.map((circle) => {
        const speed = Number(circle.dataset.speed || 1);
        return {
          circle,
          speed,
          xTo: gsap.quickTo(circle, 'x', { duration: 0.4, ease: 'power2.out' }),
          yTo: gsap.quickTo(circle, 'y', { duration: 0.4, ease: 'power2.out' }),
        };
      });

      const onPointerMove = (event: PointerEvent) => {
        const width = window.innerWidth || 1;
        const height = window.innerHeight || 1;
        const normX = event.clientX / width - 0.5;
        const normY = event.clientY / height - 0.5;

        circleHandlers.forEach(({ circle, speed, xTo, yTo }) => {
          const rect = circle.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const dx = event.clientX - centerX;
          const dy = event.clientY - centerY;
          const distance = Math.hypot(dx, dy);
          
          // Tính toán ảnh hưởng dựa trên khoảng cách - tăng phạm vi ảnh hưởng
          const influence = Math.max(0, 1 - distance / 800);

          // Di chuyển theo chuột với parallax - tăng độ mạnh
          const followX = dx * 0.25 * speed * influence;
          const followY = dy * 0.25 * speed * influence;
          const parallaxX = normX * 50 * speed;
          const parallaxY = normY * 35 * speed;

          xTo(parallaxX + followX);
          yTo(parallaxY + followY);
        });
      };

      const resetBackground = () => {
        circleHandlers.forEach(({ xTo, yTo }) => {
          xTo(0);
          yTo(0);
        });
      };

      const onPointerLeave = () => {
        resetBackground();
      };

      // Thêm log để debug
      console.log('MovingBackground: Event listeners attached', circleElements.length, 'circles');

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerleave', onPointerLeave);
      window.addEventListener('pointercancel', onPointerLeave);
      window.addEventListener('blur', onPointerLeave);

      detachListeners = () => {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerleave', onPointerLeave);
        window.removeEventListener('pointercancel', onPointerLeave);
        window.removeEventListener('blur', onPointerLeave);
      };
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
      className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-[rgb(250,248,245)]"
    >
      <div className="absolute inset-0">
        {BACKGROUND_CIRCLES.map((circle, index) => (
          <div
            key={`circle-${index}`}
            data-bg-circle
            data-speed={circle.speed}
            className="absolute will-change-transform"
            style={{
              left: circle.left,
              top: circle.top,
              width: `${circle.size}px`,
              height: `${circle.size}px`,
              borderRadius: '50%',
              background: circle.type === 'filled' ? circle.color : 'transparent',
              border: circle.type === 'outline' ? `3px solid ${circle.color.replace(/[\d.]+\)$/, '0.6)')}` : 'none',
              boxShadow: circle.type === 'filled' 
                ? `0 8px 32px ${circle.color}` 
                : `0 4px 16px ${circle.color}`,
              transition: 'transform 0.1s ease-out',
            }}
          />
        ))}
      </div>

      {/* Gradient overlay nhẹ */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[rgba(250,248,245,0.3)]" />
      
      {/* Noise texture nhẹ */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")',
          filter: 'contrast(150%) brightness(1000%)',
        }}
      />
    </div>
  );
}
