import { useState, useEffect, useRef } from 'react';
import Header from '../components/home/Header.tsx';
import NavigationMenu from '../components/home/NavigationMenu.tsx';
import SmoothScroll from '../components/home/SmoothScroll.tsx';
import { FlipCard } from '../components/ontrack/FlipCard';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

// ─── Types ─────────────────────────────────────────────────────────────────
interface PageLetter {
  id?: number;
  slot: 1 | 2;
  greeting: string;
  body: string[];
  signature: string;
}

// ─── Default letters (fallback khi chưa có data từ API) ───────────────────
const DEFAULT_LETTERS: PageLetter[] = [
  {
    slot: 1,
    greeting: 'Hi.',
    body: [
      'Tôi đã muốn viết điều này từ lâu rồi. Mỗi cuộc đua, mỗi vòng lap, mỗi khoảnh khắc trên đường đua — tất cả đều có ý nghĩa. Và tôi muốn bạn biết điều đó.',
      'Niềm đam mê bạn mang lại, năng lượng bạn cho đi, cách bạn thể hiện — nó thúc đẩy tôi trở nên tốt hơn mỗi khi ngồi sau tay lái.',
      'Cảm ơn bạn đã là một phần của hành trình này.',
    ],
    signature: 'Orange',
  },
  {
    slot: 2,
    greeting: 'Dear fan,',
    body: [
      'Mỗi lần tôi bước vào xe, tôi nghĩ đến tất cả các bạn. Những người đã thức khuya xem đua, những người đã cổ vũ dù kết quả thế nào.',
      'Tôi đua không chỉ cho bản thân. Tôi đua cho các bạn.',
      'Hành trình vẫn còn dài. Và tôi vui vì được đi cùng các bạn.',
    ],
    signature: 'Orange 97',
  },
];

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

    function drawPetal(c: CanvasRenderingContext2D, x: number, y: number, size: number, angle: number, alpha: number) {
      c.save();
      c.translate(x, y);
      c.rotate(angle);
      c.globalAlpha = alpha;
      const grad = c.createRadialGradient(0, 0, 0, 0, 0, size);
      grad.addColorStop(0, '#7dd3fc');
      grad.addColorStop(0.5, '#38bdf8');
      grad.addColorStop(1, '#0ea5e9');
      c.fillStyle = grad;
      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(size * 0.6, -size * 0.4, size * 0.8, size * 0.6, 0, size);
      c.bezierCurveTo(-size * 0.8, size * 0.6, -size * 0.6, -size * 0.4, 0, 0);
      c.fill();
      c.fillStyle = 'rgba(255,255,255,0.25)';
      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(size * 0.3, -size * 0.2, size * 0.4, size * 0.3, 0, size * 0.5);
      c.bezierCurveTo(-size * 0.1, size * 0.3, -size * 0.1, -size * 0.1, 0, 0);
      c.fill();
      c.restore();
    }

    type Petal = { x: number; y: number; size: number; speedY: number; speedX: number; angle: number; angleSpeed: number; alpha: number; wobble: number; wobbleSpeed: number };
    const petals: Petal[] = Array.from({ length: 38 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * -window.innerHeight,
      size: 8 + Math.random() * 14,
      speedY: 0.8 + Math.random() * 1.4,
      speedX: (Math.random() - 0.5) * 0.6,
      angle: Math.random() * Math.PI * 2,
      angleSpeed: (Math.random() - 0.5) * 0.03,
      alpha: 0.5 + Math.random() * 0.45,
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
        if (p.y > canvas!.height + 30) { p.y = -20; p.x = Math.random() * canvas!.width; }
        drawPetal(ctx!, p.x, p.y, p.size, p.angle, p.alpha);
      });
      raf = requestAnimationFrame(animate);
    }
    animate();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }} />;
}

// ─── Letter Content ────────────────────────────────────────────────────────
const LOGO = 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F127d186860835a11a9594e03a8b5368ba52e0103.png?generation=1777534411364642&alt=media';

function LetterContent({ greeting, body, signature }: { greeting: string; body: string[]; signature: string }) {
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '36px 44px 44px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', bottom: 60, right: 30, fontSize: 120, fontWeight: 900, color: 'rgba(180,150,60,0.055)', fontFamily: 'Georgia, serif', letterSpacing: '-0.05em', lineHeight: 1, userSelect: 'none', pointerEvents: 'none', transform: 'rotate(-15deg)' }}>O</div>
      <img src={LOGO} alt="logo" style={{ width: 56, marginBottom: 12, opacity: 0.3 }} />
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
      <div style={{ fontFamily: '"Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif', fontSize: 14, color: 'rgb(20,16,8)', lineHeight: 1.9, width: '100%', letterSpacing: '0.01em' }}>
        <p style={{ fontWeight: 700, marginBottom: 20, fontSize: 15.5, letterSpacing: '0.04em', textTransform: 'uppercase', color: 'rgb(15,10,0)' }}>{greeting}</p>
        {body.map((p, i) => <p key={i} style={{ marginBottom: 14, textAlign: 'justify' }}>{p}</p>)}
      </div>
      <div style={{ marginTop: 'auto', width: '100%', paddingTop: 20 }}>
        <svg width="100%" height="12" style={{ display: 'block', marginBottom: 10 }}>
          <line x1="0" y1="6" x2="100%" y2="6" stroke="rgba(180,150,60,0.25)" strokeWidth="0.6" />
        </svg>
        <p style={{ textAlign: 'right', fontFamily: '"Palatino Linotype", Palatino, Georgia, serif', fontStyle: 'italic', fontSize: 16, color: 'rgb(15,10,0)', letterSpacing: '0.02em' }}>— {signature}</p>
      </div>
    </div>
  );
}

// ─── Admin Edit Modal ──────────────────────────────────────────────────────
function AdminEditModal({
  letter,
  onClose,
  onSaved,
}: {
  letter: PageLetter;
  onClose: () => void;
  onSaved: (updated: PageLetter) => void;
}) {
  const [greeting, setGreeting] = useState(letter.greeting);
  const [bodyText, setBodyText] = useState(letter.body.join('\n\n'));
  const [signature, setSignature] = useState(letter.signature);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async () => {
    setSaving(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const body = bodyText.split('\n\n').map(s => s.trim()).filter(Boolean);
      const res = await fetch(`${API_BASE}/api/page-letters/${letter.slot}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ greeting, body, signature }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Lỗi lưu thư');
      onSaved({ ...letter, greeting, body, signature });
      onClose();
    } catch (e: any) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div style={{ background: '#0f2744', border: '1px solid rgba(56,189,248,0.3)', borderRadius: 16, padding: 32, width: '100%', maxWidth: 560, boxShadow: '0 20px 60px rgba(0,0,0,0.6)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ color: 'rgb(26,187,240)', fontSize: 20, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Chỉnh sửa lá thư {letter.slot === 1 ? '(Mặt trước)' : '(Mặt sau)'}
          </h2>
          <button onClick={onClose} style={{ color: 'rgba(125,211,252,0.6)', fontSize: 24, background: 'none', border: 'none', cursor: 'pointer', lineHeight: 1 }}>×</button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Greeting */}
          <div>
            <label style={{ color: 'rgba(125,211,252,0.7)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: 6 }}>Lời chào</label>
            <input
              value={greeting}
              onChange={e => setGreeting(e.target.value)}
              style={{ width: '100%', background: 'rgba(10,22,40,0.8)', border: '1px solid rgba(56,189,248,0.2)', borderRadius: 8, padding: '10px 14px', color: 'rgb(244,244,237)', fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
            />
          </div>

          {/* Body */}
          <div>
            <label style={{ color: 'rgba(125,211,252,0.7)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: 6 }}>
              Nội dung <span style={{ color: 'rgba(125,211,252,0.4)', fontWeight: 400 }}>(cách đoạn bằng dòng trống)</span>
            </label>
            <textarea
              value={bodyText}
              onChange={e => setBodyText(e.target.value)}
              rows={8}
              style={{ width: '100%', background: 'rgba(10,22,40,0.8)', border: '1px solid rgba(56,189,248,0.2)', borderRadius: 8, padding: '10px 14px', color: 'rgb(244,244,237)', fontSize: 14, outline: 'none', resize: 'vertical', boxSizing: 'border-box', lineHeight: 1.7 }}
            />
          </div>

          {/* Signature */}
          <div>
            <label style={{ color: 'rgba(125,211,252,0.7)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: 6 }}>Chữ ký</label>
            <input
              value={signature}
              onChange={e => setSignature(e.target.value)}
              style={{ width: '100%', background: 'rgba(10,22,40,0.8)', border: '1px solid rgba(56,189,248,0.2)', borderRadius: 8, padding: '10px 14px', color: 'rgb(244,244,237)', fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
            />
          </div>

          {error && <p style={{ color: '#f87171', fontSize: 13 }}>{error}</p>}

          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 8 }}>
            <button onClick={onClose} style={{ padding: '10px 24px', borderRadius: 8, border: '1px solid rgba(56,189,248,0.3)', background: 'transparent', color: 'rgba(125,211,252,0.7)', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>Hủy</button>
            <button
              onClick={handleSave}
              disabled={saving}
              style={{ padding: '10px 24px', borderRadius: 8, border: 'none', background: saving ? 'rgba(26,187,240,0.5)' : 'rgb(26,187,240)', color: 'white', cursor: saving ? 'not-allowed' : 'pointer', fontSize: 13, fontWeight: 700, boxShadow: '0 0 16px rgba(26,187,240,0.4)' }}
            >
              {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────
export default function LetterPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cardWidth, setCardWidth] = useState(520);
  const [letters, setLetters] = useState<PageLetter[]>(DEFAULT_LETTERS);
  const [editingSlot, setEditingSlot] = useState<1 | 2 | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // Responsive card width
  useEffect(() => {
    const update = () => setCardWidth(Math.min(520, window.innerWidth - 32));
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // Check admin role từ JWT
  useEffect(() => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      const payload = JSON.parse(atob(token.split('.')[1]));
      if (payload.role === 'admin') setIsAdmin(true);
    } catch (_) {}
  }, []);

  // Fetch letters từ API
  useEffect(() => {
    fetch(`${API_BASE}/api/page-letters`)
      .then(r => r.json())
      .then(data => {
        if (data.success && data.data.length > 0) {
          // Merge với defaults để đảm bảo luôn có đủ 2 slot
          const merged = [1, 2].map(slot => {
            const fromApi = data.data.find((l: PageLetter) => l.slot === slot);
            return fromApi ?? DEFAULT_LETTERS[slot - 1];
          }) as PageLetter[];
          setLetters(merged);
        }
      })
      .catch(() => {}); // Giữ default nếu API lỗi
  }, []);

  const front = letters.find(l => l.slot === 1) ?? DEFAULT_LETTERS[0];
  const back  = letters.find(l => l.slot === 2) ?? DEFAULT_LETTERS[1];

  const handleSaved = (updated: PageLetter) => {
    setLetters(prev => prev.map(l => l.slot === updated.slot ? updated : l));
  };

  return (
    <>
      <Header onMenuClick={() => setIsMenuOpen(true)} />
      {isMenuOpen && <NavigationMenu onClose={() => setIsMenuOpen(false)} />}

      {/* Admin Edit Modal */}
      {editingSlot && (
        <AdminEditModal
          letter={editingSlot === 1 ? front : back}
          onClose={() => setEditingSlot(null)}
          onSaved={handleSaved}
        />
      )}

      <SmoothScroll>
        <div
          className="w-full min-h-screen"
          style={{ background: 'linear-gradient(135deg, #0c1a2e 0%, #0f2744 40%, #0a1628 100%)', fontFamily: '"Mona Sans Variable", Arial, sans-serif', position: 'relative', overflow: 'hidden' }}
        >
          <FallingRoses />
          <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(56,189,248,0.07) 0%, transparent 70%)' }} />

          <div style={{ position: 'relative', zIndex: 10 }}>
            <main className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] py-16 px-4">

              {/* Tiêu đề */}
              <div className="text-center mb-12">
                <p style={{ color: 'rgba(125,211,252,0.7)', textTransform: 'uppercase', letterSpacing: '0.35em', fontSize: 11, marginBottom: 10 }}>a letter from</p>
                <h1 style={{ color: '#f0f8ff', textTransform: 'uppercase', fontSize: 52, letterSpacing: '-0.02em', fontVariationSettings: '"wdth" 93, "wght" 700', textShadow: '0 0 40px rgba(56,189,248,0.3)' }}>Orange</h1>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 14 }}>
                  <div style={{ width: 40, height: 1, background: 'rgba(125,211,252,0.4)' }} />
                  <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(125,211,252,0.6)' }} />
                  <div style={{ width: 40, height: 1, background: 'rgba(125,211,252,0.4)' }} />
                </div>
              </div>

              {/* Admin buttons */}
              {isAdmin && (
                <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
                  {([1, 2] as const).map(slot => (
                    <button
                      key={slot}
                      onClick={() => setEditingSlot(slot)}
                      style={{
                        padding: '8px 20px', borderRadius: 8,
                        background: 'rgba(26,187,240,0.15)',
                        border: '1px solid rgba(26,187,240,0.5)',
                        color: 'rgb(26,187,240)',
                        fontSize: 12, fontWeight: 700,
                        textTransform: 'uppercase', letterSpacing: '0.08em',
                        cursor: 'pointer',
                        boxShadow: '0 0 12px rgba(26,187,240,0.2)',
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.background = 'rgba(26,187,240,0.25)')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'rgba(26,187,240,0.15)')}
                    >
                      ✏️ Sửa lá thư {slot === 1 ? 'mặt trước' : 'mặt sau'}
                    </button>
                  ))}
                </div>
              )}

              {/* FlipCard */}
              <FlipCard
                width={cardWidth}
                height={Math.round(cardWidth * 700 / 520)}
                front={<LetterContent greeting={front.greeting} body={front.body} signature={front.signature} />}
                back={<LetterContent greeting={back.greeting} body={back.body} signature={back.signature} />}
              />
            </main>
          </div>
        </div>
      </SmoothScroll>
    </>
  );
}
