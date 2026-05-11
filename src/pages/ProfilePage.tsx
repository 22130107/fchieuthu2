import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../hooks/useAuth.ts';
import Header from '../components/home/Header.tsx';
import NavigationMenu from '../components/home/NavigationMenu.tsx';
import Particles from '../components/home/Particles.tsx';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

// ─── Types ─────────────────────────────────────────────────────────────────
interface UserStats {
  wishes_count: number;
  fanarts_count: number;
  letters_count: number;
}

interface AdminStats {
  total_users: number;
  pending_wishes: number;
  pending_fanarts: number;
  total_posts: number;
}

// ─── Helpers ───────────────────────────────────────────────────────────────
function authHeaders() {
  const token = localStorage.getItem('token');
  return { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
}

// ─── Section Card ──────────────────────────────────────────────────────────
function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      background: 'rgba(10,22,40,0.7)',
      border: '1px solid rgba(56,189,248,0.18)',
      borderRadius: 16,
      padding: '28px 32px',
      backdropFilter: 'blur(12px)',
      ...style,
    }}>
      {children}
    </div>
  );
}

// ─── Section Title ─────────────────────────────────────────────────────────
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{
      color: 'rgb(26,187,240)',
      fontSize: 13,
      fontWeight: 800,
      textTransform: 'uppercase',
      letterSpacing: '0.12em',
      marginBottom: 20,
      display: 'flex',
      alignItems: 'center',
      gap: 8,
    }}>
      {children}
    </h2>
  );
}

// ─── Input Field ───────────────────────────────────────────────────────────
function Field({
  label, type = 'text', value, onChange, placeholder, disabled,
}: {
  label: string; type?: string; value: string;
  onChange?: (v: string) => void; placeholder?: string; disabled?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <label style={{ color: 'rgba(125,211,252,0.8)', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        onChange={e => onChange?.(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          background: disabled ? 'rgba(10,22,40,0.4)' : 'rgba(10,22,40,0.8)',
          border: `1px solid ${focused ? 'rgb(26,187,240)' : 'rgba(56,189,248,0.2)'}`,
          borderRadius: 10,
          padding: '11px 16px',
          color: disabled ? 'rgba(244,244,237,0.4)' : 'rgb(244,244,237)',
          fontSize: 14,
          outline: 'none',
          transition: 'border-color 0.2s',
          boxShadow: focused ? '0 0 0 3px rgba(26,187,240,0.1)' : 'none',
          width: '100%',
          boxSizing: 'border-box',
          cursor: disabled ? 'not-allowed' : 'text',
        }}
      />
    </div>
  );
}

// ─── Stat Badge ────────────────────────────────────────────────────────────
function StatBadge({ label, value, accent }: { label: string; value: number | string; accent: string }) {
  return (
    <div style={{
      background: `rgba(${accent},0.08)`,
      border: `1px solid rgba(${accent},0.25)`,
      borderRadius: 12,
      padding: '16px 20px',
      textAlign: 'center',
      flex: 1,
      minWidth: 100,
    }}>
      <div style={{ color: `rgb(${accent})`, fontSize: 26, fontWeight: 800, lineHeight: 1 }}>{value}</div>
      <div style={{ color: 'rgba(244,244,237,0.5)', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 6 }}>{label}</div>
    </div>
  );
}

// ─── Admin Quick Link ──────────────────────────────────────────────────────
function AdminLink({ emoji, label, desc, href, accent }: { emoji: string; label: string; desc: string; href: string; accent: string }) {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={() => navigate(href)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? `rgba(${accent},0.12)` : `rgba(${accent},0.06)`,
        border: `1px solid rgba(${accent},${hovered ? '0.4' : '0.2'})`,
        borderRadius: 12,
        padding: '16px 18px',
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'all 0.2s',
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
      }}
    >
      <span style={{ fontSize: 22 }}>{emoji}</span>
      <span style={{ color: `rgb(${accent})`, fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</span>
      <span style={{ color: 'rgba(244,244,237,0.5)', fontSize: 12 }}>{desc}</span>
    </button>
  );
}

// ─── Change Password Section (collapsible) ────────────────────────────────
function ChangePasswordSection({
  currentPw, setCurrentPw, newPw, setNewPw, confirmPw, setConfirmPw,
  pwMsg, pwLoading, onSubmit,
}: {
  currentPw: string; setCurrentPw: (v: string) => void;
  newPw: string; setNewPw: (v: string) => void;
  confirmPw: string; setConfirmPw: (v: string) => void;
  pwMsg: { type: 'ok' | 'err'; text: string } | null;
  pwLoading: boolean; onSubmit: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Card>
      <button
        onClick={() => setOpen(o => !o)}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
      >
        <span style={{ color: 'rgb(26,187,240)', fontSize: 13, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', display: 'flex', alignItems: 'center', gap: 8 }}>
          🔒 Đổi mật khẩu
        </span>
        <span style={{ color: 'rgba(125,211,252,0.6)', fontSize: 18, transition: 'transform 0.2s', display: 'inline-block', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}>
          ▾
        </span>
      </button>

      {open && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 20 }}>
          <Field label="Mật khẩu hiện tại" type="password" value={currentPw} onChange={setCurrentPw} placeholder="••••••••" />
          <Field label="Mật khẩu mới" type="password" value={newPw} onChange={setNewPw} placeholder="Tối thiểu 6 ký tự" />
          <Field label="Xác nhận mật khẩu mới" type="password" value={confirmPw} onChange={setConfirmPw} placeholder="Nhập lại mật khẩu mới" />

          {pwMsg && (
            <div style={{ color: pwMsg.type === 'ok' ? 'rgb(52,211,153)' : 'rgb(248,113,113)', fontSize: 13, fontWeight: 600, padding: '10px 14px', background: pwMsg.type === 'ok' ? 'rgba(52,211,153,0.1)' : 'rgba(248,113,113,0.1)', borderRadius: 8, border: `1px solid ${pwMsg.type === 'ok' ? 'rgba(52,211,153,0.3)' : 'rgba(248,113,113,0.3)'}` }}>
              {pwMsg.text}
            </div>
          )}

          <button
            onClick={onSubmit}
            disabled={pwLoading}
            style={{ background: pwLoading ? 'rgba(167,139,250,0.3)' : 'rgba(167,139,250,0.15)', border: '1px solid rgba(167,139,250,0.4)', borderRadius: 10, padding: '12px 24px', color: 'rgb(167,139,250)', fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', cursor: pwLoading ? 'not-allowed' : 'pointer', transition: 'all 0.2s', alignSelf: 'flex-start' }}
            onMouseEnter={e => !pwLoading && (e.currentTarget.style.background = 'rgba(167,139,250,0.25)')}
            onMouseLeave={e => !pwLoading && (e.currentTarget.style.background = 'rgba(167,139,250,0.15)')}
          >
            {pwLoading ? 'Đang xử lý...' : 'Đổi mật khẩu'}
          </button>
        </div>
      )}
    </Card>
  );
}

// ─── Admin: Pending Wishes Panel ──────────────────────────────────────────
interface PendingWish {
  id: number; content: string; created_at: string;
  username: string; full_name: string | null; avatar_url: string | null;
}

function PendingWishesPanel({ onRefreshStats }: { onRefreshStats: () => void }) {
  const [open, setOpen]           = useState(false);
  const [items, setItems]         = useState<PendingWish[]>([]);
  const [loading, setLoading]     = useState(false);
  const [actioning, setActioning] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res  = await fetch(`${API_BASE}/api/wishes/admin/pending`, { headers: authHeaders() });
      const data = await res.json();
      setItems(data.success ? data.data : []);
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { if (open) load(); }, [open, load]);

  const act = async (id: number, action: 'approve' | 'reject') => {
    setActioning(id);
    await fetch(`${API_BASE}/api/wishes/${id}/${action}`, { method: 'POST', headers: authHeaders() });
    setItems(prev => prev.filter(w => w.id !== id));
    onRefreshStats();
    setActioning(null);
  };

  const timeAgo = (d: string) => {
    const m = Math.floor((Date.now() - new Date(d).getTime()) / 60000);
    if (m < 60) return `${m} phút trước`;
    if (m < 1440) return `${Math.floor(m/60)} giờ trước`;
    return `${Math.floor(m/1440)} ngày trước`;
  };

  return (
    <div style={{ borderTop: '1px solid rgba(26,187,240,0.12)', marginTop: 16, paddingTop: 16 }}>
      <button onClick={() => setOpen(v => !v)}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
        <span style={{ color: 'rgba(26,187,240,0.8)', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: 6 }}>
          💙 Duyệt lời chúc {items.length > 0 && !open && <span style={{ background: 'rgba(249,115,22,0.2)', border: '1px solid rgba(249,115,22,0.4)', color: 'rgb(249,115,22)', borderRadius: 10, padding: '1px 7px', fontSize: 10 }}>{items.length}</span>}
        </span>
        <span style={{ color: 'rgba(125,211,252,0.5)', fontSize: 16, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>▾</span>
      </button>

      {open && (
        <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {loading ? (
            <p style={{ color: 'rgba(125,211,252,0.4)', fontSize: 13, textAlign: 'center', padding: '16px 0' }}>Đang tải...</p>
          ) : items.length === 0 ? (
            <p style={{ color: 'rgba(125,211,252,0.35)', fontSize: 13, textAlign: 'center', padding: '16px 0' }}>✅ Không có lời chúc nào chờ duyệt</p>
          ) : items.map(w => (
            <div key={w.id} style={{ background: 'rgba(10,22,40,0.5)', border: '1px solid rgba(56,189,248,0.12)', borderRadius: 12, padding: '14px 16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(26,187,240,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgb(26,187,240)', fontSize: 12, fontWeight: 700, flexShrink: 0, overflow: 'hidden' }}>
                  {w.avatar_url ? <img src={w.avatar_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : (w.full_name || w.username).charAt(0).toUpperCase()}
                </div>
                <span style={{ color: 'rgb(244,244,237)', fontSize: 12, fontWeight: 700 }}>{w.full_name || w.username}</span>
                <span style={{ color: 'rgba(125,211,252,0.35)', fontSize: 11, marginLeft: 'auto' }}>{timeAgo(w.created_at)}</span>
              </div>
              <p style={{ color: 'rgba(244,244,237,0.75)', fontSize: 13, lineHeight: 1.5, margin: '0 0 12px', wordBreak: 'break-word' }}>{w.content}</p>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => act(w.id, 'approve')} disabled={actioning === w.id}
                  style={{ flex: 1, padding: '7px 0', borderRadius: 8, border: '1px solid rgba(52,211,153,0.4)', background: 'rgba(52,211,153,0.1)', color: 'rgb(52,211,153)', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                  ✓ Duyệt
                </button>
                <button onClick={() => act(w.id, 'reject')} disabled={actioning === w.id}
                  style={{ flex: 1, padding: '7px 0', borderRadius: 8, border: '1px solid rgba(248,113,113,0.4)', background: 'rgba(248,113,113,0.1)', color: 'rgb(248,113,113)', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                  ✕ Từ chối
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Admin: Pending FanArts Panel ─────────────────────────────────────────
interface PendingFanArt {
  id: number; title: string | null; description: string | null;
  image_url: string; created_at: string;
  username: string; full_name: string | null; avatar_url: string | null;
}

function PendingFanArtsPanel({ onRefreshStats }: { onRefreshStats: () => void }) {
  const [open, setOpen]           = useState(false);
  const [items, setItems]         = useState<PendingFanArt[]>([]);
  const [loading, setLoading]     = useState(false);
  const [actioning, setActioning] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res  = await fetch(`${API_BASE}/api/fanarts/admin/pending`, { headers: authHeaders() });
      const data = await res.json();
      setItems(data.success ? data.data : []);
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { if (open) load(); }, [open, load]);

  const act = async (id: number, action: 'approve' | 'reject') => {
    setActioning(id);
    await fetch(`${API_BASE}/api/fanarts/${id}/${action}`, { method: 'POST', headers: authHeaders() });
    setItems(prev => prev.filter(f => f.id !== id));
    onRefreshStats();
    setActioning(null);
  };

  const timeAgo = (d: string) => {
    const m = Math.floor((Date.now() - new Date(d).getTime()) / 60000);
    if (m < 60) return `${m} phút trước`;
    if (m < 1440) return `${Math.floor(m/60)} giờ trước`;
    return `${Math.floor(m/1440)} ngày trước`;
  };

  return (
    <div style={{ borderTop: '1px solid rgba(26,187,240,0.12)', marginTop: 16, paddingTop: 16 }}>
      <button onClick={() => setOpen(v => !v)}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
        <span style={{ color: 'rgba(244,114,182,0.8)', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: 6 }}>
          🎨 Duyệt fan art {items.length > 0 && !open && <span style={{ background: 'rgba(249,115,22,0.2)', border: '1px solid rgba(249,115,22,0.4)', color: 'rgb(249,115,22)', borderRadius: 10, padding: '1px 7px', fontSize: 10 }}>{items.length}</span>}
        </span>
        <span style={{ color: 'rgba(125,211,252,0.5)', fontSize: 16, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>▾</span>
      </button>

      {open && (
        <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {loading ? (
            <p style={{ color: 'rgba(125,211,252,0.4)', fontSize: 13, textAlign: 'center', padding: '16px 0' }}>Đang tải...</p>
          ) : items.length === 0 ? (
            <p style={{ color: 'rgba(125,211,252,0.35)', fontSize: 13, textAlign: 'center', padding: '16px 0' }}>✅ Không có fan art nào chờ duyệt</p>
          ) : items.map(f => (
            <div key={f.id} style={{ background: 'rgba(10,22,40,0.5)', border: '1px solid rgba(56,189,248,0.12)', borderRadius: 12, overflow: 'hidden' }}>
              {/* Image preview */}
              <div style={{ height: 160, overflow: 'hidden', position: 'relative' }}>
                <img src={f.image_url} alt={f.title ?? ''} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,22,40,0.8) 0%, transparent 60%)' }} />
              </div>
              <div style={{ padding: '12px 14px' }}>
                {f.title && <p style={{ color: 'rgb(244,244,237)', fontSize: 13, fontWeight: 700, margin: '0 0 4px' }}>{f.title}</p>}
                {f.description && <p style={{ color: 'rgba(125,211,252,0.55)', fontSize: 12, margin: '0 0 8px', lineHeight: 1.4 }}>{f.description}</p>}
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                  <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'rgba(244,114,182,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgb(244,114,182)', fontSize: 10, fontWeight: 700, flexShrink: 0, overflow: 'hidden' }}>
                    {f.avatar_url ? <img src={f.avatar_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : (f.full_name || f.username).charAt(0).toUpperCase()}
                  </div>
                  <span style={{ color: 'rgba(244,244,237,0.6)', fontSize: 11 }}>{f.full_name || f.username}</span>
                  <span style={{ color: 'rgba(125,211,252,0.3)', fontSize: 11, marginLeft: 'auto' }}>{timeAgo(f.created_at)}</span>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => act(f.id, 'approve')} disabled={actioning === f.id}
                    style={{ flex: 1, padding: '7px 0', borderRadius: 8, border: '1px solid rgba(52,211,153,0.4)', background: 'rgba(52,211,153,0.1)', color: 'rgb(52,211,153)', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                    ✓ Duyệt
                  </button>
                  <button onClick={() => act(f.id, 'reject')} disabled={actioning === f.id}
                    style={{ flex: 1, padding: '7px 0', borderRadius: 8, border: '1px solid rgba(248,113,113,0.4)', background: 'rgba(248,113,113,0.1)', color: 'rgb(248,113,113)', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                    ✕ Từ chối
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────
export default function ProfilePage() {
  const { user, loading, logout, setUserFromLogin } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Profile edit state
  const [fullName, setFullName] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [profileMsg, setProfileMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);

  // Password state
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [pwMsg, setPwMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [pwLoading, setPwLoading] = useState(false);

  // Stats
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [adminStats, setAdminStats] = useState<AdminStats | null>(null);

  // Avatar upload
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [avatarUploading, setAvatarUploading] = useState(false);

  // Redirect if not logged in
  useEffect(() => {
    if (!loading && !user) navigate('/auth');
  }, [loading, user, navigate]);

  // Populate form when user loads
  useEffect(() => {
    if (user) {
      setFullName(user.full_name ?? '');
      setAvatarUrl(user.avatar_url ?? '');
      fetchStats();
    }
  }, [user]);

  const fetchStats = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
      const headers = { Authorization: `Bearer ${token}` };

      const [wishRes, fanartRes, letterRes] = await Promise.allSettled([
        fetch(`${API_BASE}/api/wishes/my-wishes`,  { headers }),
        fetch(`${API_BASE}/api/fanarts/my-fanarts`, { headers }),
        fetch(`${API_BASE}/api/letters/sent`,       { headers }),
      ]);

      const stats: UserStats = { wishes_count: 0, fanarts_count: 0, letters_count: 0 };

      if (wishRes.status === 'fulfilled' && wishRes.value.ok) {
        const d = await wishRes.value.json();
        stats.wishes_count = Array.isArray(d.data) ? d.data.length : 0;
      }
      if (fanartRes.status === 'fulfilled' && fanartRes.value.ok) {
        const d = await fanartRes.value.json();
        stats.fanarts_count = Array.isArray(d.data) ? d.data.length : 0;
      }
      if (letterRes.status === 'fulfilled' && letterRes.value.ok) {
        const d = await letterRes.value.json();
        stats.letters_count = Array.isArray(d.data) ? d.data.length : 0;
      }

      setUserStats(stats);

      // Admin stats
      if (user?.role === 'admin') {
        const [pendingWishRes, pendingFanartRes] = await Promise.allSettled([
          fetch(`${API_BASE}/api/wishes/admin/pending`,  { headers }),
          fetch(`${API_BASE}/api/fanarts/admin/pending`, { headers }),
        ]);
        const aStats: AdminStats = { total_users: 0, pending_wishes: 0, pending_fanarts: 0, total_posts: 0 };

        if (pendingWishRes.status === 'fulfilled' && pendingWishRes.value.ok) {
          const d = await pendingWishRes.value.json();
          aStats.pending_wishes = Array.isArray(d.data) ? d.data.length : 0;
        }
        if (pendingFanartRes.status === 'fulfilled' && pendingFanartRes.value.ok) {
          const d = await pendingFanartRes.value.json();
          aStats.pending_fanarts = Array.isArray(d.data) ? d.data.length : 0;
        }
        setAdminStats(aStats);
      }
    } catch (_) { /* silent */ }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE}/api/upload`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = await res.json();
      if (data.success && data.url) {
        setAvatarUrl(data.url);
      } else {
        setProfileMsg({ type: 'err', text: 'Upload ảnh thất bại' });
      }
    } catch {
      setProfileMsg({ type: 'err', text: 'Lỗi kết nối khi upload ảnh' });
    } finally {
      setAvatarUploading(false);
    }
  };

  const handleSaveProfile = async () => {
    setProfileMsg(null);
    setProfileLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/profile`, {
        method: 'PUT',
        headers: authHeaders(),
        body: JSON.stringify({ full_name: fullName, avatar_url: avatarUrl }),
      });
      const data = await res.json();
      if (data.success) {
        setProfileMsg({ type: 'ok', text: 'Cập nhật thành công!' });
        // Refresh auth user
        const token = localStorage.getItem('token')!;
        setUserFromLogin(data.data, token);
      } else {
        setProfileMsg({ type: 'err', text: data.message ?? 'Cập nhật thất bại' });
      }
    } catch {
      setProfileMsg({ type: 'err', text: 'Lỗi kết nối' });
    } finally {
      setProfileLoading(false);
    }
  };

  const handleChangePassword = async () => {
    setPwMsg(null);
    if (!currentPw || !newPw || !confirmPw) {
      setPwMsg({ type: 'err', text: 'Vui lòng điền đầy đủ các trường' });
      return;
    }
    if (newPw.length < 6) {
      setPwMsg({ type: 'err', text: 'Mật khẩu mới tối thiểu 6 ký tự' });
      return;
    }
    if (newPw !== confirmPw) {
      setPwMsg({ type: 'err', text: 'Mật khẩu xác nhận không khớp' });
      return;
    }
    setPwLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/change-password`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ current_password: currentPw, new_password: newPw }),
      });
      const data = await res.json();
      if (data.success) {
        setPwMsg({ type: 'ok', text: 'Đổi mật khẩu thành công!' });
        setCurrentPw(''); setNewPw(''); setConfirmPw('');
      } else {
        setPwMsg({ type: 'err', text: data.message ?? 'Đổi mật khẩu thất bại' });
      }
    } catch {
      setPwMsg({ type: 'err', text: 'Lỗi kết nối' });
    } finally {
      setPwLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#0c1a2e 0%,#0f2744 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: 'rgb(26,187,240)', fontSize: 16, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Đang tải...</div>
      </div>
    );
  }

  if (!user) return null;

  const joinDate = new Date((user as any).created_at ?? Date.now()).toLocaleDateString('vi-VN', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#0c1a2e 0%,#0f2744 100%)', fontFamily: '"Mona Sans Variable", "Mona Sans", sans-serif', position: 'relative', overflowX: 'hidden' }}>
      <Particles />
      <Header onMenuClick={() => setIsMenuOpen(true)} />
      {isMenuOpen && <NavigationMenu onClose={() => setIsMenuOpen(false)} />}

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '120px 20px 60px', display: 'flex', flexDirection: 'column', gap: 24 }}>

        {/* ── Hero Banner ── */}
        <Card style={{ display: 'flex', alignItems: 'center', gap: 28, flexWrap: 'wrap' }}>
          {/* Avatar */}
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <div
              onClick={() => fileInputRef.current?.click()}
              style={{
                width: 90, height: 90, borderRadius: '50%',
                background: user.avatar_url ? 'transparent' : 'linear-gradient(135deg,rgba(26,187,240,0.3),rgba(56,189,248,0.1))',
                border: '2px solid rgba(26,187,240,0.5)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', overflow: 'hidden', position: 'relative',
                boxShadow: '0 0 20px rgba(26,187,240,0.3)',
              }}
              title="Nhấn để đổi ảnh đại diện"
            >
              {user.avatar_url ? (
                <img src={user.avatar_url} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <span style={{ fontSize: 36, userSelect: 'none' }}>
                  {user.username.charAt(0).toUpperCase()}
                </span>
              )}
              {avatarUploading && (
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ color: 'rgb(26,187,240)', fontSize: 11, fontWeight: 700 }}>...</span>
                </div>
              )}
            </div>
            <div style={{ position: 'absolute', bottom: 2, right: 2, background: 'rgb(26,187,240)', borderRadius: '50%', width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 11 }}
              onClick={() => fileInputRef.current?.click()}>
              ✏️
            </div>
            <input ref={fileInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleAvatarUpload} />
          </div>

          {/* Info */}
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <h1 style={{ color: 'rgb(244,244,237)', fontSize: 24, fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>
                {user.full_name || user.username}
              </h1>
              {user.role === 'admin' && (
                <span style={{ background: 'rgba(251,191,36,0.15)', border: '1px solid rgba(251,191,36,0.4)', color: 'rgb(251,191,36)', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '3px 10px', borderRadius: 20 }}>
                  👑 Admin
                </span>
              )}
              {user.role === 'user' && (
                <span style={{ background: 'rgba(26,187,240,0.1)', border: '1px solid rgba(26,187,240,0.3)', color: 'rgb(26,187,240)', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '3px 10px', borderRadius: 20 }}>
                  Fan
                </span>
              )}
            </div>
            <div style={{ color: 'rgba(244,244,237,0.5)', fontSize: 13, marginTop: 4 }}>@{user.username}</div>
            <div style={{ color: 'rgba(244,244,237,0.35)', fontSize: 12, marginTop: 4 }}>Tham gia từ {joinDate}</div>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: 'rgb(239,68,68)', borderRadius: 10, padding: '10px 20px', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', cursor: 'pointer', transition: 'all 0.2s', flexShrink: 0 }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.1)')}
          >
            Đăng xuất
          </button>
        </Card>

        {/* ── Stats ── */}
        {userStats && (
          <Card>
            <SectionTitle>📊 Hoạt động của bạn</SectionTitle>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <StatBadge label="Lời chúc" value={userStats.wishes_count} accent="26,187,240" />
              <StatBadge label="Fan Art" value={userStats.fanarts_count} accent="244,114,182" />
              <StatBadge label="Thư" value={userStats.letters_count} accent="52,211,153" />
            </div>
          </Card>
        )}

        {/* ── Admin Panel ── */}
        {user.role === 'admin' && (
          <Card style={{ border: '1px solid rgba(251,191,36,0.25)' }}>
            <SectionTitle>👑 Quản trị viên</SectionTitle>

            {adminStats && (
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}>
                <StatBadge label="Wish chờ duyệt" value={adminStats.pending_wishes} accent="249,115,22" />
                <StatBadge label="Fanart chờ duyệt" value={adminStats.pending_fanarts} accent="244,114,182" />
              </div>
            )}

            <button
              onClick={() => navigate('/admin')}
              style={{ width: '100%', background: 'linear-gradient(135deg,rgba(251,191,36,0.15),rgba(249,115,22,0.1))', border: '1px solid rgba(251,191,36,0.35)', borderRadius: 12, padding: '16px 20px', cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 14, transition: 'all 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'linear-gradient(135deg,rgba(251,191,36,0.25),rgba(249,115,22,0.15))')}
              onMouseLeave={e => (e.currentTarget.style.background = 'linear-gradient(135deg,rgba(251,191,36,0.15),rgba(249,115,22,0.1))')}
            >
              <span style={{ fontSize: 28 }}>👑</span>
              <div>
                <p style={{ color: 'rgb(251,191,36)', fontSize: 14, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', margin: 0 }}>Mở trang quản trị</p>
                <p style={{ color: 'rgba(244,244,237,0.5)', fontSize: 12, margin: 0, marginTop: 3 }}>Duyệt lời chúc, fan art và quản lý người dùng</p>
              </div>
              <span style={{ marginLeft: 'auto', color: 'rgba(251,191,36,0.6)', fontSize: 20 }}>→</span>
            </button>
          </Card>
        )}

        {/* ── Quick Links (user) ── */}
        {user.role === 'user' && (
          <Card>
            <SectionTitle>🔗 Truy cập nhanh</SectionTitle>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12 }}>
              <AdminLink emoji="💙" label="Lời chúc" desc="Gửi lời chúc" href="/wishes" accent="26,187,240" />
              <AdminLink emoji="🎨" label="Fan Art" desc="Xem gallery" href="/fanart" accent="244,114,182" />
              <AdminLink emoji="✉️" label="Thư" desc="Đọc thư" href="/letter" accent="52,211,153" />
            </div>
          </Card>
        )}

        {/* ── Edit Profile ── */}
        <Card>
          <SectionTitle>✏️ Chỉnh sửa hồ sơ</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Field label="Tên đăng nhập" value={user.username} disabled />
            <Field label="Họ và tên" value={fullName} onChange={setFullName} placeholder="Nhập họ và tên..." />
            <Field label="URL ảnh đại diện" value={avatarUrl} onChange={setAvatarUrl} placeholder="https://..." />

            {profileMsg && (
              <div style={{ color: profileMsg.type === 'ok' ? 'rgb(52,211,153)' : 'rgb(248,113,113)', fontSize: 13, fontWeight: 600, padding: '10px 14px', background: profileMsg.type === 'ok' ? 'rgba(52,211,153,0.1)' : 'rgba(248,113,113,0.1)', borderRadius: 8, border: `1px solid ${profileMsg.type === 'ok' ? 'rgba(52,211,153,0.3)' : 'rgba(248,113,113,0.3)'}` }}>
                {profileMsg.text}
              </div>
            )}

            <button
              onClick={handleSaveProfile}
              disabled={profileLoading}
              style={{ background: profileLoading ? 'rgba(26,187,240,0.3)' : 'rgb(26,187,240)', border: 'none', borderRadius: 10, padding: '12px 24px', color: 'white', fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', cursor: profileLoading ? 'not-allowed' : 'pointer', transition: 'all 0.2s', alignSelf: 'flex-start', boxShadow: profileLoading ? 'none' : '0 0 16px rgba(26,187,240,0.4)' }}
            >
              {profileLoading ? 'Đang lưu...' : 'Lưu thay đổi'}
            </button>
          </div>
        </Card>

        {/* ── Change Password ── */}
        <ChangePasswordSection
          currentPw={currentPw} setCurrentPw={setCurrentPw}
          newPw={newPw} setNewPw={setNewPw}
          confirmPw={confirmPw} setConfirmPw={setConfirmPw}
          pwMsg={pwMsg} pwLoading={pwLoading}
          onSubmit={handleChangePassword}
        />

      </div>
    </div>
  );
}
