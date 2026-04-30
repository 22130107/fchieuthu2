import { useRef, useState, useCallback } from 'react';
import gsap from 'gsap';

interface FlipCardProps {
  front: React.ReactNode;
  back: React.ReactNode;
  width?: number;
  height?: number;
  className?: string;
}

// Viền vàng gold SVG pattern
const GOLD_BORDER = `
  <svg xmlns='http://www.w3.org/2000/svg' width='100%' height='100%'>
    <defs>
      <linearGradient id='g1' x1='0%' y1='0%' x2='100%' y2='100%'>
        <stop offset='0%' stop-color='%23d4af37'/>
        <stop offset='30%' stop-color='%23f5e27a'/>
        <stop offset='60%' stop-color='%23c9a227'/>
        <stop offset='100%' stop-color='%23e8cc6a'/>
      </linearGradient>
    </defs>
    <rect x='8' y='8' width='calc(100%-16px)' height='calc(100%-16px)'
      fill='none' stroke='url(%23g1)' stroke-width='1.5' rx='2'/>
    <rect x='14' y='14' width='calc(100%-28px)' height='calc(100%-28px)'
      fill='none' stroke='url(%23g1)' stroke-width='0.5' rx='1' opacity='0.6'/>
  </svg>
`;

export function FlipCard({
  front,
  back,
  width = 520,
  height = 700,
  className = '',
}: FlipCardProps) {
  const [revealed, setRevealed] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const frontRef = useRef<HTMLDivElement>(null);

  const handleClick = useCallback(() => {
    if (isAnimating) return;
    const el = frontRef.current;
    if (!el) return;
    setIsAnimating(true);

    if (!revealed) {
      gsap.to(el, {
        x: width * 1.12,
        y: 24,
        rotation: 10,
        duration: 0.6,
        ease: 'power3.inOut',
        onComplete: () => { setRevealed(true); setIsAnimating(false); },
      });
    } else {
      gsap.to(el, {
        x: 0, y: 0, rotation: 3,
        duration: 0.55,
        ease: 'power3.inOut',
        onComplete: () => { setRevealed(false); setIsAnimating(false); },
      });
    }
  }, [isAnimating, revealed, width]);

  const cardBase: React.CSSProperties = {
    position: 'absolute',
    width,
    height,
    top: 0,
    left: 0,
    borderRadius: 2,
    overflow: 'hidden',
  };

  const paperTexture = `
    repeating-linear-gradient(
      0deg,
      transparent,
      transparent 28px,
      rgba(180,160,100,0.04) 28px,
      rgba(180,160,100,0.04) 29px
    ),
    repeating-linear-gradient(
      90deg,
      transparent,
      transparent 28px,
      rgba(180,160,100,0.03) 28px,
      rgba(180,160,100,0.03) 29px
    )
  `;

  return (
    <div
      className={`relative select-none ${className}`}
      style={{ width, height }}
    >
      {/* ── Tờ dưới ── */}
      <div
        onClick={revealed ? handleClick : undefined}
        style={{
          ...cardBase,
          transform: 'rotate(-4.5deg) translate(-32px, -20px)',
          zIndex: 1,
          cursor: revealed ? (isAnimating ? 'wait' : 'pointer') : 'default',
        }}
      >
        {/* Paper — solid white background */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: 2,
          background: `${paperTexture}, linear-gradient(150deg, #f8f6f2 0%, #ede8dc 50%, #f0ece3 100%)`,
          boxShadow: '0 4px 20px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.5)',
          zIndex: 0,
        }} />
        {/* Gold border overlay */}
        <GoldBorder width={width} height={height} />
        {/* Content */}
        <div style={{ position: 'relative', zIndex: 2, width: '100%', height: '100%', overflow: 'hidden' }}>
          {back}
        </div>
      </div>

      {/* ── Tờ trên ── */}
      <div
        ref={frontRef}
        onClick={!revealed ? handleClick : undefined}
        style={{
          ...cardBase,
          transform: 'rotate(3deg)',
          zIndex: 2,
          cursor: revealed ? 'default' : (isAnimating ? 'wait' : 'pointer'),
          willChange: 'transform',
        }}
      >
        {/* Paper — solid white background */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: 2,
          background: `${paperTexture}, linear-gradient(160deg, #ffffff 0%, #fafafa 40%, #f7f7f5 100%)`,
          boxShadow: '0 20px 60px rgba(0,0,0,0.35), 0 6px 20px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.8)',
          zIndex: 0,
        }} />
        {/* Gold border overlay */}
        <GoldBorder width={width} height={height} />
        {/* Content */}
        <div style={{ position: 'relative', zIndex: 2, width: '100%', height: '100%', overflow: 'hidden' }}>
          {front}
        </div>
      </div>
    </div>
  );
}

// ── Viền vàng gold dùng SVG ──────────────────────────────────────────────
function GoldBorder({ width, height }: { width: number; height: number }) {
  const pad = 10;
  const pad2 = 18;
  const r = 2;

  // Corner ornament paths
  const cornerSize = 18;

  return (
    <svg
      width={width}
      height={height}
      style={{ position: 'absolute', inset: 0, zIndex: 3, pointerEvents: 'none' }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#c9a227" />
          <stop offset="25%"  stopColor="#f0d060" />
          <stop offset="50%"  stopColor="#d4af37" />
          <stop offset="75%"  stopColor="#f5e27a" />
          <stop offset="100%" stopColor="#b8860b" />
        </linearGradient>
        <linearGradient id="gold2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="#f5e27a" />
          <stop offset="50%"  stopColor="#d4af37" />
          <stop offset="100%" stopColor="#c9a227" />
        </linearGradient>
      </defs>

      {/* Viền ngoài */}
      <rect x={pad} y={pad} width={width - pad * 2} height={height - pad * 2}
        fill="none" stroke="url(#gold)" strokeWidth="1.2" rx={r} />

      {/* Viền trong */}
      <rect x={pad2} y={pad2} width={width - pad2 * 2} height={height - pad2 * 2}
        fill="none" stroke="url(#gold2)" strokeWidth="0.6" rx={r} opacity={0.7} />

      {/* Corner ornaments — 4 góc */}
      {[
        [pad, pad, 1, 1],
        [width - pad, pad, -1, 1],
        [pad, height - pad, 1, -1],
        [width - pad, height - pad, -1, -1],
      ].map(([cx, cy, sx, sy], i) => (
        <g key={i} transform={`translate(${cx},${cy}) scale(${sx},${sy})`}>
          <line x1="0" y1="0" x2={cornerSize} y2="0" stroke="url(#gold)" strokeWidth="1.2" />
          <line x1="0" y1="0" x2="0" y2={cornerSize} stroke="url(#gold)" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="2" fill="#d4af37" opacity={0.9} />
        </g>
      ))}

      {/* Ornament giữa trên & dưới */}
      {[pad, height - pad].map((y, i) => (
        <g key={i} transform={`translate(${width / 2}, ${y})`}>
          <line x1="-12" y1="0" x2="-4" y2="0" stroke="url(#gold)" strokeWidth="0.8" opacity={0.8} />
          <circle cx="0" cy="0" r="1.5" fill="#d4af37" opacity={0.9} />
          <line x1="4" y1="0" x2="12" y2="0" stroke="url(#gold)" strokeWidth="0.8" opacity={0.8} />
        </g>
      ))}
    </svg>
  );
}
