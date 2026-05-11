import { useState } from 'react';
import { useNavigate } from 'react-router';
import Particles from '../components/home/Particles.tsx';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

// ─── Types ─────────────────────────────────────────────────────────────────
type Mode = 'login' | 'register';

interface FieldError {
  [key: string]: string;
}

// ─── Input Component ───────────────────────────────────────────────────────
function Field({
  label, type = 'text', value, onChange, error, placeholder, autoComplete,
}: {
  label: string; type?: string; value: string;
  onChange: (v: string) => void; error?: string;
  placeholder?: string; autoComplete?: string;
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
        autoComplete={autoComplete}
        placeholder={placeholder}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          background: 'rgba(10,22,40,0.8)',
          border: `1px solid ${error ? '#f87171' : focused ? 'rgb(26,187,240)' : 'rgba(56,189,248,0.2)'}`,
          borderRadius: 10,
          padding: '12px 16px',
          color: 'rgb(244,244,237)',
          fontSize: 15,
          outline: 'none',
          transition: 'border-color 0.2s',
          boxShadow: focused ? '0 0 0 3px rgba(26,187,240,0.1)' : 'none',
          width: '100%',
          boxSizing: 'border-box',
        }}
      />
      {error && <span style={{ color: '#f87171', fontSize: 12 }}>{error}</span>}
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────
export default function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<FieldError>({});
  const [globalError, setGlobalError] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const validate = (): boolean => {
    const e: FieldError = {};
    if (!username.trim()) e.username = 'Vui lòng nhập tên đăng nhập';
    else if (username.length < 3) e.username = 'Tối thiểu 3 ký tự';
    else if (!/^[a-zA-Z0-9_]+$/.test(username)) e.username = 'Chỉ dùng chữ, số và dấu _';

    if (!password) e.password = 'Vui lòng nhập mật khẩu';
    else if (password.length < 6) e.password = 'Tối thiểu 6 ký tự';

    if (mode === 'register') {
      if (!confirmPassword) e.confirmPassword = 'Vui lòng xác nhận mật khẩu';
      else if (password !== confirmPassword) e.confirmPassword = 'Mật khẩu không khớp';
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGlobalError('');
    setSuccessMsg('');
    if (!validate()) return;

    setLoading(true);
    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const body: Record<string, string> = { username, password };
      if (mode === 'register' && fullName.trim()) body.full_name = fullName.trim();

      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();

      if (!data.success) {
        // Map server errors
        if (data.errors) {
          const mapped: FieldError = {};
          data.errors.forEach((err: { path: string; msg: string }) => {
            mapped[err.path] = err.msg;
          });
          setErrors(mapped);
        } else {
          setGlobalError(data.message || 'Đã có lỗi xảy ra');
        }
        return;
      }

      // Success
      localStorage.setItem('token', data.data.token);

      if (mode === 'register') {
        setSuccessMsg('Đăng ký thành công! Đang chuyển hướng...');
        setTimeout(() => navigate('/'), 1200);
      } else {
        navigate('/');
      }
    } catch {
      setGlobalError('Không thể kết nối đến server');
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (m: Mode) => {
    setMode(m);
    setErrors({});
    setGlobalError('');
    setSuccessMsg('');
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0c1a2e 0%, #0f2744 40%, #0a1628 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: '"Mona Sans Variable", Arial, sans-serif',
      }}
    >
      {/* Background effects */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(56,189,248,0.08) 0%, transparent 70%)' }} />
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', backgroundImage: 'linear-gradient(rgba(56,189,248,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.04) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      <Particles />

      {/* Card */}
      <div
        style={{
          position: 'relative', zIndex: 10,
          background: 'rgba(15,39,68,0.75)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(56,189,248,0.2)',
          borderRadius: 20,
          padding: '40px 40px 36px',
          width: '100%',
          maxWidth: 440,
          boxShadow: '0 25px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(56,189,248,0.05)',
        }}
      >
        {/* Logo / Brand */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <p style={{ color: 'rgba(125,211,252,0.6)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.3em', marginBottom: 8 }}>
            Orange Fanclub
          </p>
          <h1 style={{ color: 'rgb(26,187,240)', fontSize: 32, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-0.02em', textShadow: '0 0 24px rgba(26,187,240,0.5)', margin: 0 }}>
            {mode === 'login' ? 'Đăng nhập' : 'Đăng ký'}
          </h1>
        </div>

        {/* Tab switcher */}
        <div style={{ display: 'flex', background: 'rgba(10,22,40,0.6)', borderRadius: 10, padding: 4, marginBottom: 28, border: '1px solid rgba(56,189,248,0.1)' }}>
          {(['login', 'register'] as Mode[]).map(m => (
            <button
              key={m}
              onClick={() => switchMode(m)}
              style={{
                flex: 1, padding: '9px 0', borderRadius: 7, border: 'none', cursor: 'pointer',
                fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em',
                transition: 'all 0.2s',
                background: mode === m ? 'rgb(26,187,240)' : 'transparent',
                color: mode === m ? 'white' : 'rgba(125,211,252,0.5)',
                boxShadow: mode === m ? '0 0 16px rgba(26,187,240,0.4)' : 'none',
              }}
            >
              {m === 'login' ? 'Đăng nhập' : 'Đăng ký'}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {mode === 'register' && (
            <Field
              label="Họ và tên (tùy chọn)"
              value={fullName}
              onChange={setFullName}
              placeholder="Nguyễn Văn A"
              autoComplete="name"
              error={errors.full_name}
            />
          )}

          <Field
            label="Tên đăng nhập"
            value={username}
            onChange={setUsername}
            placeholder="vd: orange_fan"
            autoComplete="username"
            error={errors.username}
          />

          <Field
            label="Mật khẩu"
            type="password"
            value={password}
            onChange={setPassword}
            placeholder="Tối thiểu 6 ký tự"
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            error={errors.password}
          />

          {mode === 'register' && (
            <Field
              label="Xác nhận mật khẩu"
              type="password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              placeholder="Nhập lại mật khẩu"
              autoComplete="new-password"
              error={errors.confirmPassword}
            />
          )}

          {/* Global error */}
          {globalError && (
            <div style={{ background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.3)', borderRadius: 8, padding: '10px 14px', color: '#f87171', fontSize: 13 }}>
              {globalError}
            </div>
          )}

          {/* Success */}
          {successMsg && (
            <div style={{ background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.3)', borderRadius: 8, padding: '10px 14px', color: 'rgb(52,211,153)', fontSize: 13 }}>
              {successMsg}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: 4,
              padding: '14px 0',
              borderRadius: 10,
              border: 'none',
              background: loading ? 'rgba(26,187,240,0.5)' : 'rgb(26,187,240)',
              color: 'white',
              fontSize: 15,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: loading ? 'none' : '0 0 24px rgba(26,187,240,0.5)',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { if (!loading) (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 36px rgba(26,187,240,0.7)'; }}
            onMouseLeave={e => { if (!loading) (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 24px rgba(26,187,240,0.5)'; }}
          >
            {loading ? '...' : mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'}
          </button>
        </form>

        {/* Back to home */}
        <div style={{ textAlign: 'center', marginTop: 24 }}>
          <button
            onClick={() => navigate('/')}
            style={{ background: 'none', border: 'none', color: 'rgba(125,211,252,0.5)', fontSize: 13, cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: 3 }}
          >
            ← Về trang chủ
          </button>
        </div>
      </div>
    </div>
  );
}
