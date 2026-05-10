import { useState } from 'react';
import Header from '../components/home/Header.tsx';
import NavigationMenu from '../components/home/NavigationMenu.tsx';
import SmoothScroll from '../components/home/SmoothScroll.tsx';
import Particles from '../components/home/Particles.tsx';

// ─── Constants ────────────────────────────────────────────────────────────────
const ACCENT = 'rgb(26,187,240)';
const ACCENT_DIM = 'rgba(56,189,248,0.25)';
const CARD_BG = 'rgba(15,39,68,0.7)';
const CARD_BORDER = '1px solid rgba(56,189,248,0.12)';
const TEXT_PRIMARY = 'rgb(244,244,237)';
const TEXT_MUTED = 'rgba(125,211,252,0.65)';
const TEXT_FAINT = 'rgba(125,211,252,0.4)';

// Artist Spotify ID
const ARTIST_ID = '5lAfakPZgxFKgiJD6xAF1G';

// Featured Album
const FEATURED_ALBUM = {
  spotifyId: '3FXmnzil3rPamc7vPHolC8',
  date: 'Latest Release • 2026',
  title: 'Tự Tin Là Chính Em',
  description: 'A conceptual journey through airy soundscapes and structured rhythms. Designed to inspire focus and lateral thinking in modern creative spaces.',
  imageUrl: '/orange.jpg',
  tracks: [
    { num: '01', title: 'KHÔNG ĐAU NỬA RỒI', duration: '4:51', spotifyId: '1uiqiUzPn2EJpvHDy84PEZ' },
    { num: '02', title: 'Khi Em Lớn', duration: '3:48', spotifyId: '3J06iY9IRWKr1H0zIxrUby' },
    { num: '03', title: 'Gặp Lại Năm Ta 60', duration: '5:33', spotifyId: '1fOSBywXpgRRSHg7F3tSPb' },
    { num: '04', title: 'NGÁO NGƠ', duration: '4:12', spotifyId: '0BX2eDMZJrGzApf4ZGXrFi' },
    { num: '05', title: 'CỨ ĐỔ TẠI CƠN MƯA', duration: '4:14', spotifyId: '0SNgVYcHY0UPil9YGmwU5k' },
    { num: '06', title: 'Cháy Máy', duration: '3:25', spotifyId: '4OB79xpqPDv1U2O8zbBNvX' },
    { num: '07', title: 'Lội Ngược Dòng', duration: '3:42', spotifyId: '5k1fqShYVOdPHIq0RBKwrN' },
    { num: '08', title: 'Ghét mà Ghiền', duration: '3:58', spotifyId: '4NR4XwbFsfGiQAXdgDTlgb' },
    { num: '09', title: 'Tự Tin Là Chính Em', duration: '3:12', spotifyId: '6VMSsdbN7bx3Mm5guohGxv' },
  ],
};

// ─── Data ─────────────────────────────────────────────────────────────────────
interface SpotifyItem {
  id: number;
  type: 'album' | 'track';
  spotifyId: string;
  title: string;
  description?: string;
}

// Top 5 bài hát phổ biến
const POPULAR_TRACKS: SpotifyItem[] = [
  { id: 101, type: 'track', spotifyId: '5Ej0Aq0Hy0Ks0Ks0Ks0Ks0', title: 'KHÔNG ĐAU NỬA RỒI' },
  { id: 102, type: 'track', spotifyId: '37326566', title: 'Khi Em Lớn' },
  { id: 103, type: 'track', spotifyId: '11356743', title: 'Gặp Lại Năm Ta 60' },
  { id: 104, type: 'track', spotifyId: '27054326', title: 'NGÁO NGƠ (feat. HIEUTHUHAI, ERIK, ANH TÚ)' },
  { id: 105, type: 'track', spotifyId: '5975758', title: 'CỨ ĐỔ TẠI CƠN MƯA' },
];

// Danh sách các album và track từ Spotify
// Bạn có thể lấy ID từ URL Spotify: https://open.spotify.com/album/[ALBUM_ID]
const SPOTIFY_ITEMS: SpotifyItem[] = [
  // Albums
  { 
    id: 1, 
    type: 'album', 
    spotifyId: '3FXmnzil3rPamc7vPHolC8', 
    title: 'Tự Tin Là Chính Em',
    description: 'Latest Release • 2026'
  },
  { 
    id: 2, 
    type: 'album', 
    spotifyId: '4MZmDBPou8FeFvUpgd2vF4', 
    title: "CAM'ON",
    description: 'Album • 2024'
  },
  { 
    id: 3, 
    type: 'album', 
    spotifyId: '7101Xyt28mYMKEBkT8WqNR', 
    title: 'Khi Em Lớn',
    description: 'Album • 2021'
  },
  { 
    id: 4, 
    type: 'album', 
    spotifyId: '0G50JaQs8hBMIop058OTlo', 
    title: 'Nơi Pháo Hoa Rực Rỡ (ft. Cẩm Vân)',
    description: 'Đi Để Trở Về 8 • 2024'
  },
  { 
    id: 5, 
    type: 'album', 
    spotifyId: '4ber1UyeW33OXRWj4FQiah', 
    title: 'Em Hát Ai Nghe',
    description: 'Album • 2021'
  },
  { 
    id: 6, 
    type: 'album', 
    spotifyId: '6toYu58FzG7NsNkU5ANJvW', 
    title: 'Tự Sự',
    description: 'Original Soundtrack from "Qua Bển Làm Chi" • 2022'
  },
  // Singles
  { 
    id: 7, 
    type: 'album', 
    spotifyId: '6pYrjapBwv51Mv5lNKdrOn', 
    title: 'Cháy Máy',
    description: 'Single • 2025'
  },
  { 
    id: 8, 
    type: 'album', 
    spotifyId: '4KUltysecyQTzFZo8lY7Sj', 
    title: 'CỨ ĐỔ TẠI CƠN MƯA (Solo & Piano)',
    description: 'Single • 2025'
  },
  { 
    id: 9, 
    type: 'album', 
    spotifyId: '4yuIwuhNl8eMCSZWm9nYb3', 
    title: 'Lội Ngược Dòng',
    description: 'Single • 2025'
  },
  { 
    id: 10, 
    type: 'album', 
    spotifyId: '5lulni68uoRSlwWAiBnuxA', 
    title: 'Chỉ cần bên anh (Will you marry me?)',
    description: 'Single • 2025'
  },
  { 
    id: 11, 
    type: 'album', 
    spotifyId: '7hsIXMqsh5OcKcfQD24BMc', 
    title: 'Ghét mà Ghiền',
    description: 'Single • 2025'
  },
  { 
    id: 12, 
    type: 'album', 
    spotifyId: '7g3l4KgWiZ3sm2HGG7o0Vy', 
    title: 'Một Nơi Bé Nhỏ Nào Đó',
    description: 'Tet 2025 Movie "Bộ Tứ Báo Thủ" OST • 2025'
  },
];

// ─── TrackRow Component ───────────────────────────────────────────────────────
function TrackRow({ 
  num, 
  title, 
  duration, 
  spotifyId, 
  isPlaying, 
  onPlay 
}: { 
  num: string; 
  title: string; 
  duration: string; 
  spotifyId?: string; 
  isPlaying: boolean;
  onPlay?: () => void 
}) {
  const [hovered, setHovered] = useState(false);
  
  return (
    <>
      <li
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={onPlay}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          padding: '10px 0',
          borderBottom: isPlaying ? 'none' : '1px solid rgba(56,189,248,0.06)',
          cursor: 'pointer',
          transition: 'background 0.2s',
          background: isPlaying ? 'rgba(56,189,248,0.05)' : 'transparent',
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: isPlaying || hovered ? ACCENT : 'rgba(125,211,252,0.3)',
            flexShrink: 0,
            transition: 'background 0.3s ease',
          }}
        />
        <span style={{ color: TEXT_FAINT, fontSize: 13, width: 28, flexShrink: 0 }}>{num}</span>
        <span
          style={{
            color: isPlaying || hovered ? ACCENT : TEXT_PRIMARY,
            fontSize: 15,
            flex: 1,
            transition: 'color 0.3s ease',
          }}
        >
          {title}
        </span>
        <span style={{ color: TEXT_FAINT, fontSize: 13 }}>{duration}</span>
      </li>
      
      {/* Spotify Player - hiển thị ngay dưới bài hát đang phát */}
      {isPlaying && spotifyId && (
        <li style={{ 
          padding: '16px 0', 
          borderBottom: '1px solid rgba(56,189,248,0.06)',
          listStyle: 'none'
        }}>
          <iframe
            style={{ borderRadius: 12 }}
            src={`https://open.spotify.com/embed/track/${spotifyId}?utm_source=generator&theme=0`}
            width="100%"
            height="152"
            frameBorder="0"
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          />
        </li>
      )}
    </>
  );
}

// ─── SpotifyEmbed Component ───────────────────────────────────────────────────
function SpotifyEmbed({ item }: { item: SpotifyItem }) {
  const embedUrl = item.type === 'album' 
    ? `https://open.spotify.com/embed/album/${item.spotifyId}?utm_source=generator&theme=0`
    : `https://open.spotify.com/embed/track/${item.spotifyId}?utm_source=generator&theme=0`;

  return (
    <div
      style={{
        background: CARD_BG,
        border: CARD_BORDER,
        backdropFilter: 'blur(16px)',
        borderRadius: 16,
        padding: 20,
        boxShadow: '0 15px 40px rgba(0,0,0,0.4)',
      }}
    >
      <iframe
        style={{ borderRadius: 12 }}
        src={embedUrl}
        width="100%"
        height={item.type === 'album' ? '352' : '152'}
        frameBorder="0"
        allowFullScreen
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
      />
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Sportify() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [featuredHovered, setFeaturedHovered] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<string | null>(null);

  const handlePlayTrack = (spotifyId: string) => {
    // Toggle: nếu click vào bài đang phát thì đóng, không thì mở bài mới
    setCurrentTrack(currentTrack === spotifyId ? null : spotifyId);
  };

  return (
    <>
      <Header onMenuClick={() => setIsMenuOpen(true)} />
      {isMenuOpen && <NavigationMenu onClose={() => setIsMenuOpen(false)} />}
      
      <SmoothScroll>
      <div
        style={{
          width: '100%',
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #0c1a2e 0%, #0f2744 40%, #0a1628 100%)',
          fontFamily: '"Mona Sans Variable", Arial, sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 0,
            pointerEvents: 'none',
            background:
              'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(56,189,248,0.06) 0%, transparent 70%)',
          }}
        />
        {/* Grid lines */}
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 0,
            pointerEvents: 'none',
            backgroundImage:
              'linear-gradient(rgba(56,189,248,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.04) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Floating particles */}
        <Particles />
        
        <div style={{ position: 'relative', zIndex: 10 }}>

          <main style={{ paddingBottom: 96 }}>
            {/* ── Header Section ── */}
            <section
              style={{
                maxWidth: 1440,
                margin: '0 auto',
                padding: '56px 48px 32px',
              }}
            >
              <div style={{ marginBottom: 32 }}>
                <p
                  style={{
                    color: 'rgba(125,211,252,0.7)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.35em',
                    fontSize: 11,
                    marginBottom: 12,
                  }}
                >
                  Music
                </p>
                <h1
                  style={{
                    color: '#f0f8ff',
                    textTransform: 'uppercase',
                    fontSize: 'clamp(36px, 5vw, 64px)',
                    letterSpacing: '-0.02em',
                    fontWeight: 700,
                    textShadow: '0 0 60px rgba(56,189,248,0.25)',
                    lineHeight: 1.1,
                    marginBottom: 12,
                  }}
                >
                  Spotify
                </h1>
                <p
                  style={{
                    color: TEXT_MUTED,
                    fontSize: 18,
                    lineHeight: 1.6,
                    maxWidth: 700,
                  }}
                >
                  Stream studio albums, EPs and singles. Explore the complete collection of music from the artist.
                </p>
              </div>
            </section>

            {/* ── Featured Album ── */}
            <section
              style={{
                maxWidth: 1440,
                margin: '0 auto',
                padding: '0 48px 48px',
              }}
            >
              <div
                style={{
                  background: CARD_BG,
                  border: CARD_BORDER,
                  backdropFilter: 'blur(20px)',
                  borderRadius: 20,
                  padding: '40px 48px',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 48,
                  alignItems: 'center',
                }}
              >
                {/* Album Art */}
                <div
                  style={{ flex: '1 1 340px', minWidth: 260 }}
                  onMouseEnter={() => setFeaturedHovered(true)}
                  onMouseLeave={() => setFeaturedHovered(false)}
                >
                  <div
                    style={{
                      aspectRatio: '1 / 1',
                      borderRadius: 16,
                      overflow: 'hidden',
                      boxShadow: featuredHovered
                        ? `0 30px 60px rgba(0,0,0,0.6), 0 0 0 1px ${ACCENT_DIM}`
                        : '0 20px 40px rgba(0,0,0,0.5)',
                      position: 'relative',
                      transition: 'box-shadow 0.4s ease',
                    }}
                  >
                    <img
                      src={FEATURED_ALBUM.imageUrl}
                      alt={FEATURED_ALBUM.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.7s ease',
                        transform: featuredHovered ? 'scale(1.05)' : 'scale(1)',
                      }}
                    />
                    {/* Play overlay */}
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(10,22,40,0.65) 0%, transparent 55%)',
                        opacity: featuredHovered ? 1 : 0,
                        transition: 'opacity 0.3s ease',
                        display: 'flex',
                        alignItems: 'flex-end',
                        padding: 24,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 52,
                          color: ACCENT,
                          lineHeight: 1,
                          filter: `drop-shadow(0 0 12px ${ACCENT_DIM})`,
                        }}
                      >
                        ▶
                      </span>
                    </div>
                  </div>
                </div>

                {/* Album Details */}
                <div style={{ flex: '1 1 360px', minWidth: 280 }}>
                  {/* Badge */}
                  <div style={{ marginBottom: 16 }}>
                    <span
                      style={{
                        background: 'rgba(56,189,248,0.12)',
                        border: '1px solid rgba(56,189,248,0.3)',
                        color: ACCENT,
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        padding: '5px 14px',
                        borderRadius: 9999,
                      }}
                    >
                      {FEATURED_ALBUM.date}
                    </span>
                  </div>

                  <h2
                    style={{
                      color: TEXT_PRIMARY,
                      fontSize: 'clamp(28px, 3.5vw, 44px)',
                      fontWeight: 700,
                      letterSpacing: '-0.02em',
                      lineHeight: 1.15,
                      marginBottom: 12,
                    }}
                  >
                    {FEATURED_ALBUM.title}
                  </h2>
                  <p style={{ color: TEXT_MUTED, fontSize: 16, lineHeight: 1.6, marginBottom: 32 }}>
                    {FEATURED_ALBUM.description}
                  </p>

                  {/* Tracklist */}
                  <p
                    style={{
                      color: TEXT_PRIMARY,
                      fontSize: 16,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      marginBottom: 12,
                    }}
                  >
                    Phổ biến
                  </p>
                  <ul style={{ listStyle: 'none', margin: '0 0 32px', padding: 0 }}>
                    {FEATURED_ALBUM.tracks.map((t) => (
                      <TrackRow 
                        key={t.num} 
                        num={t.num} 
                        title={t.title} 
                        duration={t.duration} 
                        spotifyId={t.spotifyId}
                        isPlaying={currentTrack === t.spotifyId}
                        onPlay={() => handlePlayTrack(t.spotifyId)}
                      />
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <a
                    href={`https://open.spotify.com/album/${FEATURED_ALBUM.spotifyId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      background: 'linear-gradient(135deg, rgb(26,187,240) 0%, rgba(56,189,248,0.7) 100%)',
                      color: 'rgb(12,26,46)',
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      padding: '14px 32px',
                      borderRadius: 8,
                      textDecoration: 'none',
                      transition: 'opacity 0.2s ease, transform 0.2s ease',
                      boxShadow: '0 4px 20px rgba(26,187,240,0.35)',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.opacity = '0.9';
                      (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.opacity = '1';
                      (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
                    }}
                  >
                    ▶ &nbsp;Listen Full Album
                  </a>
                </div>
              </div>
            </section>

            {/* ── Albums & Singles Grid ── */}
            <section
              style={{
                maxWidth: 1440,
                margin: '0 auto',
                padding: '0 48px 32px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  marginBottom: 24,
                  paddingBottom: 12,
                  borderBottom: '1px solid rgba(56,189,248,0.1)',
                }}
              >
                <h2
                  style={{
                    color: TEXT_PRIMARY,
                    fontSize: 28,
                    fontWeight: 700,
                    letterSpacing: '-0.01em',
                  }}
                >
                  All Albums & Singles
                </h2>
                <div style={{ flex: 1, height: 1, background: 'rgba(56,189,248,0.06)' }} />
              </div>
              {SPOTIFY_ITEMS.length > 0 ? (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                    gap: 24,
                  }}
                >
                  {SPOTIFY_ITEMS.map((item) => (
                    <SpotifyEmbed key={item.id} item={item} />
                  ))}
                </div>
              ) : (
                <div
                  style={{
                    background: CARD_BG,
                    border: CARD_BORDER,
                    backdropFilter: 'blur(16px)',
                    borderRadius: 16,
                    padding: 48,
                    textAlign: 'center',
                  }}
                >
                  <p style={{ color: TEXT_MUTED, fontSize: 16, marginBottom: 16 }}>
                    No albums or tracks configured yet. Add Spotify IDs to display music here.
                  </p>
                  <p style={{ color: TEXT_FAINT, fontSize: 14 }}>
                    Visit the artist profile on Spotify to explore all available music.
                  </p>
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
