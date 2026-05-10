import { useState, useEffect, useRef } from 'react';
import Header from '../components/home/Header.tsx';
import NavigationMenu from '../components/home/NavigationMenu.tsx';
import SmoothScroll from '../components/home/SmoothScroll.tsx';
import { FlipCard } from '../components/ontrack/FlipCard';

// ─── Falling roses canvas ──────────────────────────────────────────────────
function FallingRoses() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Vẽ cánh hoa hồng đơn giản bằng bezier
    function drawPetal(
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      angle: number,
      alpha: number,
    ) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.globalAlpha = alpha;

      // Gradient xanh da trời
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, size);
      grad.addColorStop(0, '#7dd3fc');   // sky-300
      grad.addColorStop(0.5, '#38bdf8'); // sky-400
      grad.addColorStop(1, '#0ea5e9');   // sky-500

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(size * 0.6, -size * 0.4, size * 0.8, size * 0.6, 0, size);
      ctx.bezierCurveTo(-size * 0.8, size * 0.6, -size * 0.6, -size * 0.4, 0, 0);
      ctx.fill();

      // Highlight nhẹ
      ctx.fillStyle = 'rgba(255,255,255,0.25)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(size * 0.3, -size * 0.2, size * 0.4, size * 0.3, 0, size * 0.5);
      ctx.bezierCurveTo(-size * 0.1, size * 0.3, -size * 0.1, -size * 0.1, 0, 0);
      ctx.fill();

      ctx.restore();
    }

    // Tạo các cánh hoa
    type Petal = {
      x: number; y: number; size: number;
      speedY: number; speedX: number;
      angle: number; angleSpeed: number;
      alpha: number; alphaSpeed: number;
      wobble: number; wobbleSpeed: number;
    };

    const petals: Petal[] = Array.from({ length: 38 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * -window.innerHeight,
      size: 8 + Math.random() * 14,
      speedY: 0.8 + Math.random() * 1.4,
      speedX: (Math.random() - 0.5) * 0.6,
      angle: Math.random() * Math.PI * 2,
      angleSpeed: (Math.random() - 0.5) * 0.03,
      alpha: 0.5 + Math.random() * 0.45,
      alphaSpeed: 0,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.02 + Math.random() * 0.02,
    }));

    let raf: number;
    function animate() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      petals.forEach(p => {
        p.wobble += p.wobbleSpeed;
        p.x += p.speedX + Math.sin(p.wobble) * 0.5;
        p.y += p.speedY;
        p.angle += p.angleSpeed;

        // Reset khi ra khỏi màn hình
        if (p.y > canvas!.height + 30) {
          p.y = -20;
          p.x = Math.random() * canvas!.width;
        }

        drawPetal(ctx!, p.x, p.y, p.size, p.angle, p.alpha);
      });

      raf = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}

// ─── Nội dung thiệp ────────────────────────────────────────────────────────
const LOGO =
  'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F127d186860835a11a9594e03a8b5368ba52e0103.png?generation=1777534411364642&alt=media';

function LetterContent({
  greeting,
  body,
  signature,
}: {
  greeting: string;
  body: string[];
  signature: string;
}) {
  return (
    <div style={{
      width: '100%', height: '100%',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      padding: '36px 44px 44px',
      boxSizing: 'border-box',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Watermark chữ mờ */}
      <div style={{
        position: 'absolute',
        bottom: 60, right: 30,
        fontSize: 120,
        fontWeight: 900,
        color: 'rgba(180,150,60,0.055)',
        fontFamily: 'Georgia, serif',
        letterSpacing: '-0.05em',
        lineHeight: 1,
        userSelect: 'none',
        pointerEvents: 'none',
        transform: 'rotate(-15deg)',
      }}>
        O
      </div>

      {/* Logo */}
      <img src={LOGO} alt="logo" style={{ width: 56, marginBottom: 12, opacity: 0.3 }} />

      {/* Ornament dưới logo */}
      <svg width="120" height="16" style={{ marginBottom: 28 }}>
        <defs>
          <linearGradient id="og" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="30%" stopColor="#c9a227" />
            <stop offset="50%" stopColor="#f0d060" />
            <stop offset="70%" stopColor="#c9a227" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        <line x1="0" y1="8" x2="120" y2="8" stroke="url(#og)" strokeWidth="0.8" />
        <circle cx="60" cy="8" r="2.5" fill="#d4af37" opacity={0.8} />
        <circle cx="44" cy="8" r="1.2" fill="#d4af37" opacity={0.5} />
        <circle cx="76" cy="8" r="1.2" fill="#d4af37" opacity={0.5} />
      </svg>

      {/* Nội dung */}
      <div style={{
        fontFamily: '"Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif',
        fontSize: 14,
        color: 'rgb(20,16,8)',
        lineHeight: 1.9,
        width: '100%',
        letterSpacing: '0.01em',
      }}>
        <p style={{
          fontWeight: 700,
          marginBottom: 20,
          fontSize: 15.5,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          color: 'rgb(15,10,0)',
        }}>
          {greeting}
        </p>
        {body.map((p, i) => (
          <p key={i} style={{ marginBottom: 14, textAlign: 'justify' }}>{p}</p>
        ))}
      </div>

      {/* Signature */}
      <div style={{ marginTop: 'auto', width: '100%', paddingTop: 20 }}>
        {/* Đường kẻ trước signature */}
        <svg width="100%" height="12" style={{ display: 'block', marginBottom: 10 }}>
          <line x1="0" y1="6" x2="100%" y2="6" stroke="rgba(180,150,60,0.25)" strokeWidth="0.6" />
        </svg>
        <p style={{
          textAlign: 'right',
          fontFamily: '"Palatino Linotype", Palatino, Georgia, serif',
          fontStyle: 'italic',
          fontSize: 16,
          color: 'rgb(15,10,0)',
          letterSpacing: '0.02em',
        }}>
          — {signature}
        </p>
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────
export default function LetterPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cardWidth, setCardWidth] = useState(520);

  useEffect(() => {
    const update = () => {
      setCardWidth(Math.min(520, window.innerWidth - 32));
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return (
    <>
      <Header onMenuClick={() => setIsMenuOpen(true)} />
      {isMenuOpen && <NavigationMenu onClose={() => setIsMenuOpen(false)} />}
      
      <SmoothScroll>
      <div
        className="w-full min-h-screen"
        style={{
          background: 'linear-gradient(135deg, #0c1a2e 0%, #0f2744 40%, #0a1628 100%)',
          fontFamily: '"Mona Sans Variable", Arial, sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Hoa hồng rơi */}
        <FallingRoses />

        {/* Ánh sáng nền mờ */}
        <div style={{
          position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(56,189,248,0.07) 0%, transparent 70%)',
        }} />
        
        <div style={{ position: 'relative', zIndex: 10 }}>

          <main className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] py-16 px-4">
            {/* Tiêu đề */}
            <div className="text-center mb-12">
              <p style={{
                color: 'rgba(125,211,252,0.7)',
                textTransform: 'uppercase',
                letterSpacing: '0.35em',
                fontSize: 11,
                marginBottom: 10,
              }}>
                a letter from
              </p>
              <h1 style={{
                color: '#f0f8ff',
                textTransform: 'uppercase',
                fontSize: 52,
                letterSpacing: '-0.02em',
                fontVariationSettings: '"wdth" 93, "wght" 700',
                textShadow: '0 0 40px rgba(56,189,248,0.3)',
              }}>
                Orange
              </h1>
              {/* Đường trang trí dưới tiêu đề */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 14 }}>
                <div style={{ width: 40, height: 1, background: 'rgba(125,211,252,0.4)' }} />
                <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(125,211,252,0.6)' }} />
                <div style={{ width: 40, height: 1, background: 'rgba(125,211,252,0.4)' }} />
              </div>
            </div>

            {/* Thiệp */}
            <FlipCard
              width={cardWidth}
              height={Math.round(cardWidth * 700 / 520)}
              front={
                <LetterContent
                  greeting="Hi."
                  body={[
                    'Tôi đã muốn viết điều này từ lâu rồi. Mỗi cuộc đua, mỗi vòng lap, mỗi khoảnh khắc trên đường đua — tất cả đều có ý nghĩa. Và tôi muốn bạn biết điều đó.',
                    'Niềm đam mê bạn mang lại, năng lượng bạn cho đi, cách bạn thể hiện — nó thúc đẩy tôi trở nên tốt hơn mỗi khi ngồi sau tay lái.',
                    'Cảm ơn bạn đã là một phần của hành trình này.',
                  ]}
                  signature="Orange"
                />
              }
              back={
                <LetterContent
                  greeting="Dear fan,"
                  body={[
                    'Mỗi lần tôi bước vào xe, tôi nghĩ đến tất cả các bạn. Những người đã thức khuya xem đua, những người đã cổ vũ dù kết quả thế nào.',
                    'Tôi đua không chỉ cho bản thân. Tôi đua cho các bạn.',
                    'Hành trình vẫn còn dài. Và tôi vui vì được đi cùng các bạn.',
                  ]}
                  signature="Orange 97"
                />
              }
            />
          </main>
        </div>
      </div>
    </SmoothScroll>
    </>
  );
}
