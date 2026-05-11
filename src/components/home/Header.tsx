import { Link, useNavigate } from 'react-router';
import { useAuth } from '../../hooks/useAuth.ts';

interface HeaderProps {
  onMenuClick?: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const BRAND_NAME = 'ORANGE';
  const CONTACT_HREF = 'mailto:business@landonorris.com';
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="items-center flex justify-between pointer-events-none fixed left-[0%] top-[0%] right-[0%] z-[120]">
      <div className="items-center flex justify-between pointer-events-none relative w-full left-[0%] top-[0%] right-[0%] px-4 md:p-[22.2222px] z-[50]">

        {/* Brand Name */}
        <Link to="/" className="block max-w-full origin-[0px_0px] pointer-events-auto">
          <div className="h-[44px] md:h-[66.6667px] flex items-center">
            <span
              className="font-extrabold uppercase tracking-[-0.04em] text-[22px] md:text-[32px] leading-none"
              style={{
                fontVariationSettings: '"wdth" 86, "wght" 850',
                color: 'rgb(26,187,240)',
                textShadow: '0 0 20px rgba(26,187,240,0.8), 0 0 40px rgba(26,187,240,0.4)',
              }}
            >
              {BRAND_NAME}
            </span>
          </div>
        </Link>

        {/* Right buttons */}
        <div className="items-start flex justify-start origin-[100%_0px] gap-[8px] md:gap-[11.1111px]">
          {/* User button */}
          {user ? (
            <div className="flex items-center gap-2 pointer-events-auto">
              <Link
                to="/profile"
                className="h-[44px] md:h-[66.6667px] px-3 md:px-4 rounded-[0.6rem] flex items-center transition-all duration-300"
                style={{ background: 'rgba(26,187,240,0.1)', border: '1px solid rgba(26,187,240,0.4)', color: 'rgb(26,187,240)', fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', textDecoration: 'none', textShadow: '0 0 10px rgba(26,187,240,0.5)', gap: 6 }}
              >
                {user.role === 'admin' && <span style={{ color: 'rgba(251,191,36,0.9)' }}>👑</span>}
                {user.username}
              </Link>
              <button
                onClick={() => { logout(); navigate('/'); }}
                className="h-[44px] md:h-[66.6667px] px-3 md:px-4 rounded-[0.6rem] transition-all duration-300"
                style={{ background: 'rgba(26,187,240,0.1)', border: '1px solid rgba(26,187,240,0.4)', color: 'rgb(26,187,240)', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', cursor: 'pointer' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(26,187,240,0.2)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'rgba(26,187,240,0.1)')}
              >
                Đăng xuất
              </button>
            </div>
          ) : (
            <button
              onClick={() => navigate('/auth')}
              className="h-[44px] md:h-[66.6667px] px-3 md:px-4 rounded-[0.6rem] pointer-events-auto transition-all duration-300"
              style={{ background: 'rgba(26,187,240,0.1)', border: '1px solid rgba(26,187,240,0.4)', color: 'rgb(26,187,240)', fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', cursor: 'pointer' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(26,187,240,0.2)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'rgba(26,187,240,0.1)')}
            >
              Đăng nhập
            </button>
          )}

          {/* Contact Button */}
          <a
            href={CONTACT_HREF}
            className="items-center border flex justify-center max-w-full h-[44px] md:h-[66.6667px] px-3 md:pr-[17.7778px] md:pl-[17.7778px] shrink-[0] rounded-[0.6rem] pointer-events-auto transition-all duration-300"
            style={{
              background: 'rgb(26,187,240)',
              border: '1px solid rgb(26,187,240)',
              color: 'white',
              boxShadow: '0 0 20px rgba(26,187,240,0.7), 0 0 40px rgba(26,187,240,0.3)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = 'rgb(14,165,233)';
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 30px rgba(26,187,240,0.9), 0 0 60px rgba(26,187,240,0.5)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = 'rgb(26,187,240)';
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 20px rgba(26,187,240,0.7), 0 0 40px rgba(26,187,240,0.3)';
            }}
          >
            <div className="items-center flex justify-center gap-[6px] md:gap-[11.1111px]">
              <div className="items-center aspect-square flex justify-center relative w-[18px] md:w-[21.3333px]">
                <div className="flex h-[18px] md:h-[21.3333px]">
                  <div className="fill-none size-full overflow-hidden align-middle">
                    <img
                      src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F7aa88c4c8cbe1d77e2c8e70bb0b1d05885d12b9f.svg?generation=1777189216780603&alt=media"
                      className="block size-full"
                      alt="Contact icon"
                      style={{ filter: 'brightness(0) invert(1)' }}
                    />
                  </div>
                </div>
              </div>
              <div className="overflow-clip hidden sm:block">
                <div
                  aria-label="Contact"
                  className="font-extrabold uppercase whitespace-pre-line text-[16px] md:text-[22.2222px] leading-[22.2222px]"
                  style={{ fontVariationSettings: '"wdth" 86' }}
                >
                  CONTACT
                </div>
              </div>
            </div>
          </a>

          {/* Hamburger Button */}
          <button
            aria-label="Open navigation menu"
            role="button"
            onClick={onMenuClick}
            className="overflow-hidden rounded-[0.822225rem] pointer-events-auto transition-all duration-300 w-[44px] h-[44px] md:w-[66.6667px] md:h-[66.6667px]"
            style={{
              padding: 0,
              background: 'rgb(26,187,240)',
              border: '1px solid rgb(26,187,240)',
              boxShadow: '0 0 20px rgba(26,187,240,0.7), 0 0 40px rgba(26,187,240,0.3)',
              appearance: 'button',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgb(14,165,233)';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 30px rgba(26,187,240,0.9), 0 0 60px rgba(26,187,240,0.5)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgb(26,187,240)';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 20px rgba(26,187,240,0.7), 0 0 40px rgba(26,187,240,0.3)';
            }}
          >
            <img
              src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F0a43ca43e095fa685f8c2ecf8c6c7f5b9b94cdf1.png?generation=1776330603767040&alt=media"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'brightness(0) invert(1)',
                display: 'block',
              }}
              alt="Menu"
            />
          </button>
        </div>

      </div>
    </div>
  );
}
