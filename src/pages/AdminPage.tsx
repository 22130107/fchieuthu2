import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router';
import Header from '../components/home/Header.tsx';
import NavigationMenu from '../components/home/NavigationMenu.tsx';
import Particles from '../components/home/Particles.tsx';
import { useAuth } from '../hooks/useAuth.ts';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

function authHeaders(): Record<string, string> {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' };
}

function timeAgo(d: string) {
  const m = Math.floor((Date.now() - new Date(d).getTime()) / 60000);
  if (m < 1) return 'Vừa xong';
  if (m < 60) return `${m} phút trước`;
  if (m < 1440) return `${Math.floor(m / 60)} giờ trước`;
  return `${Math.floor(m / 1440)} ngày trước`;
}

// ─── Types ─────────────────────────────────────────────────────────────────
interface PendingWish {
  id: number; content: string; created_at: string;
  username: string; full_name: string | null; avatar_url: string | null;
}
interface PendingFanArt {
  id: number; title: string | null; description: string | null;
  image_url: string; created_at: string;
  username: string; full_name: string | null; avatar_url: string | null;
}
interface UserRow {
  id: number; username: string; full_name: string | null;
  avatar_url: string | null; role: 'user' | 'admin'; created_at: string;
}

// ─── Shared UI ─────────────────────────────────────────────────────────────
function Avatar({ url, name, size = 32 }: { url: string | null; name: string; size?: number }) {
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, background: 'rgba(26,187,240,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgb(26,187,240)', fontSize: size * 0.4, fontWeight: 700 }}>
      {url ? <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : name.charAt(0).toUpperCase()}
    </div>
  );
}

function TabBtn({ active, onClick, children, badge }: { active: boolean; onClick: () => void; children: React.ReactNode; badge?: number }) {
  return (
    <button onClick={onClick} style={{ padding: '10px 20px', borderRadius: 10, fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', cursor: 'pointer', transition: 'all 0.2s', background: active ? 'rgb(26,187,240)' : 'rgba(26,187,240,0.08)', border: `1px solid ${active ? 'rgb(26,187,240)' : 'rgba(26,187,240,0.25)'}`, color: active ? 'white' : 'rgb(26,187,240)', display: 'flex', alignItems: 'center', gap: 7, position: 'relative' }}>
      {children}
      {badge != null && badge > 0 && (
        <span style={{ background: 'rgb(249,115,22)', color: 'white', borderRadius: 10, padding: '1px 7px', fontSize: 11, fontWeight: 800 }}>{badge}</span>
      )}
    </button>
  );
}

function ActionBtn({ label, color, onClick, disabled }: { label: string; color: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{ flex: 1, padding: '8px 0', borderRadius: 8, border: `1px solid rgba(${color},0.4)`, background: `rgba(${color},0.1)`, color: `rgb(${color})`, fontSize: 12, fontWeight: 700, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1, transition: 'all 0.15s' }}
      onMouseEnter={e => !disabled && (e.currentTarget.style.background = `rgba(${color},0.2)`)}
      onMouseLeave={e => !disabled && (e.currentTarget.style.background = `rgba(${color},0.1)`)}>
      {label}
    </button>
  );
}

// ─── Wishes Tab ─────────────────────────────────────────────────────────────
function WishesTab() {
  const [items, setItems]         = useState<PendingWish[]>([]);
  const [loading, setLoading]     = useState(true);
  const [actioning, setActioning] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res  = await fetch(`${API_BASE}/api/wishes/admin/pending`, { headers: authHeaders() });
      const data = await res.json();
      setItems(data.success ? data.data : []);
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const act = async (id: number, action: 'approve' | 'reject') => {
    setActioning(id);
    const res = await fetch(`${API_BASE}/api/wishes/${id}/${action}`, { method: 'POST', headers: authHeaders() });
    const data = await res.json();
    if (data.success) {
      setItems(prev => prev.filter(w => w.id !== id));
    }
    setActioning(null);
  };

  if (loading) return <div style={{ textAlign: 'center', padding: 40, color: 'rgba(125,211,252,0.4)' }}>Đang tải...</div>;
  if (items.length === 0) return (
    <div style={{ textAlign: 'center', padding: 60 }}>
      <div style={{ fontSize: 40, marginBottom: 12 }}>✅</div>
      <p style={{ color: 'rgba(125,211,252,0.45)', fontSize: 15 }}>Không có lời chúc nào chờ duyệt</p>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {items.map(w => (
        <div key={w.id} style={{ background: 'rgba(10,22,40,0.6)', border: '1px solid rgba(56,189,248,0.12)', borderRadius: 14, padding: '16px 18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <Avatar url={w.avatar_url} name={w.full_name || w.username} size={34} />
            <div>
              <p style={{ color: 'rgb(244,244,237)', fontSize: 13, fontWeight: 700, margin: 0 }}>{w.full_name || w.username}</p>
              <p style={{ color: 'rgba(125,211,252,0.4)', fontSize: 11, margin: 0 }}>@{w.username} · {timeAgo(w.created_at)}</p>
            </div>
          </div>
          <p style={{ color: 'rgba(244,244,237,0.8)', fontSize: 14, lineHeight: 1.6, margin: '0 0 14px', wordBreak: 'break-word', background: 'rgba(26,187,240,0.04)', borderRadius: 8, padding: '10px 12px', borderLeft: '3px solid rgba(26,187,240,0.3)' }}>
            {w.content}
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            <ActionBtn label="✓ Duyệt" color="52,211,153" onClick={() => act(w.id, 'approve')} disabled={actioning === w.id} />
            <ActionBtn label="✕ Từ chối" color="248,113,113" onClick={() => act(w.id, 'reject')} disabled={actioning === w.id} />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── FanArt Tab ─────────────────────────────────────────────────────────────
function FanArtTab() {
  const [items, setItems]         = useState<PendingFanArt[]>([]);
  const [loading, setLoading]     = useState(true);
  const [actioning, setActioning] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res  = await fetch(`${API_BASE}/api/fanarts/admin/pending`, { headers: authHeaders() });
      const data = await res.json();
      setItems(data.success ? data.data : []);
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const act = async (id: number, action: 'approve' | 'reject') => {
    setActioning(id);
    const res = await fetch(`${API_BASE}/api/fanarts/${id}/${action}`, { method: 'POST', headers: authHeaders() });
    const data = await res.json();
    if (data.success) {
      setItems(prev => prev.filter(f => f.id !== id));
    }
    setActioning(null);
  };

  if (loading) return <div style={{ textAlign: 'center', padding: 40, color: 'rgba(125,211,252,0.4)' }}>Đang tải...</div>;
  if (items.length === 0) return (
    <div style={{ textAlign: 'center', padding: 60 }}>
      <div style={{ fontSize: 40, marginBottom: 12 }}>✅</div>
      <p style={{ color: 'rgba(125,211,252,0.45)', fontSize: 15 }}>Không có fan art nào chờ duyệt</p>
    </div>
  );

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
      {items.map(f => (
        <div key={f.id} style={{ background: 'rgba(10,22,40,0.6)', border: '1px solid rgba(56,189,248,0.12)', borderRadius: 14, overflow: 'hidden' }}>
          <div style={{ height: 200, overflow: 'hidden', position: 'relative' }}>
            <img src={f.image_url} alt={f.title ?? ''} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,22,40,0.85) 0%, transparent 55%)' }} />
            {f.title && <p style={{ position: 'absolute', bottom: 10, left: 12, right: 12, color: 'rgb(244,244,237)', fontSize: 14, fontWeight: 700, margin: 0 }}>{f.title}</p>}
          </div>
          <div style={{ padding: '12px 14px' }}>
            {f.description && <p style={{ color: 'rgba(125,211,252,0.6)', fontSize: 12, margin: '0 0 10px', lineHeight: 1.5 }}>{f.description}</p>}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Avatar url={f.avatar_url} name={f.full_name || f.username} size={26} />
              <span style={{ color: 'rgba(244,244,237,0.7)', fontSize: 12 }}>{f.full_name || f.username}</span>
              <span style={{ color: 'rgba(125,211,252,0.3)', fontSize: 11, marginLeft: 'auto' }}>{timeAgo(f.created_at)}</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <ActionBtn label="✓ Duyệt" color="52,211,153" onClick={() => act(f.id, 'approve')} disabled={actioning === f.id} />
              <ActionBtn label="✕ Từ chối" color="248,113,113" onClick={() => act(f.id, 'reject')} disabled={actioning === f.id} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Users Tab ──────────────────────────────────────────────────────────────
function UsersTab() {
  const [users, setUsers]     = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState('');

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        // Lấy từ endpoint profile — dùng query all users nếu có, fallback lấy danh sách wishes để extract users
        const res  = await fetch(`${API_BASE}/api/wishes`, { headers: authHeaders() });
        const data = await res.json();
        // Extract unique users từ wishes
        if (data.success) {
          const map = new Map<number, UserRow>();
          data.data.forEach((w: any) => {
            if (!map.has(w.user_id)) {
              map.set(w.user_id, { id: w.user_id, username: w.username, full_name: w.full_name, avatar_url: w.avatar_url, role: 'user', created_at: w.created_at });
            }
          });
          setUsers(Array.from(map.values()));
        }
      } finally { setLoading(false); }
    })();
  }, []);

  const filtered = users.filter(u =>
    u.username.toLowerCase().includes(search.toLowerCase()) ||
    (u.full_name ?? '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        value={search} onChange={e => setSearch(e.target.value)}
        placeholder="Tìm kiếm theo tên hoặc username..."
        style={{ width: '100%', boxSizing: 'border-box', background: 'rgba(10,22,40,0.6)', border: '1px solid rgba(56,189,248,0.2)', borderRadius: 10, padding: '10px 16px', color: 'rgb(244,244,237)', fontSize: 14, outline: 'none', marginBottom: 16 }}
      />
      {loading ? (
        <div style={{ textAlign: 'center', padding: 40, color: 'rgba(125,211,252,0.4)' }}>Đang tải...</div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 40, color: 'rgba(125,211,252,0.4)' }}>Không tìm thấy</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map(u => (
            <div key={u.id} style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(10,22,40,0.5)', border: '1px solid rgba(56,189,248,0.1)', borderRadius: 12, padding: '12px 16px' }}>
              <Avatar url={u.avatar_url} name={u.full_name || u.username} size={38} />
              <div style={{ flex: 1 }}>
                <p style={{ color: 'rgb(244,244,237)', fontSize: 14, fontWeight: 700, margin: 0 }}>{u.full_name || u.username}</p>
                <p style={{ color: 'rgba(125,211,252,0.45)', fontSize: 12, margin: 0 }}>@{u.username}</p>
              </div>
              <span style={{ background: u.role === 'admin' ? 'rgba(251,191,36,0.15)' : 'rgba(26,187,240,0.1)', border: `1px solid ${u.role === 'admin' ? 'rgba(251,191,36,0.4)' : 'rgba(26,187,240,0.3)'}`, color: u.role === 'admin' ? 'rgb(251,191,36)' : 'rgb(26,187,240)', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 20, textTransform: 'uppercase' }}>
                {u.role === 'admin' ? '👑 Admin' : 'Fan'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Page ───────────────────────────────────────────────────────────────────
type Tab = 'wishes' | 'fanart' | 'users';

export default function AdminPage() {
  const { user, loading } = useAuth();
  const navigate          = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [tab, setTab]     = useState<Tab>('wishes');
  const [pendingWishes, setPendingWishes]   = useState(0);
  const [pendingFanarts, setPendingFanarts] = useState(0);

  // Redirect non-admin
  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) navigate('/');
  }, [loading, user, navigate]);

  // Load badge counts
  useEffect(() => {
    if (!user || user.role !== 'admin') return;
    const h = { Authorization: `Bearer ${localStorage.getItem('token')}` };
    Promise.allSettled([
      fetch(`${API_BASE}/api/wishes/admin/pending`,  { headers: h }),
      fetch(`${API_BASE}/api/fanarts/admin/pending`, { headers: h }),
    ]).then(async ([wr, fr]) => {
      if (wr.status === 'fulfilled' && wr.value.ok) {
        const d = await wr.value.json();
        setPendingWishes(Array.isArray(d.data) ? d.data.length : 0);
      }
      if (fr.status === 'fulfilled' && fr.value.ok) {
        const d = await fr.value.json();
        setPendingFanarts(Array.isArray(d.data) ? d.data.length : 0);
      }
    });
  }, [user]);

  if (loading || !user) return null;

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#0c1a2e 0%,#0f2744 100%)', fontFamily: '"Mona Sans Variable","Mona Sans",sans-serif', position: 'relative' }}>
      <Particles />
      <Header onMenuClick={() => setIsMenuOpen(true)} />
      {isMenuOpen && <NavigationMenu onClose={() => setIsMenuOpen(false)} />}

      <div style={{ maxWidth: 960, margin: '0 auto', padding: '110px 20px 60px' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
          <span style={{ fontSize: 28 }}>👑</span>
          <div>
            <h1 style={{ color: 'rgb(251,191,36)', fontSize: 22, fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>Trang Quản Trị</h1>
            <p style={{ color: 'rgba(125,211,252,0.45)', fontSize: 13, margin: 0 }}>Duyệt nội dung và quản lý người dùng</p>
          </div>
          <button onClick={() => navigate('/profile')}
            style={{ marginLeft: 'auto', background: 'rgba(26,187,240,0.1)', border: '1px solid rgba(26,187,240,0.3)', borderRadius: 10, padding: '8px 16px', color: 'rgb(26,187,240)', fontSize: 12, fontWeight: 700, cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            ← Profile
          </button>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
          <TabBtn active={tab === 'wishes'} onClick={() => setTab('wishes')} badge={pendingWishes}>
            💙 Lời chúc
          </TabBtn>
          <TabBtn active={tab === 'fanart'} onClick={() => setTab('fanart')} badge={pendingFanarts}>
            🎨 Fan Art
          </TabBtn>
          <TabBtn active={tab === 'users'} onClick={() => setTab('users')}>
            👥 Người dùng
          </TabBtn>
        </div>

        {/* Content */}
        <div style={{ background: 'rgba(10,22,40,0.7)', border: '1px solid rgba(56,189,248,0.15)', borderRadius: 16, padding: '24px', backdropFilter: 'blur(12px)', minHeight: 300 }}>
          {tab === 'wishes' && <WishesTab />}
          {tab === 'fanart' && <FanArtTab />}
          {tab === 'users'  && <UsersTab />}
        </div>

      </div>
    </div>
  );
}
