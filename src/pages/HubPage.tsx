import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { useNavigate } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from '../components/home/Header.tsx';
import NavigationMenu from '../components/home/NavigationMenu.tsx';
import SmoothScroll from '../components/home/SmoothScroll.tsx';

gsap.registerPlugin(ScrollTrigger);

// ─── Data ─────────────────────────────────────────────────────────────────────
interface HubItem {
  id: number;
  label: string;
  sublabel: string;
  description: string;
  href: string;
  imageUrl: string;
  accent: string;
  span?: 'wide';
  emoji: string;
}

const HUB_ITEMS: HubItem[] = [
  {
    id: 1, label: 'Projects', sublabel: 'Creative Portfolio',
    description: 'Music videos, art installations, collaborations and live performances.',
    href: '/projects',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAK5DlGG0QBYnxtJovf4C9WBy3EJcp2VBh1Xzo9gCOmoCM_vWyDIGBOkVZHC4ynIGhBQbN6eemcnUp52Cm6vpA8qWsw-rZ-lGIuKSL2qmTSZFo4REkfDOmuAte16ctAuGf1Wk2WYsVP83bPgd85GTjbVZZa7AzapJs2MpxFn7cm_0Vj2NT5HeXBq_-4NHH1Fz7EnRiAbRB4Km0My9pZ_VB7vNh_aB6HvL6IKUoTZWkz0YOde463FRcGF-cA3v2jHukJ7-dx2_zzKjU',
    accent: 'rgba(56,189,248,1)', span: 'wide', emoji: '🎬',
  },
  {
    id: 2, label: 'Fan Art', sublabel: 'Discography',
    description: 'Studio albums, EPs and singles from across the years.',
    href: '/fanart',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCp6dsRGeCRftLQsPaOiKvnPL59I6ncn2RFiG0VY6MP9-pwexxrG7M2JwO8fbrW-BOOtYjiB5cYswtBgw-lZ1wswdPpT4aFlMnWWzTJVG0ksTUqDDqIWrXNAyWat3DZxVfG3I1WCZ5kKUJrWe8TvTJ7kj1VKxhLNSpW5BJF9OHVLq0y_Noe05DAHRoMHqdnFUx-Ir2kPVtLcOvPAlAmQ8YZv0Q9_UjF2VbHnwD84wjz8yi8z2BMThLTGWA1eAIo3eewruxLITGZbko',
    accent: 'rgba(167,139,250,1)', emoji: '🎵',
  },
  {
    id: 3, label: 'Social', sublabel: 'Connect & Engage',
    description: 'Live feed, platform links and community stats.',
    href: '/social',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0shf1J12p7b5NyIAsFlkyKSXhATvQTCUZWOexq8Km6AjaCxFKuqom-rxbyNbsrwfXzpUEDx34MJsrQ2sMCTK1AfpI2VsUJ6wZCHgtpZKf_GL8RRuuqXKcNzEz4EFSXMTN-jRxxuJTzISCfjatQoTmbJFLgxcTiBFSu9hDmaayuWXtCx3_AITu93duJlBM8ylSkI6ijYDuFtGkGBdTEWVQHly73woFVIBBPYR74mTF81JdpMLb2O0clLx2FowEkIp8wLzH4MS5w18',
    accent: 'rgba(251,191,36,1)', emoji: '💬',
  },
  {
    id: 4, label: 'Letter', sublabel: 'A Personal Note',
    description: 'Heartfelt words from Orange97 to the community.',
    href: '/letter',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDIDFkFFKMaKJrzJBNSVGekJDWTtsifkXISIo5JJ-xQ9io5tKieNNOPBhA5Aa5uNAJzYJEk0fo8l8PFU2hF-L0V_GQBOBPfiifyHe5Xck5KznHILGZyMIrEEtzTSVZIbONCJxXoSVLyUtqRqzlksVeq7jjoOQEsGnVb346bQr6zEex1lyYFtPtglE8nujGL7UcfyEyYYKajMvc8uPn0c577rmxO20TuvBGsOp7MjdlUGWuu_dOTOmqCbrI-X6mxCGYLM_Q-YvN6rnA',
    accent: 'rgba(52,211,153,1)', emoji: '✉️',
  },
  {
    id: 5, label: 'On Track', sublabel: 'Achievements',
    description: 'Racing career milestones, stats and highlights.',
    href: '/on-track',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOHJHf4Ol_-wS06-yFovJxYZGnP654q_CdXAQ5z1UR_yMe41QgYfXStuNgoGNCcGmOVLhGeielv8kuyx_KpLdaA0tR0FzaGkCPpvY4As25qM8Fmi78CcQdmsRCAoVQmEqHCVBSc2ISusr-B32eJP8PzDEPwIrOSq7s2IvLMTmUMSENDsg3bx3n8p9cxVBdrvLfwLNkN3ZCK1MQb8DkEn4tkY-UkFgshAd2VYzTJUuKLWO8HN9wTpCy5_9tzBQCQ7ispB2KNIpzWxM',
    accent: 'rgba(249,115,22,1)', emoji: '🏎️',
  },
  {
    id: 6, label: 'Music', sublabel: 'Listen Now',
    description: 'Stream the latest tracks and full albums.',
    href: '/#music',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBG6aGCAfgPoPgTY3FqIwin0rCprycTt0tyV38KZ9LO8p4Bgh_aLupGaMc53kn-K-ORm9wqSk7Ivv8ZqfaWaXklBkALwoMl81MTluoqgrH17XTOHZEtU5XN3d9nchRw7NTXYBqYCdKmuuW7i66uo-P4oWaOfpgG5mDoQnl6sjf02YPWsYdXpLLKsh3Qz1ddCo9j0wxOuKGr2aUAHWarZMU9QCjboIKLqTG3IGdxb787QXu4dWfuYUXhXtX5xoytfuHiVpXb3Z0Xdoc',
    accent: 'rgba(236,72,153,1)', emoji: '🎶',
  },
];

// ─── Floating Particles ───────────────────────────────────────────────────────
function Particles() {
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
      'rgba(56,189,248,',
      'rgba(167,139,250,',
      'rgba(251,191,36,',
      'rgba(52,211,153,',
    ];

    interface Dot {
      x: number; y: number;
      r: number; speed: number;
      drift: number;
      opacity: number;
      baseOpacity: number;
      color: string;
      phase: number;
      twinkleSpeed: number;  // tốc độ nhấp nháy
      twinkleAmp: number;    // biên độ nhấp nháy
      burstTimer: number;    // đếm ngược burst
      burstInterval: number; // khoảng cách giữa các burst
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
        twinkleSpeed: rand(0.04, 0.14),  // mỗi hạt nháy ở tần suất riêng
        twinkleAmp: rand(0.08, 0.35),    // biên độ dao động opacity
        burstTimer: rand(0, 180),         // frame đến burst đầu tiên
        burstInterval: rand(120, 400),    // ~2–6s giữa các burst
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

        // Nhấp nháy: sin wave riêng cho từng hạt
        const twinkle = Math.sin(frame * d.twinkleSpeed + d.phase) * d.twinkleAmp;
        d.opacity = Math.max(0.02, Math.min(0.95, d.baseOpacity + twinkle));

        // Burst: bùng sáng đột ngột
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
        // Cross sparkle khi burst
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


// ─── HubCard ─────────────────────────────────────────────────────────────────
function HubCard({ item, index }: { item: HubItem; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const isWide = item.span === 'wide';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
    // Tilt effect
    const tiltX = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    const tiltY = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    gsap.to(cardRef.current, { rotateX: tiltX, rotateY: tiltY, duration: 0.4, ease: 'power2.out' });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (cardRef.current) {
      gsap.to(cardRef.current, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'elastic.out(1,0.5)' });
    }
  };

  const handleClick = () => {
    // Click ripple via GSAP then navigate
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        scale: 0.97, duration: 0.12, ease: 'power2.in',
        onComplete: () => {
          navigate(item.href);
        },
      });
    }
  };

  return (
    <div
      ref={cardRef}
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      className={`hub-card-${index}`}
      style={{
        gridColumn: isWide ? 'span 2' : 'span 1',
        position: 'relative',
        borderRadius: 20,
        overflow: 'hidden',
        cursor: 'pointer',
        height: isWide ? 400 : 310,
        border: `1px solid ${hovered ? item.accent + '55' : 'rgba(56,189,248,0.1)'}`,
        boxShadow: hovered
          ? `0 32px 64px rgba(0,0,0,0.6), 0 0 0 1px ${item.accent}33, inset 0 0 60px ${item.accent}08`
          : '0 15px 40px rgba(0,0,0,0.4)',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      }}
    >
      {/* Background image */}
      <img
        src={item.imageUrl}
        alt={item.label}
        style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover',
          filter: `brightness(${hovered ? 0.75 : 0.38}) saturate(${hovered ? 1.3 : 0.9})`,
          transform: hovered ? 'scale(1.09)' : 'scale(1)',
          transition: 'transform 0.8s cubic-bezier(0.23,1,0.32,1), filter 0.5s ease',
        }}
      />

      {/* Dynamic radial glow following mouse */}
      <div
        ref={glowRef}
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: hovered
            ? `radial-gradient(circle 180px at ${mousePos.x}% ${mousePos.y}%, ${item.accent}28 0%, transparent 70%)`
            : 'none',
          transition: 'background 0.1s ease',
        }}
      />

      {/* Static gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(160deg, rgba(10,22,40,0.15) 0%, rgba(5,15,30,0.88) 100%)',
        pointerEvents: 'none',
      }} />

      {/* Corner accent glow */}
      <div style={{
        position: 'absolute', top: -60, right: -60, width: 200, height: 200,
        borderRadius: '50%', background: item.accent,
        opacity: hovered ? 0.15 : 0.04,
        filter: 'blur(70px)', pointerEvents: 'none',
        transition: 'opacity 0.5s ease',
      }} />

      {/* Content */}
      <div style={{
        position: 'absolute', inset: 0, padding: '28px 32px',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        transform: 'translateZ(20px)',
      }}>
        {/* Top */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <span style={{
            fontSize: 34, lineHeight: 1,
            display: 'block',
            filter: 'drop-shadow(0 2px 10px rgba(0,0,0,0.6))',
            transform: hovered ? 'scale(1.25) rotate(-8deg)' : 'scale(1) rotate(0deg)',
            transition: 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)',
          }}>
            {item.emoji}
          </span>

          {/* Animated border tag */}
          <span style={{
            padding: '4px 12px', borderRadius: 9999,
            border: `1px solid ${item.accent}55`,
            background: `${item.accent}12`,
            color: item.accent, fontSize: 10, fontWeight: 700,
            letterSpacing: '0.1em', textTransform: 'uppercase',
            opacity: hovered ? 1 : 0.6,
            transition: 'opacity 0.3s ease',
          }}>
            {item.sublabel}
          </span>
        </div>

        {/* Bottom */}
        <div>
          <h2 style={{
            color: '#f0f8ff',
            fontSize: isWide ? 42 : 30,
            fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.1,
            marginBottom: 10,
            textShadow: '0 2px 16px rgba(0,0,0,0.6)',
            transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
            transition: 'transform 0.4s cubic-bezier(0.23,1,0.32,1)',
          }}>
            {item.label}
          </h2>

          <p style={{
            color: 'rgba(200,225,245,0.7)', fontSize: 14, lineHeight: 1.55,
            maxWidth: isWide ? 500 : 260,
            opacity: hovered ? 1 : 0.65,
            transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
            transition: 'all 0.4s ease',
          }}>
            {item.description}
          </p>

          {/* CTA bar */}
          <div style={{
            marginTop: 18, display: 'flex', alignItems: 'center', gap: 10,
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(10px)',
            transition: 'all 0.35s cubic-bezier(0.23,1,0.32,1)',
          }}>
            <div style={{
              height: 2, borderRadius: 2, background: item.accent,
              width: hovered ? 36 : 0,
              transition: 'width 0.4s ease 0.1s',
            }} />
            <span style={{
              color: item.accent, fontSize: 11, fontWeight: 700,
              letterSpacing: '0.14em', textTransform: 'uppercase',
            }}>
              Explore →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HubPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  // ── Entrance animations ──────────────────────────────────────────────────
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Eyebrow
      tl.fromTo(eyebrowRef.current,
        { y: 20, opacity: 0, letterSpacing: '0.6em' },
        { y: 0, opacity: 1, letterSpacing: '0.35em', duration: 0.9 }
      );

      // Title with clip-path reveal
      tl.fromTo(titleRef.current,
        { y: 60, opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' },
        { y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power4.out' },
        '-=0.5'
      );

      // Subtitle
      tl.fromTo(subtitleRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        '-=0.5'
      );

      // Divider expand
      tl.fromTo(dividerRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.6, ease: 'power2.out' },
        '-=0.4'
      );

      // Cards stagger with ScrollTrigger
      HUB_ITEMS.forEach((_, i) => {
        gsap.fromTo(`.hub-card-${i}`,
          { y: 80, opacity: 0, scale: 0.92, rotateX: 8 },
          {
            y: 0, opacity: 1, scale: 1, rotateX: 0,
            duration: 0.9,
            delay: 0.6 + i * 0.1,
            ease: 'power3.out',
          }
        );
      });

    }, mainRef);

    return () => ctx.revert();
  }, []);

  // ── Mouse parallax on background glow ───────────────────────────────────
  useEffect(() => {
    const glowEl = document.getElementById('hub-glow');
    const handle = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      gsap.to(glowEl, {
        background: `radial-gradient(ellipse 70% 60% at ${x}% ${y}%, rgba(56,189,248,0.08) 0%, transparent 70%)`,
        duration: 1.2, ease: 'power2.out',
      });
    };
    window.addEventListener('mousemove', handle);
    return () => window.removeEventListener('mousemove', handle);
  }, []);

  return (
    <SmoothScroll>
      <div
        ref={mainRef}
        style={{
          width: '100%', minHeight: '100vh',
          background: 'linear-gradient(135deg, #0c1a2e 0%, #0f2744 40%, #0a1628 100%)',
          fontFamily: '"Mona Sans Variable", Arial, sans-serif',
          position: 'relative', overflow: 'hidden',
          perspective: '1200px',
        }}
      >
        {/* Animated glow (moves with mouse) */}
        <div id="hub-glow" style={{
          position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(56,189,248,0.06) 0%, transparent 70%)',
        }} />

        {/* Grid lines */}
        <div style={{
          position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
          backgroundImage:
            'linear-gradient(rgba(56,189,248,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.035) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

        {/* Floating particles */}
        <Particles />

        <div style={{ position: 'relative', zIndex: 10 }}>
          <Header onMenuClick={() => setIsMenuOpen(true)} />
          {isMenuOpen && <NavigationMenu onClose={() => setIsMenuOpen(false)} />}

          <main style={{ maxWidth: 1440, margin: '0 auto', padding: '56px 48px 96px' }}>

            {/* ── Hero ── */}
            <section ref={heroRef} style={{ textAlign: 'center', marginBottom: 72 }}>
              <p ref={eyebrowRef} style={{
                color: 'rgba(125,211,252,0.7)', textTransform: 'uppercase',
                letterSpacing: '0.35em', fontSize: 11, marginBottom: 16,
              }}>
                Explore
              </p>

              <h1 ref={titleRef} style={{
                color: '#f0f8ff', textTransform: 'uppercase',
                fontSize: 'clamp(40px, 7vw, 80px)',
                letterSpacing: '-0.03em', fontWeight: 700,
                textShadow: '0 0 80px rgba(56,189,248,0.3)',
                lineHeight: 1.05, marginBottom: 20,
              }}>
                The Universe
              </h1>

              <p ref={subtitleRef} style={{
                color: 'rgba(125,211,252,0.65)', fontSize: 18, lineHeight: 1.65,
                maxWidth: 520, margin: '0 auto 36px',
              }}>
                Every corner of Orange97's world — music, art, performance and community — in one place.
              </p>

              <div ref={dividerRef} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
              }}>
                <div style={{ width: 60, height: 1, background: 'rgba(125,211,252,0.3)' }} />
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'rgba(125,211,252,0.6)' }} />
                <div style={{ width: 60, height: 1, background: 'rgba(125,211,252,0.3)' }} />
              </div>
            </section>

            {/* ── Grid ── */}
            <section ref={gridRef} style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 20,
            }}>
              {HUB_ITEMS.map((item, i) => (
                <HubCard key={item.id} item={item} index={i} />
              ))}
            </section>
          </main>

          {/* Footer */}
          <footer style={{
            background: 'rgba(15,39,68,0.5)',
            borderTop: '1px solid rgba(56,189,248,0.08)',
            padding: '40px 48px',
          }}>
            <div style={{
              display: 'flex', flexWrap: 'wrap',
              justifyContent: 'space-between', alignItems: 'center',
              maxWidth: 1440, margin: '0 auto', gap: 20,
            }}>
              <p style={{
                color: 'rgb(26,187,240)', fontWeight: 700, fontSize: 18,
                textTransform: 'uppercase', letterSpacing: '0.05em',
              }}>
                The Professional Muse
              </p>
              <p style={{ color: 'rgba(125,211,252,0.4)', fontSize: 13 }}>
                © 2024 The Professional Muse. All rights reserved.
              </p>
            </div>
          </footer>
        </div>
      </div>
    </SmoothScroll>
  );
}
