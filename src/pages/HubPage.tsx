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
    imageUrl: '/7.jpg',
    accent: 'rgba(56,189,248,1)', span: 'wide', emoji: '🎬',
  },
  {
    id: 2, label: 'Spotify', sublabel: 'Music Streaming',
    description: 'Stream studio albums, EPs and singles from across the years.',
    href: '/spotifly',
    imageUrl: '/17.jpg',
    accent: 'rgba(167,139,250,1)', emoji: '🎵',
  },
  {
    id: 3, label: 'Social', sublabel: 'Connect & Engage',
    description: 'Live feed, platform links and community stats.',
    href: '/social',
    imageUrl: '/22.jpg',
    accent: 'rgba(251,191,36,1)', emoji: '💬',
  },
  {
    id: 4, label: 'Fan Art', sublabel: 'Community Gallery',
    description: 'Explore amazing artworks from the fan community.',
    href: '/fanart',
    imageUrl: '/8.jpg',
    accent: 'rgba(244,114,182,1)', emoji: '🎨',
  },
  {
    id: 5, label: 'Wishes', sublabel: 'From The Heart',
    description: 'Share your thoughts, messages and wishes with the community.',
    href: '/wishes',
    imageUrl: '/orange.jpg',
    accent: 'rgba(236,72,153,1)', emoji: '💙',
  },
  {
    id: 6, label: 'Letter', sublabel: 'A Personal Note',
    description: 'Heartfelt words from Orange97 to the community.',
    href: '/letter',
    imageUrl: '/orange1.webp',
    accent: 'rgba(52,211,153,1)', emoji: '✉️',
  },
  {
    id: 7, label: 'Achievements', sublabel: 'On Track',
    description: 'Racing career milestones, stats and highlights.',
    href: '/on-track',
    imageUrl: '/14.jpg',
    accent: 'rgba(249,115,22,1)', emoji: '🏎️',
  },
  {
    id: 8, label: 'Music', sublabel: 'Listen Now',
    description: 'Stream the latest tracks and full albums.',
    href: '/#music',
    imageUrl: '/23.jpg',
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
        height: 400,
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
          filter: `brightness(${hovered ? 1 : 0.7}) saturate(${hovered ? 1.2 : 1})`,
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
  const [currentSlide, setCurrentSlide] = useState(0);
  const mainRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  // Banner image pairs
  const bannerSlides = [
    { left: '/21.jpg', right: '/24.jpg' },
    { left: '/1.jpg', right: '/2.jpg' },
    { left: '/7.jpg', right: '/8.jpg' },
    { left: '/14.jpg', right: '/15.jpg' },
    { left: '/10.jpg', right: '/11.jpg' },
  ];

  // Auto-rotate slides every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [bannerSlides.length]);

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
    <>
      <Header onMenuClick={() => setIsMenuOpen(true)} />
      {isMenuOpen && <NavigationMenu onClose={() => setIsMenuOpen(false)} />}
      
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

          {/* ── Hero Banner Full Width ── */}
          <section style={{ marginBottom: 72, position: 'relative', overflow: 'hidden' }}>
            {/* Banner Images */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '1fr 1fr', 
              gap: 0,
              height: 'clamp(400px, 50vh, 600px)',
              position: 'relative'
            }}>
              {/* Slides */}
              {bannerSlides.map((slide, index) => (
                <div
                  key={index}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 0,
                    opacity: currentSlide === index ? 1 : 0,
                    transition: 'opacity 1s ease-in-out',
                    pointerEvents: currentSlide === index ? 'auto' : 'none',
                  }}
                >
                  {/* Left Image */}
                  <div style={{ 
                    position: 'relative', 
                    overflow: 'hidden',
                    clipPath: 'polygon(0 0, 100% 0, 95% 100%, 0 100%)'
                  }}>
                    <img 
                      src={slide.left}
                      alt={`Banner ${index * 2 + 1}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: 'brightness(0.7)',
                        transition: 'transform 0.7s ease, filter 0.5s ease'
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.05)';
                        (e.currentTarget as HTMLImageElement).style.filter = 'brightness(0.9)';
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)';
                        (e.currentTarget as HTMLImageElement).style.filter = 'brightness(0.7)';
                      }}
                    />
                  </div>
                  
                  {/* Right Image */}
                  <div style={{ 
                    position: 'relative', 
                    overflow: 'hidden',
                    clipPath: 'polygon(5% 0, 100% 0, 100% 100%, 0 100%)'
                  }}>
                    <img 
                      src={slide.right}
                      alt={`Banner ${index * 2 + 2}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: 'brightness(0.7)',
                        transition: 'transform 0.7s ease, filter 0.5s ease'
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.05)';
                        (e.currentTarget as HTMLImageElement).style.filter = 'brightness(0.9)';
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)';
                        (e.currentTarget as HTMLImageElement).style.filter = 'brightness(0.7)';
                      }}
                    />
                  </div>
                </div>
              ))}

              {/* Gradient Overlay */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to bottom, rgba(10,22,40,0.3) 0%, rgba(10,22,40,0.7) 100%)',
                pointerEvents: 'none',
                zIndex: 1
              }} />

              {/* Content Overlay */}
              <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '0 48px',
                zIndex: 2
              }}>
                <p style={{
                  color: 'rgba(125,211,252,0.8)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.35em',
                  fontSize: 11,
                  marginBottom: 16,
                  textShadow: '0 2px 8px rgba(0,0,0,0.5)'
                }}>
                  Explore
                </p>

                <h1 style={{
                  color: '#f0f8ff',
                  textTransform: 'uppercase',
                  fontSize: 'clamp(48px, 8vw, 96px)',
                  letterSpacing: '-0.03em',
                  fontWeight: 700,
                  textShadow: '0 4px 20px rgba(0,0,0,0.7), 0 0 80px rgba(56,189,248,0.3)',
                  lineHeight: 1.05,
                  marginBottom: 20,
                }}>
                  The Universe
                </h1>

                <p style={{
                  color: 'rgba(244,244,237,0.9)',
                  fontSize: 'clamp(16px, 2vw, 20px)',
                  lineHeight: 1.65,
                  maxWidth: 600,
                  textShadow: '0 2px 12px rgba(0,0,0,0.7)'
                }}>
                  Every corner of Orange97's world — music, art, performance and community — in one place.
                </p>
              </div>

              {/* Slide Indicators */}
              <div style={{
                position: 'absolute',
                bottom: 24,
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                gap: 8,
                zIndex: 3
              }}>
                {bannerSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    style={{
                      width: currentSlide === index ? 32 : 8,
                      height: 8,
                      borderRadius: 4,
                      background: currentSlide === index 
                        ? 'rgba(125,211,252,0.9)' 
                        : 'rgba(125,211,252,0.3)',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                    }}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </section>

          <main style={{ maxWidth: 1440, margin: '0 auto', padding: '0 48px 96px' }}>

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
    </>
  );
}
