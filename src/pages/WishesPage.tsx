import { useState, useEffect, useCallback } from 'react';
import Header from '../components/home/Header.tsx';
import NavigationMenu from '../components/home/NavigationMenu.tsx';
import SmoothScroll from '../components/home/SmoothScroll.tsx';
import Particles from '../components/home/Particles.tsx';
import { useAuth } from '../hooks/useAuth.ts';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

// ─── Types ─────────────────────────────────────────────────────────────────
interface Wish {
  id: number;
  user_id: number;
  content: string;
  is_public: number;
  is_approved: number;
  created_at: string;
  username: string;
  full_name: string | null;
  avatar_url: string | null;
  like_count: number;
  is_liked: number;
}

// ─── Helpers ───────────────────────────────────────────────────────────────
function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1)  return 'Vừa xong';
  if (m < 60) return `${m} phút trước`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} giờ trước`;
  const d = Math.floor(h / 24);
  if (d < 7)  return `${d} ngày trước`;
  const w = Math.floor(d / 7);
  if (w < 5)  return `${w} tuần trước`;
  return new Date(dateStr).toLocaleDateString('vi-VN');
}

function authHeaders(): Record<string, string> {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function Avatar({ url, name, size = 40 }: { url: string | null; name: string; size?: number }) {
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, background: 'rgba(0,90,183,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgb(0,90,183)', fontSize: size * 0.42, fontWeight: 700 }}>
      {url
        ? <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        : name.charAt(0).toUpperCase()
      }
    </div>
  );
}

// ─── WishCard ───────────────────────────────────────────────────────────────
function WishCard({ wish, currentUser, onLikeChange }: {
  wish: Wish;
  currentUser: any;
  onLikeChange: (id: number, liked: boolean, count: number) => void;
}) {
  const [liked, setLiked]   = useState(!!wish.is_liked);
  const [count, setCount]   = useState(Number(wish.like_count));
  const [liking, setLiking] = useState(false);
  const isPrimary = wish.id % 2 === 1;

  const handleLike = async () => {
    if (!currentUser || liking) return;
    setLiking(true);
    const newLiked = !liked;
    const newCount = newLiked ? count + 1 : count - 1;
    setLiked(newLiked); setCount(newCount);
    try {
      const res  = await fetch(`${API_BASE}/api/wishes/${wish.id}/like`, { method: 'POST', headers: authHeaders() });
      const data = await res.json();
      if (data.success) {
        setLiked(data.liked); setCount(Number(data.total_likes));
        onLikeChange(wish.id, data.liked, Number(data.total_likes));
      }
    } catch {
      setLiked(!newLiked); setCount(count);
    } finally { setLiking(false); }
  };

  // Pending badge for own wishes
  const isPending = !wish.is_approved && currentUser?.id === wish.user_id;

  return (
    <div
      className="rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
      style={{
        background: isPrimary ? 'rgba(255,255,255,0.95)' : 'rgba(239,244,255,0.95)',
        border: `1px solid ${isPrimary ? 'rgba(0,90,183,0.15)' : 'rgba(56,189,248,0.15)'}`,
        borderLeft: `4px solid ${isPrimary ? 'rgb(0,90,183)' : 'rgb(125,211,252)'}`,
        boxShadow: '0 15px 30px rgba(0,127,255,0.08)',
        position: 'relative',
      }}
    >
      {isPending && (
        <span style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(251,191,36,0.15)', border: '1px solid rgba(251,191,36,0.4)', color: 'rgb(180,130,0)', fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 10, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Chờ duyệt
        </span>
      )}

      {/* Author */}
      <div className="flex items-center gap-3 mb-4">
        <Avatar url={wish.avatar_url} name={wish.full_name || wish.username} size={40} />
        <div>
          <h4 className="font-bold text-sm" style={{ color: 'rgb(13,28,46)' }}>
            {wish.full_name || wish.username}
          </h4>
          <p className="text-xs uppercase tracking-wider" style={{ color: 'rgba(65,71,84,0.6)' }}>
            {timeAgo(wish.created_at)}
          </p>
        </div>
      </div>

      {/* Content */}
      <p className="text-sm leading-relaxed mb-5 italic flex-grow" style={{ color: 'rgba(65,71,84,0.85)' }}>
        {wish.content}
      </p>

      {/* Footer */}
      <div className="flex justify-between items-center border-t pt-4" style={{ borderColor: 'rgba(213,227,252,0.5)' }}>
        <button
          onClick={handleLike}
          title={currentUser ? (liked ? 'Bỏ thích' : 'Thích') : 'Đăng nhập để thích'}
          className="flex items-center gap-1 transition-all duration-200 hover:scale-110"
          style={{ color: liked ? 'rgb(0,90,183)' : 'rgba(65,71,84,0.35)', background: 'none', border: 'none', cursor: currentUser ? 'pointer' : 'default', padding: 0 }}
        >
          <span style={{ fontSize: 18, transition: 'color 0.2s' }}>{liked ? '♥' : '♡'}</span>
          <span className="text-xs font-bold tracking-wider">{count}</span>
        </button>
        <span style={{ fontSize: 20 }}>💙</span>
      </div>
    </div>
  );
}

// ─── Write Form ─────────────────────────────────────────────────────────────
function WriteForm({ user, onSuccess }: { user: any; onSuccess: () => void }) {
  const [content, setContent]   = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [done, setDone]         = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) { setError('Vui lòng nhập nội dung'); return; }
    setError(''); setLoading(true);
    try {
      const res  = await fetch(`${API_BASE}/api/wishes`, {
        method: 'POST',
        headers: { ...authHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: content.trim(), is_public: isPublic }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message ?? 'Gửi thất bại');
      setDone(true);
      setTimeout(() => onSuccess(), 1500);
    } catch (err: any) {
      setError(err.message ?? 'Lỗi kết nối');
    } finally { setLoading(false); }
  };

  if (done) return (
    <div style={{ textAlign: 'center', padding: '32px 0' }}>
      <div style={{ fontSize: 40, marginBottom: 12 }}>✅</div>
      <p style={{ color: 'rgb(52,211,153)', fontWeight: 700, fontSize: 15 }}>Gửi thành công!</p>
      <p style={{ color: 'rgba(125,211,252,0.5)', fontSize: 13, marginTop: 6 }}>Lời chúc đang chờ admin duyệt</p>
    </div>
  );

  const inputStyle: React.CSSProperties = { background: 'rgba(10,22,40,0.6)', border: '1px solid rgba(56,189,248,0.2)', borderRadius: 12, padding: '11px 16px', color: 'rgb(244,244,237)', fontSize: 14, outline: 'none', width: '100%', boxSizing: 'border-box' };
  const labelStyle: React.CSSProperties = { color: 'rgba(125,211,252,0.7)', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: 6 };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Author info (readonly) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: 'rgba(26,187,240,0.06)', borderRadius: 10, border: '1px solid rgba(26,187,240,0.15)' }}>
        <Avatar url={user.avatar_url} name={user.full_name || user.username} size={32} />
        <div>
          <p style={{ color: 'rgb(244,244,237)', fontSize: 13, fontWeight: 700, margin: 0 }}>{user.full_name || user.username}</p>
          <p style={{ color: 'rgba(125,211,252,0.45)', fontSize: 11, margin: 0 }}>@{user.username}</p>
        </div>
      </div>

      <div>
        <label style={labelStyle}>Lời chúc của bạn *</label>
        <textarea
          style={{ ...inputStyle, resize: 'none', lineHeight: 1.6 }}
          rows={5}
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="Chia sẻ suy nghĩ, cảm xúc hay lời nhắn nhủ của bạn..."
          maxLength={5000}
        />
        <p style={{ color: 'rgba(125,211,252,0.35)', fontSize: 11, textAlign: 'right', marginTop: 4 }}>{content.length}/5000</p>
      </div>

      {/* Public toggle */}
      <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
        <div
          onClick={() => setIsPublic(v => !v)}
          style={{ width: 40, height: 22, borderRadius: 11, background: isPublic ? 'rgb(26,187,240)' : 'rgba(56,189,248,0.2)', border: `1px solid ${isPublic ? 'rgb(26,187,240)' : 'rgba(56,189,248,0.3)'}`, position: 'relative', transition: 'all 0.2s', flexShrink: 0 }}
        >
          <div style={{ position: 'absolute', top: 2, left: isPublic ? 20 : 2, width: 16, height: 16, borderRadius: '50%', background: 'white', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.3)' }} />
        </div>
        <span style={{ color: 'rgba(125,211,252,0.7)', fontSize: 13 }}>
          {isPublic ? '🌐 Hiển thị công khai' : '🔒 Chỉ mình tôi'}
        </span>
      </label>

      {error && (
        <div style={{ color: 'rgb(248,113,113)', fontSize: 13, padding: '10px 14px', background: 'rgba(248,113,113,0.1)', borderRadius: 8, border: '1px solid rgba(248,113,113,0.3)' }}>{error}</div>
      )}

      <button
        type="submit" disabled={loading || !content.trim()}
        style={{ background: loading || !content.trim() ? 'rgba(26,187,240,0.35)' : 'rgb(26,187,240)', border: 'none', borderRadius: 12, padding: '13px 24px', color: 'white', fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', cursor: loading || !content.trim() ? 'not-allowed' : 'pointer', boxShadow: loading || !content.trim() ? 'none' : '0 0 20px rgba(26,187,240,0.4)' }}
      >
        {loading ? 'Đang gửi...' : '💙 Gửi lời chúc'}
      </button>
      <p style={{ color: 'rgba(125,211,252,0.4)', fontSize: 12, textAlign: 'center' }}>
        Lời chúc sẽ được admin duyệt trước khi hiển thị công khai
      </p>
    </form>
  );
}

// ─── Page ───────────────────────────────────────────────────────────────────
export default function WishesPage() {
  const { user }                    = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [wishes, setWishes]         = useState<Wish[]>([]);
  const [loading, setLoading]       = useState(true);
  const [showForm, setShowForm]     = useState(false);

  const fetchWishes = useCallback(async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};
      const res  = await fetch(`${API_BASE}/api/wishes`, { headers });
      const data = await res.json();
      setWishes(data.success ? data.data : []);
    } catch { setWishes([]); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchWishes(); }, [fetchWishes]);

  const handleLikeChange = (id: number, liked: boolean, count: number) => {
    setWishes(prev => prev.map(w => w.id === id ? { ...w, is_liked: liked ? 1 : 0, like_count: count } : w));
  };

  return (
    <>
      <Header onMenuClick={() => setIsMenuOpen(true)} />
      {isMenuOpen && <NavigationMenu onClose={() => setIsMenuOpen(false)} />}

      <SmoothScroll>
        <div className="w-full min-h-screen" style={{ background: 'linear-gradient(135deg,#0c1a2e 0%,#0f2744 40%,#0a1628 100%)', fontFamily: '"Hanken Grotesk",Arial,sans-serif', position: 'relative' }}>
          <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse 70% 60% at 50% 40%,rgba(56,189,248,0.06) 0%,transparent 70%)' }} />
          <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', backgroundImage: 'linear-gradient(rgba(56,189,248,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(56,189,248,0.04) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
          <Particles />

          <div style={{ position: 'relative', zIndex: 10 }}>
            <main className="px-4 md:px-12 pb-24 pt-6">

              {/* ── Hero ── */}
              <section className="mb-12 pt-20 max-w-4xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full mb-6"
                  style={{ background: 'rgba(56,189,248,0.12)', border: '1px solid rgba(56,189,248,0.3)', color: 'rgb(125,211,252)' }}>
                  <span>♥</span>
                  <span className="text-xs font-bold uppercase tracking-widest">Góc Nhỏ Kỷ Niệm</span>
                </div>
                <h1 className="mb-4" style={{ color: '#f0f8ff', fontSize: 'clamp(36px,6vw,64px)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.2, textShadow: '0 0 60px rgba(56,189,248,0.25)' }}>
                  Lời Chúc Từ Trái Tim
                </h1>
                <p className="text-lg leading-relaxed px-4" style={{ color: 'rgba(125,211,252,0.65)', maxWidth: '42rem', margin: '0 auto 2rem' }}>
                  Hãy để lại những tâm tư, lời nhắn nhủ hay đơn giản là một lời chào nhé! 💙
                </p>

                {user ? (
                  <button onClick={() => setShowForm(v => !v)}
                    className="px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:scale-105"
                    style={{ background: 'linear-gradient(135deg,rgb(26,187,240),rgba(56,189,248,0.7))', color: 'rgb(12,26,46)', boxShadow: '0 10px 30px rgba(26,187,240,0.35)' }}>
                    {showForm ? '✕ Đóng' : '✎ Viết Lời Chúc'}
                  </button>
                ) : (
                  <p style={{ color: 'rgba(125,211,252,0.45)', fontSize: 13 }}>
                    <a href="/auth" style={{ color: 'rgb(26,187,240)', textDecoration: 'underline' }}>Đăng nhập</a> để gửi lời chúc
                  </p>
                )}
              </section>

              {/* ── Write Form ── */}
              {showForm && user && (
                <section className="max-w-2xl mx-auto mb-12">
                  <div className="rounded-2xl p-8" style={{ background: 'rgba(15,39,68,0.7)', border: '1px solid rgba(56,189,248,0.15)', backdropFilter: 'blur(16px)' }}>
                    <h3 className="text-lg font-bold mb-6" style={{ color: 'rgb(244,244,237)' }}>Gửi Lời Chúc Của Bạn</h3>
                    <WriteForm user={user} onSuccess={() => { setShowForm(false); fetchWishes(); }} />
                  </div>
                </section>
              )}

              {/* ── Grid ── */}
              <section className="max-w-7xl mx-auto">
                {loading ? (
                  <div className="text-center py-24" style={{ color: 'rgba(125,211,252,0.5)', fontSize: 14 }}>Đang tải...</div>
                ) : wishes.length === 0 ? (
                  <div className="text-center py-24">
                    <div style={{ fontSize: 48, marginBottom: 16 }}>💙</div>
                    <p style={{ color: 'rgba(125,211,252,0.5)', fontSize: 16 }}>Chưa có lời chúc nào</p>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '1.5rem' }}>
                    {wishes.map(w => (
                      <WishCard key={w.id} wish={w} currentUser={user} onLikeChange={handleLikeChange} />
                    ))}
                  </div>
                )}
              </section>

            </main>
          </div>
        </div>
      </SmoothScroll>
    </>
  );
}
