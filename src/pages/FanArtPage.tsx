import { useState, useEffect, useCallback, useRef } from 'react';
import Header from '../components/home/Header.tsx';
import NavigationMenu from '../components/home/NavigationMenu.tsx';
import SmoothScroll from '../components/home/SmoothScroll.tsx';
import Particles from '../components/home/Particles.tsx';
import { useAuth } from '../hooks/useAuth.ts';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

// ─── Types ─────────────────────────────────────────────────────────────────
interface FanArt {
  id: number;
  user_id: number;
  title: string | null;
  description: string | null;
  image_url: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  username: string;
  full_name: string | null;
  avatar_url: string | null;
  like_count: number;
  comment_count: number;
  is_liked: number; // 0 | 1
}

interface Comment {
  id: number;
  content: string;
  created_at: string;
  user_id: number;
  username: string;
  full_name: string | null;
  avatar_url: string | null;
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

function Avatar({ url, name, size = 28 }: { url: string | null; name: string; size?: number }) {
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, background: 'rgba(26,187,240,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgb(26,187,240)', fontSize: size * 0.45, fontWeight: 700 }}>
      {url ? <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : name.charAt(0).toUpperCase()}
    </div>
  );
}

// ─── Comment Panel ──────────────────────────────────────────────────────────
function CommentPanel({ fanartId, user, onCountChange, maxHeight = 220 }: { fanartId: number; user: any; onCountChange: (n: number) => void; maxHeight?: number }) {
  const [comments, setComments]   = useState<Comment[]>([]);
  const [loading, setLoading]     = useState(true);
  const [text, setText]           = useState('');
  const [submitting, setSubmitting] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res  = await fetch(`${API_BASE}/api/fanarts/${fanartId}/comments`);
      const data = await res.json();
      if (data.success) {
        setComments(data.data);
        onCountChange(data.data.length);
      }
    } finally { setLoading(false); }
  }, [fanartId, onCountChange]);

  useEffect(() => { load(); }, [load]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || submitting) return;
    setSubmitting(true);
    try {
      const res  = await fetch(`${API_BASE}/api/fanarts/${fanartId}/comments`, {
        method: 'POST',
        headers: { ...authHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: text.trim() }),
      });
      const data = await res.json();
      if (data.success) {
        setComments(prev => {
          const updated = [...prev, data.data];
          onCountChange(updated.length);
          return updated;
        });
        setText('');
        setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
      }
    } finally { setSubmitting(false); }
  };

  const handleDelete = async (commentId: number) => {
    await fetch(`${API_BASE}/api/fanarts/comments/${commentId}`, { method: 'DELETE', headers: authHeaders() });
    const updated = comments.filter(c => c.id !== commentId);
    setComments(updated);
    onCountChange(updated.length);
  };

  return (
    <div style={{ borderTop: '1px solid rgba(56,189,248,0.12)', marginTop: 12, paddingTop: 12 }}>
      {/* Comment list */}
      <div style={{ maxHeight, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 12, paddingRight: 4 }}>
        {loading ? (
          <p style={{ color: 'rgba(125,211,252,0.4)', fontSize: 12, textAlign: 'center' }}>Đang tải...</p>
        ) : comments.length === 0 ? (
          <p style={{ color: 'rgba(125,211,252,0.35)', fontSize: 12, textAlign: 'center' }}>Chưa có bình luận nào</p>
        ) : (
          comments.map(c => (
            <div key={c.id} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <Avatar url={c.avatar_url} name={c.full_name || c.username} size={26} />
              <div style={{ flex: 1, background: 'rgba(10,22,40,0.5)', borderRadius: 10, padding: '7px 10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                  <span style={{ color: 'rgb(244,244,237)', fontSize: 11, fontWeight: 700 }}>{c.full_name || c.username}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ color: 'rgba(125,211,252,0.35)', fontSize: 10 }}>{timeAgo(c.created_at)}</span>
                    {user && (user.id === c.user_id || user.role === 'admin') && (
                      <button onClick={() => handleDelete(c.id)} style={{ background: 'none', border: 'none', color: 'rgba(248,113,113,0.5)', cursor: 'pointer', fontSize: 11, padding: 0, lineHeight: 1 }}>✕</button>
                    )}
                  </div>
                </div>
                <p style={{ color: 'rgba(244,244,237,0.8)', fontSize: 12, margin: 0, lineHeight: 1.5, wordBreak: 'break-word' }}>{c.content}</p>
              </div>
            </div>
          ))
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      {user ? (
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <Avatar url={user.avatar_url} name={user.full_name || user.username} size={26} />
          <input
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Viết bình luận..."
            style={{ flex: 1, background: 'rgba(10,22,40,0.6)', border: '1px solid rgba(56,189,248,0.2)', borderRadius: 20, padding: '7px 14px', color: 'rgb(244,244,237)', fontSize: 12, outline: 'none' }}
          />
          <button
            type="submit" disabled={submitting || !text.trim()}
            style={{ background: text.trim() ? 'rgb(26,187,240)' : 'rgba(26,187,240,0.3)', border: 'none', borderRadius: 20, padding: '7px 14px', color: 'white', fontSize: 11, fontWeight: 700, cursor: text.trim() ? 'pointer' : 'not-allowed', whiteSpace: 'nowrap' }}
          >
            Gửi
          </button>
        </form>
      ) : (
        <p style={{ color: 'rgba(125,211,252,0.35)', fontSize: 11, textAlign: 'center' }}>Đăng nhập để bình luận</p>
      )}
    </div>
  );
}

// ─── Detail Modal ───────────────────────────────────────────────────────────
function DetailModal({
  fanart: initial, user, onClose, onLikeSync,
}: {
  fanart: FanArt;
  user: any;
  onClose: () => void;
  onLikeSync: (id: number, liked: boolean, count: number) => void;
}) {
  const [liked, setLiked]               = useState(!!initial.is_liked);
  const [likeCount, setLikeCount]       = useState(Number(initial.like_count));
  const [commentCount, setCommentCount] = useState(Number(initial.comment_count));
  const [liking, setLiking]             = useState(false);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    // Lock scroll
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const handleLike = async () => {
    if (!user || liking) return;
    setLiking(true);
    const newLiked = !liked;
    const newCount = newLiked ? likeCount + 1 : likeCount - 1;
    setLiked(newLiked);
    setLikeCount(newCount);
    try {
      const res  = await fetch(`${API_BASE}/api/fanarts/${initial.id}/like`, { method: 'POST', headers: authHeaders() });
      const data = await res.json();
      if (data.success) {
        setLiked(data.liked);
        setLikeCount(Number(data.total_likes));
        onLikeSync(initial.id, data.liked, Number(data.total_likes));
      }
    } catch {
      setLiked(!newLiked);
      setLikeCount(likeCount);
    } finally { setLiking(false); }
  };

  return (
    // Backdrop
    <div
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
    >
      {/* Modal box */}
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'linear-gradient(135deg,rgba(12,26,46,0.98),rgba(15,39,68,0.98))',
          border: '1px solid rgba(56,189,248,0.2)',
          borderRadius: 20,
          width: '100%',
          maxWidth: 1000,
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'row',
          overflow: 'hidden',
          boxShadow: '0 40px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(56,189,248,0.1)',
          position: 'relative',
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: 14, right: 14, zIndex: 10, background: 'rgba(10,22,40,0.8)', border: '1px solid rgba(56,189,248,0.2)', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'rgba(244,244,237,0.7)', fontSize: 18, lineHeight: 1 }}
        >
          ×
        </button>

        {/* Left — image */}
        <div style={{ flex: '0 0 55%', background: 'rgba(5,12,24,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 400, maxHeight: '90vh' }}>
          <img
            src={initial.image_url}
            alt={initial.title ?? 'Fan Art'}
            style={{ width: '100%', height: '100%', objectFit: 'contain', maxHeight: '90vh' }}
          />
        </div>

        {/* Right — info + comments */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto', padding: '28px 24px 20px' }}>
          {/* Author */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <Avatar url={initial.avatar_url} name={initial.full_name || initial.username} size={40} />
            <div>
              <p style={{ color: 'rgb(244,244,237)', fontWeight: 700, fontSize: 14, margin: 0 }}>{initial.full_name || initial.username}</p>
              <p style={{ color: 'rgba(125,211,252,0.45)', fontSize: 12, margin: 0 }}>{timeAgo(initial.created_at)}</p>
            </div>
          </div>

          {/* Title + desc */}
          {initial.title && (
            <h2 style={{ color: 'rgb(244,244,237)', fontSize: 20, fontWeight: 800, margin: '0 0 8px', letterSpacing: '-0.02em' }}>{initial.title}</h2>
          )}
          {initial.description && (
            <p style={{ color: 'rgba(125,211,252,0.65)', fontSize: 14, lineHeight: 1.6, margin: '0 0 16px' }}>{initial.description}</p>
          )}

          {/* Like */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, paddingBottom: 16, borderBottom: '1px solid rgba(56,189,248,0.12)', marginBottom: 16 }}>
            <button
              onClick={handleLike}
              title={user ? (liked ? 'Bỏ thích' : 'Thích') : 'Đăng nhập để thích'}
              style={{ display: 'flex', alignItems: 'center', gap: 6, background: liked ? 'rgba(244,114,182,0.12)' : 'rgba(125,211,252,0.06)', border: `1px solid ${liked ? 'rgba(244,114,182,0.4)' : 'rgba(125,211,252,0.15)'}`, borderRadius: 20, padding: '7px 16px', cursor: user ? 'pointer' : 'default', transition: 'all 0.2s' }}
            >
              <span style={{ fontSize: 20, color: liked ? 'rgb(244,114,182)' : 'rgba(125,211,252,0.5)', transition: 'color 0.2s' }}>{liked ? '♥' : '♡'}</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: liked ? 'rgb(244,114,182)' : 'rgba(125,211,252,0.6)' }}>{likeCount}</span>
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 16, color: 'rgba(125,211,252,0.4)' }}>💬</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: 'rgba(125,211,252,0.5)' }}>{commentCount}</span>
            </div>
          </div>

          {/* Comments — full panel, no max-height limit here since modal scrolls */}
          <div style={{ flex: 1 }}>
            <p style={{ color: 'rgba(125,211,252,0.5)', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>Bình luận</p>
            <CommentPanel
              fanartId={initial.id}
              user={user}
              onCountChange={setCommentCount}
              maxHeight={300}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
function FanArtCard({ fanart: initialFanart, user, onOpen }: { fanart: FanArt; user: any; onOpen: (fa: FanArt, liked: boolean, likeCount: number, commentCount: number) => void }) {
  const [imageLoaded, setImageLoaded]   = useState(false);
  const [hovered, setHovered]           = useState(false);
  const [liked, setLiked]               = useState(!!initialFanart.is_liked);
  const [likeCount, setLikeCount]       = useState(Number(initialFanart.like_count));
  const [commentCount, setCommentCount] = useState(Number(initialFanart.comment_count));
  const [liking, setLiking]             = useState(false);

  const handleLike = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user || liking) return;
    setLiking(true);
    setLiked(v => !v);
    setLikeCount(v => liked ? v - 1 : v + 1);
    try {
      const res  = await fetch(`${API_BASE}/api/fanarts/${initialFanart.id}/like`, { method: 'POST', headers: authHeaders() });
      const data = await res.json();
      if (data.success) { setLiked(data.liked); setLikeCount(Number(data.total_likes)); }
    } catch {
      setLiked(v => !v);
      setLikeCount(v => liked ? v + 1 : v - 1);
    } finally { setLiking(false); }
  };

  return (
    <div
      className="rounded-xl overflow-hidden flex flex-col transition-all duration-300"
      style={{ background: 'rgba(15,39,68,0.7)', border: `1px solid ${hovered ? 'rgba(56,189,248,0.35)' : 'rgba(56,189,248,0.12)'}`, backdropFilter: 'blur(16px)', boxShadow: hovered ? '0 25px 50px rgba(0,0,0,0.5)' : '0 15px 40px rgba(0,0,0,0.4)', transform: hovered ? 'translateY(-3px)' : 'none' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image — click to open detail */}
      <div
        className="relative overflow-hidden"
        style={{ aspectRatio: '4/3', background: 'rgba(10,22,40,0.6)', cursor: 'pointer' }}
        onClick={() => onOpen(initialFanart, liked, likeCount, commentCount)}
      >
        <img
          src={initialFanart.image_url}
          alt={initialFanart.title ?? 'Fan Art'}
          className="w-full h-full object-cover transition-all duration-700"
          style={{ opacity: imageLoaded ? 1 : 0, transform: hovered ? 'scale(1.05)' : 'scale(1)' }}
          onLoad={() => setImageLoaded(true)}
        />
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center" style={{ color: 'rgba(125,211,252,0.3)' }}>
            <span className="text-sm">Loading...</span>
          </div>
        )}
        {/* Hover overlay with zoom icon */}
        <div className="absolute inset-0 transition-opacity duration-300 flex items-center justify-center"
          style={{ background: 'rgba(10,22,40,0.5)', opacity: hovered ? 1 : 0 }}>
          <span style={{ fontSize: 32, filter: 'drop-shadow(0 0 8px rgba(26,187,240,0.8))' }}>🔍</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        {initialFanart.title && (
          <h3 className="font-bold text-base mb-1" style={{ color: 'rgb(244,244,237)', cursor: 'pointer' }}
            onClick={() => onOpen(initialFanart, liked, likeCount, commentCount)}>
            {initialFanart.title}
          </h3>
        )}
        {initialFanart.description && (
          <p className="text-sm leading-relaxed mb-2" style={{ color: 'rgba(125,211,252,0.6)' }}>{initialFanart.description}</p>
        )}

        {/* Author + actions */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t" style={{ borderColor: 'rgba(56,189,248,0.1)' }}>
          <div className="flex items-center gap-2">
            <Avatar url={initialFanart.avatar_url} name={initialFanart.full_name || initialFanart.username} size={28} />
            <div>
              <p className="text-xs font-bold" style={{ color: 'rgb(244,244,237)' }}>{initialFanart.full_name || initialFanart.username}</p>
              <p className="text-xs" style={{ color: 'rgba(125,211,252,0.4)' }}>{timeAgo(initialFanart.created_at)}</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* Like */}
            <button onClick={handleLike} title={user ? (liked ? 'Bỏ thích' : 'Thích') : 'Đăng nhập để thích'}
              style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none', cursor: user ? 'pointer' : 'default', padding: 0, transition: 'transform 0.15s' }}
              onMouseEnter={e => user && (e.currentTarget.style.transform = 'scale(1.15)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}>
              <span style={{ fontSize: 18, color: liked ? 'rgb(244,114,182)' : 'rgba(125,211,252,0.4)', transition: 'color 0.2s' }}>{liked ? '♥' : '♡'}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: liked ? 'rgb(244,114,182)' : 'rgba(125,211,252,0.5)' }}>{likeCount}</span>
            </button>

            {/* Comment — click opens modal */}
            <button onClick={e => { e.stopPropagation(); onOpen(initialFanart, liked, likeCount, commentCount); }}
              style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none', cursor: 'pointer', padding: 0, transition: 'transform 0.15s' }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.15)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}>
              <span style={{ fontSize: 16, color: 'rgba(125,211,252,0.4)', transition: 'color 0.2s' }}>💬</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: 'rgba(125,211,252,0.5)' }}>{commentCount}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Upload Form ────────────────────────────────────────────────────────────
function UploadForm({ onSuccess }: { onSuccess: () => void }) {
  const [title, setTitle]     = useState('');
  const [desc, setDesc]       = useState('');
  const [file, setFile]       = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const [done, setDone]       = useState(false);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) { setError('Vui lòng chọn ảnh'); return; }
    setError(''); setLoading(true);
    try {
      const form = new FormData();
      form.append('image', file);
      const upRes  = await fetch(`${API_BASE}/api/upload`, { method: 'POST', headers: authHeaders(), body: form });
      const upData = await upRes.json();
      if (!upData.success || !upData.url) throw new Error(upData.message ?? 'Upload ảnh thất bại');

      const res  = await fetch(`${API_BASE}/api/fanarts`, {
        method: 'POST',
        headers: { ...authHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title.trim() || null, description: desc.trim() || null, image_url: upData.url }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message ?? 'Đăng thất bại');
      setDone(true);
      setTimeout(() => onSuccess(), 1500);
    } catch (err: any) {
      setError(err.message ?? 'Lỗi kết nối');
    } finally { setLoading(false); }
  };

  const inputStyle: React.CSSProperties = { background: 'rgba(10,22,40,0.6)', border: '1px solid rgba(56,189,248,0.2)', borderRadius: 12, padding: '11px 16px', color: 'rgb(244,244,237)', fontSize: 14, outline: 'none', width: '100%', boxSizing: 'border-box' };
  const labelStyle: React.CSSProperties = { color: 'rgba(125,211,252,0.7)', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: 6 };

  if (done) return (
    <div style={{ textAlign: 'center', padding: '32px 0' }}>
      <div style={{ fontSize: 40, marginBottom: 12 }}>✅</div>
      <p style={{ color: 'rgb(52,211,153)', fontWeight: 700, fontSize: 15 }}>Đăng thành công!</p>
      <p style={{ color: 'rgba(125,211,252,0.5)', fontSize: 13, marginTop: 6 }}>Tác phẩm đang chờ admin duyệt</p>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div><label style={labelStyle}>Tiêu đề (tùy chọn)</label><input style={inputStyle} value={title} onChange={e => setTitle(e.target.value)} placeholder="Đặt tên cho tác phẩm..." /></div>
      <div><label style={labelStyle}>Mô tả (tùy chọn)</label><textarea style={{ ...inputStyle, resize: 'none' }} rows={3} value={desc} onChange={e => setDesc(e.target.value)} placeholder="Chia sẻ về tác phẩm..." /></div>
      <div>
        <label style={labelStyle}>Ảnh tác phẩm *</label>
        <label style={{ ...inputStyle, display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', color: 'rgba(125,211,252,0.6)' }}>
          <span>📁</span><span>{file ? file.name : 'Chọn ảnh từ máy...'}</span>
          <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
        </label>
        {preview && <img src={preview} alt="preview" style={{ marginTop: 10, maxHeight: 200, borderRadius: 10, objectFit: 'cover', width: '100%' }} />}
      </div>
      {error && <div style={{ color: 'rgb(248,113,113)', fontSize: 13, padding: '10px 14px', background: 'rgba(248,113,113,0.1)', borderRadius: 8, border: '1px solid rgba(248,113,113,0.3)' }}>{error}</div>}
      <button type="submit" disabled={loading} style={{ background: loading ? 'rgba(26,187,240,0.4)' : 'rgb(26,187,240)', border: 'none', borderRadius: 12, padding: '13px 24px', color: 'white', fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', cursor: loading ? 'not-allowed' : 'pointer', boxShadow: loading ? 'none' : '0 0 20px rgba(26,187,240,0.4)' }}>
        {loading ? 'Đang đăng...' : '📤 Đăng tác phẩm'}
      </button>
      <p style={{ color: 'rgba(125,211,252,0.4)', fontSize: 12, textAlign: 'center' }}>Tác phẩm sẽ được admin duyệt trước khi hiển thị công khai</p>
    </form>
  );
}

// ─── Page ───────────────────────────────────────────────────────────────────
export default function FanArtPage() {
  const { user }                    = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [fanarts, setFanarts]       = useState<FanArt[]>([]);
  const [loading, setLoading]       = useState(true);
  const [showForm, setShowForm]     = useState(false);
  const [modalFanart, setModalFanart] = useState<FanArt | null>(null);

  const fetchFanarts = useCallback(async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};
      const res  = await fetch(`${API_BASE}/api/fanarts`, { headers });
      const data = await res.json();
      setFanarts(data.success ? data.data : []);
    } catch { setFanarts([]); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchFanarts(); }, [fetchFanarts]);

  // Sync like state from card back to modal (and vice versa)
  const handleLikeSync = (id: number, liked: boolean, count: number) => {
    setFanarts(prev => prev.map(fa => fa.id === id ? { ...fa, is_liked: liked ? 1 : 0, like_count: count } : fa));
    setModalFanart(prev => prev && prev.id === id ? { ...prev, is_liked: liked ? 1 : 0, like_count: count } : prev);
  };

  const handleOpenModal = (fa: FanArt, liked: boolean, likeCount: number, commentCount: number) => {
    setModalFanart({ ...fa, is_liked: liked ? 1 : 0, like_count: likeCount, comment_count: commentCount });
  };

  return (
    <>
      <Header onMenuClick={() => setIsMenuOpen(true)} />
      {isMenuOpen && <NavigationMenu onClose={() => setIsMenuOpen(false)} />}
      {modalFanart && (
        <DetailModal
          fanart={modalFanart}
          user={user}
          onClose={() => setModalFanart(null)}
          onLikeSync={handleLikeSync}
        />
      )}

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
                  <span className="text-lg">🎨</span>
                  <span className="text-xs font-bold uppercase tracking-widest">Community Gallery</span>
                </div>
                <h1 className="mb-4" style={{ color: '#f0f8ff', fontSize: 'clamp(36px,6vw,64px)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.2, textShadow: '0 0 60px rgba(56,189,248,0.25)' }}>
                  Fan Art Gallery
                </h1>
                <p className="text-lg leading-relaxed px-4" style={{ color: 'rgba(125,211,252,0.65)', maxWidth: '42rem', margin: '0 auto 2rem' }}>
                  Khám phá những tác phẩm nghệ thuật tuyệt vời từ cộng đồng fan. Chia sẻ sáng tạo của bạn! 🎨✨
                </p>
                {user && (
                  <button onClick={() => setShowForm(v => !v)}
                    className="px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:scale-105"
                    style={{ background: 'linear-gradient(135deg,rgb(26,187,240),rgba(56,189,248,0.7))', color: 'rgb(12,26,46)', boxShadow: '0 10px 30px rgba(26,187,240,0.35)' }}>
                    {showForm ? '✕ Đóng' : '📤 Đăng Tác Phẩm'}
                  </button>
                )}
              </section>

              {/* ── Upload Form ── */}
              {showForm && user && (
                <section className="max-w-2xl mx-auto mb-12">
                  <div className="rounded-2xl p-8" style={{ background: 'rgba(15,39,68,0.7)', border: '1px solid rgba(56,189,248,0.15)', backdropFilter: 'blur(16px)' }}>
                    <h3 className="text-lg font-bold mb-6" style={{ color: 'rgb(244,244,237)' }}>Đăng Tác Phẩm Của Bạn</h3>
                    <UploadForm onSuccess={() => { setShowForm(false); fetchFanarts(); }} />
                  </div>
                </section>
              )}

              {/* ── Gallery Grid ── */}
              <section className="max-w-7xl mx-auto">
                {loading ? (
                  <div className="text-center py-24" style={{ color: 'rgba(125,211,252,0.5)', fontSize: 14 }}>Đang tải...</div>
                ) : fanarts.length === 0 ? (
                  <div className="text-center py-24">
                    <div style={{ fontSize: 48, marginBottom: 16 }}>🎨</div>
                    <p style={{ color: 'rgba(125,211,252,0.5)', fontSize: 16 }}>Chưa có tác phẩm nào</p>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '1.5rem' }}>
                    {fanarts.map(fa => (
                      <FanArtCard key={fa.id} fanart={fa} user={user} onOpen={handleOpenModal} />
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
