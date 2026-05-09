import { useEffect, useRef } from 'react';

export default function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    const COLORS = [
      'rgba(56,189,248,',  // Chỉ màu xanh
    ];

    interface Dot {
      x: number; y: number;
      r: number; speed: number;
      drift: number;
      opacity: number;
      baseOpacity: number;
      color: string;
      phase: number;
      twinkleSpeed: number;
      twinkleAmp: number;
      burstTimer: number;
      burstInterval: number;
      isBursting: boolean;
    }

    const rand = (min: number, max: number) => Math.random() * (max - min) + min;

    const makeDot = (startAtBottom = false): Dot => {
      const base = rand(0.15, 0.65);
      return {
        x: rand(0, W),
        y: startAtBottom ? rand(H * 0.6, H + 20) : rand(-20, H),
        r: rand(1, 4),
        speed: rand(0.3, 1.1),
        drift: rand(-0.3, 0.3),
        opacity: base,
        baseOpacity: base,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        phase: rand(0, Math.PI * 2),
        twinkleSpeed: rand(0.04, 0.14),
        twinkleAmp: rand(0.08, 0.35),
        burstTimer: rand(0, 180),
        burstInterval: rand(120, 400),
        isBursting: false,
      };
    };

    const dots: Dot[] = Array.from({ length: 28 }, () => makeDot(false));

    let frame = 0;
    const animate = () => {
      ctx.clearRect(0, 0, W, H);
      frame++;

      dots.forEach((d) => {
        // Di chuyển
        d.y -= d.speed;
        d.x += d.drift + Math.sin(frame * 0.015 + d.phase) * 0.25;

        // Nhấp nháy
        const twinkle = Math.sin(frame * d.twinkleSpeed + d.phase) * d.twinkleAmp;
        d.opacity = Math.max(0.02, Math.min(0.95, d.baseOpacity + twinkle));

        // Burst
        d.burstTimer--;
        if (d.burstTimer <= 0) {
          d.isBursting = true;
          d.burstTimer = d.burstInterval;
        }
        if (d.isBursting) {
          d.opacity = Math.min(1, d.opacity + 0.08);
          if (d.opacity >= 0.95) d.isBursting = false;
        }

        if (d.y < -10) Object.assign(d, makeDot(true));

        const burstScale = d.isBursting ? 1.8 : 1;
        const glowR = d.r * 4 * burstScale;
        const coreR = d.r * burstScale;

        ctx.save();
        // Glow halo
        ctx.globalAlpha = d.opacity * 0.45;
        const g = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, glowR);
        g.addColorStop(0, d.color + '1)');
        g.addColorStop(0.4, d.color + '0.4)');
        g.addColorStop(1, d.color + '0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(d.x, d.y, glowR, 0, Math.PI * 2);
        ctx.fill();
        // Cross sparkle
        if (d.isBursting) {
          ctx.globalAlpha = d.opacity * 0.6;
          ctx.strokeStyle = d.color + '0.9)';
          ctx.lineWidth = 0.8;
          const arm = glowR * 0.7;
          ctx.beginPath();
          ctx.moveTo(d.x - arm, d.y); ctx.lineTo(d.x + arm, d.y);
          ctx.moveTo(d.x, d.y - arm); ctx.lineTo(d.x, d.y + arm);
          ctx.stroke();
        }
        // Core dot
        ctx.globalAlpha = d.opacity;
        ctx.fillStyle = d.color + '1)';
        ctx.beginPath();
        ctx.arc(d.x, d.y, coreR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animId = requestAnimationFrame(animate);
    };

    animate();

    const onResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', inset: 0,
        zIndex: 1, pointerEvents: 'none',
        width: '100%', height: '100%',
      }}
    />
  );
}
