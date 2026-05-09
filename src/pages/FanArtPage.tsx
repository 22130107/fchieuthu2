import { useState } from 'react';
import Header from '../components/home/Header.tsx';
import NavigationMenu from '../components/home/NavigationMenu.tsx';
import SmoothScroll from '../components/home/SmoothScroll.tsx';

// ─── Constants ────────────────────────────────────────────────────────────────
const ACCENT = 'rgb(26,187,240)';
const ACCENT_DIM = 'rgba(56,189,248,0.25)';
const CARD_BG = 'rgba(15,39,68,0.7)';
const CARD_BORDER = '1px solid rgba(56,189,248,0.12)';
const TEXT_PRIMARY = 'rgb(244,244,237)';
const TEXT_MUTED = 'rgba(125,211,252,0.65)';
const TEXT_FAINT = 'rgba(125,211,252,0.4)';

// ─── Data ─────────────────────────────────────────────────────────────────────
const FEATURED = {
  date: 'Oct 24, 2024',
  label: 'Latest Release',
  title: 'Echoes in the Stratosphere',
  description:
    'A conceptual journey through airy soundscapes and structured rhythms. Designed to inspire focus and lateral thinking in modern creative spaces.',
  imageUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCp6dsRGeCRftLQsPaOiKvnPL59I6ncn2RFiG0VY6MP9-pwexxrG7M2JwO8fbrW-BOOtYjiB5cYswtBgw-lZ1wswdPpT4aFlMnWWzTJVG0ksTUqDDqIWrXNAyWat3DZxVfG3I1WCZ5kKUJrWe8TvTJ7kj1VKxhLNSpW5BJF9OHVLq0y_Noe05DAHRoMHqdnFUx-Ir2kPVtLcOvPAlAmQ8YZv0Q9_UjF2VbHnwD84wjz8yi8z2BMThLTGWA1eAIo3eewruxLITGZbko',
  tracks: [
    { num: '01', title: 'Ascension Protocol', duration: '3:42' },
    { num: '02', title: 'Lucid Architecture', duration: '4:15' },
    { num: '03', title: 'Vapor Trails', duration: '2:58' },
    { num: '04', title: 'The Muse Awakes', duration: '5:11' },
  ],
};

interface CatalogItem {
  id: number;
  type: string;
  year: string;
  title: string;
  subtitle: string;
  imageUrl: string;
}

const CATALOG: CatalogItem[] = [
  {
    id: 1,
    type: 'Album',
    year: '2023',
    title: 'Clear Horizon',
    subtitle: 'Studio Sessions Vol. 2',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBB1lX3Hd8Z6Mx0QpmdvVZ7REKm_cbyNsGjvQvUArEreu_tsUgexhxu0LFGtJ9V-n6I0jB4wQXJn-QYx4aWD4wPpXK05ijS6iNte7Ay_bHVGNhleTF4ZugukO3VJHGteO_esLNQUQJJDEGxOUjl9CSt1QJnN_rF8QWqbV0F0jfrPhRa_7gMIsVDP3RBJ47FU28ebzB2s5Ps3qdFpNUlIMQLTyGjDUrPZUiatWhT7kj6mWDZA6nUzkshIzEWRPtYz_EAxJu1wzOMtWM',
  },
  {
    id: 2,
    type: 'EP',
    year: '2023',
    title: 'Structured Light',
    subtitle: 'Acoustic Arrangements',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA5ebsknCvHg13N1PskH2Zc77wusvrhreH2oNQSYNXnMnwQUvshuSWL9lb6wFyTVv6ynAtc4anx1EsHkOAF1QTK4dYMozzKGi3Cz-emdZJJMqRLq576ETSjJGjsV4162caevO2Y1xe2BOzUQ0A6mneVnnT3AFyIe-aBPCIB_EIHIxZkYIO5-qfyNOwyhAiQAy5x4bzxau77L_O7fzClYj2EbRrf03AEKTdwDyHTHaBaDH380igsAn33CWjfPVl16rgi8FGGYyOApxo',
  },
  {
    id: 3,
    type: 'Single',
    year: '2022',
    title: 'Marble Form',
    subtitle: 'Instrumental Edit',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDM1pU4FkNEnkQgTiULQrKJ2fQ1I9WegQRxKnrODynlu16O61-WtiPWUF4NjNV-EhrE1XMXHfYBqT7vBebQ6hP_jFLIppZV-w20cr0VCTqCrafLOBEGNzUS3L_JpxMCSsgxwOFb9qzsC3jhf3Phm77Ow6YAYiTQUgTKehdjNo5vIzzTXy8zmqlahC50LWQ-NjqHDP26PROgjLlw7IZMa1fPpllvOivFha4VFazb0ZM6gDOHcfYpT7LKHT41cy9Lmc8ZCNtXD8m2aPc',
  },
  {
    id: 4,
    type: 'Album',
    year: '2021',
    title: 'Weightless',
    subtitle: 'Studio Sessions Vol. 1',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDVQNDLcA-zEYKcAzaEw-lXksiqfzTP1f9VL8vHtRTlmoE-owhpIpBJ6Xci3vN5Lb3JIrRjN4XC0Oc7H9x_Ks9H_mj_PVd24bSgXoKCblxMDBIXGfqikd9l6b0KdYEvp1VOJ1p4Y3nHgT6AkJhxJLxIAKLIBY26GiERaygtFNmDA4LCv1jleSUiALHxBlKvDNxgo1u4nNEjcpIBDk5lCiUL2mHHvUPtFKtqy3D_2YGiIb7U2AQyHpAjwF_rS70w9XPEy2POlwGoo5E',
  },
];

// ─── CatalogCard ──────────────────────────────────────────────────────────────
function CatalogCard({ item }: { item: CatalogItem }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: CARD_BG,
        border: CARD_BORDER,
        backdropFilter: 'blur(16px)',
        borderRadius: 16,
        padding: 28,
        display: 'flex',
        flexDirection: 'column',
        boxShadow: hovered
          ? '0 25px 50px rgba(0,0,0,0.5), 0 0 0 1px rgba(56,189,248,0.2)'
          : '0 15px 40px rgba(0,0,0,0.4)',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        transition: 'box-shadow 0.3s ease, transform 0.3s ease',
        cursor: 'pointer',
      }}
    >
      {/* Album art */}
      <div
        style={{
          aspectRatio: '1 / 1',
          borderRadius: 12,
          overflow: 'hidden',
          marginBottom: 20,
          position: 'relative',
          boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
        }}
      >
        <img
          src={item.imageUrl}
          alt={item.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
            transform: hovered ? 'translateY(-6px) scale(1.04)' : 'translateY(0) scale(1)',
          }}
        />
        {/* Play overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(10,22,40,0.7) 0%, transparent 60%)',
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.3s ease',
            display: 'flex',
            alignItems: 'flex-end',
            padding: 16,
          }}
        >
          <span
            style={{
              fontSize: 36,
              color: ACCENT,
              lineHeight: 1,
              filter: `drop-shadow(0 0 8px ${ACCENT_DIM})`,
            }}
          >
            ▶
          </span>
        </div>
      </div>

      {/* Meta row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 10,
        }}
      >
        <span
          style={{
            background: 'rgba(56,189,248,0.1)',
            border: '1px solid rgba(56,189,248,0.25)',
            color: ACCENT,
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            padding: '3px 10px',
            borderRadius: 9999,
          }}
        >
          {item.type}
        </span>
        <span style={{ color: TEXT_FAINT, fontSize: 13 }}>{item.year}</span>
      </div>

      {/* Title */}
      <p
        style={{
          color: hovered ? ACCENT : TEXT_PRIMARY,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: '-0.01em',
          marginBottom: 4,
          transition: 'color 0.3s ease',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {item.title}
      </p>
      <p style={{ color: TEXT_MUTED, fontSize: 14, marginBottom: 20, flex: 1 }}>{item.subtitle}</p>

      {/* Button */}
      <button
        style={{
          width: '100%',
          padding: '10px 0',
          borderRadius: 8,
          border: '1.5px solid rgba(56,189,248,0.35)',
          background: hovered ? 'rgba(56,189,248,0.1)' : 'transparent',
          color: ACCENT,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          transition: 'background 0.3s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
        }}
      >
        🎧 Listen Now
      </button>
    </div>
  );
}

// ─── TrackRow ─────────────────────────────────────────────────────────────────
function TrackRow({ num, title, duration }: { num: string; title: string; duration: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <li
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '10px 0',
        borderBottom: '1px solid rgba(56,189,248,0.06)',
        cursor: 'default',
        transition: 'background 0.2s',
      }}
    >
      <div
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: hovered ? ACCENT : 'rgba(125,211,252,0.3)',
          flexShrink: 0,
          transition: 'background 0.3s ease',
        }}
      />
      <span style={{ color: TEXT_FAINT, fontSize: 13, width: 28, flexShrink: 0 }}>{num}</span>
      <span
        style={{
          color: hovered ? ACCENT : TEXT_PRIMARY,
          fontSize: 15,
          flex: 1,
          transition: 'color 0.3s ease',
        }}
      >
        {title}
      </span>
      <span style={{ color: TEXT_FAINT, fontSize: 13 }}>{duration}</span>
    </li>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function FanArtPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [featuredHovered, setFeaturedHovered] = useState(false);

  return (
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

        <div style={{ position: 'relative', zIndex: 10 }}>
          <Header onMenuClick={() => setIsMenuOpen(true)} />
          {isMenuOpen && <NavigationMenu onClose={() => setIsMenuOpen(false)} />}

          <main style={{ paddingBottom: 96 }}>
            {/* ── Featured Release ── */}
            <section
              style={{
                maxWidth: 1440,
                margin: '0 auto',
                padding: '56px 48px 80px',
              }}
            >
              {/* Hero heading */}
              <div style={{ marginBottom: 48 }}>
                <p
                  style={{
                    color: 'rgba(125,211,252,0.7)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.35em',
                    fontSize: 11,
                    marginBottom: 12,
                  }}
                >
                  Discography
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
                  Fan Art
                </h1>
                <p
                  style={{
                    color: TEXT_MUTED,
                    fontSize: 18,
                    lineHeight: 1.6,
                    maxWidth: 600,
                  }}
                >
                  Explore the complete collection of sonic landscapes, from ethereal studio albums
                  to energetic live singles. Organized for the modern creator.
                </p>
              </div>

              {/* Featured card */}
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
                {/* Art */}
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
                      src={FEATURED.imageUrl}
                      alt={FEATURED.title}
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

                {/* Details */}
                <div style={{ flex: '1 1 360px', minWidth: 280 }}>
                  {/* Badge + date */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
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
                      {FEATURED.label}
                    </span>
                    <span style={{ color: TEXT_FAINT, fontSize: 13 }}>{FEATURED.date}</span>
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
                    {FEATURED.title}
                  </h2>
                  <p style={{ color: TEXT_MUTED, fontSize: 16, lineHeight: 1.6, marginBottom: 32 }}>
                    {FEATURED.description}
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
                    Tracklist
                  </p>
                  <ul style={{ listStyle: 'none', margin: '0 0 32px', padding: 0 }}>
                    {FEATURED.tracks.map((t) => (
                      <TrackRow key={t.num} num={t.num} title={t.title} duration={t.duration} />
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    style={{
                      background: 'linear-gradient(135deg, rgb(26,187,240) 0%, rgba(56,189,248,0.7) 100%)',
                      color: 'rgb(12,26,46)',
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      padding: '14px 32px',
                      borderRadius: 8,
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      transition: 'opacity 0.2s ease, transform 0.2s ease',
                      boxShadow: '0 4px 20px rgba(26,187,240,0.35)',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.opacity = '0.9';
                      (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.opacity = '1';
                      (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                    }}
                  >
                    ▶ &nbsp;Listen Full Album
                  </button>
                </div>
              </div>
            </section>

            {/* ── Catalog Grid ── */}
            <section
              style={{
                maxWidth: 1440,
                margin: '0 auto',
                padding: '0 48px 32px',
              }}
            >
              {/* Section header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  marginBottom: 32,
                  paddingBottom: 16,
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
                  Catalog
                </h2>
                <div style={{ flex: 1, height: 1, background: 'rgba(56,189,248,0.06)' }} />
              </div>

              {/* Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                  gap: 24,
                }}
              >
                {CATALOG.map((item) => (
                  <CatalogCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          </main>

          {/* ── Footer ── */}
          <footer
            style={{
              background: 'rgba(15,39,68,0.5)',
              borderTop: '1px solid rgba(56,189,248,0.08)',
              padding: '48px',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                maxWidth: 1440,
                margin: '0 auto',
                gap: 24,
              }}
            >
              <div>
                <p
                  style={{
                    color: ACCENT,
                    fontWeight: 700,
                    fontSize: 20,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: 4,
                  }}
                >
                  The Professional Muse
                </p>
                <p style={{ color: TEXT_FAINT, fontSize: 13 }}>
                  © 2024 The Professional Muse. All rights reserved.
                </p>
              </div>
              <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', justifyContent: 'center' }}>
                {['Privacy Policy', 'Terms of Service', 'Press Kit', 'Contact'].map((link) => (
                  <a
                    key={link}
                    href="#"
                    style={{
                      color: TEXT_MUTED,
                      fontSize: 14,
                      textDecoration: 'none',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color = ACCENT;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color = TEXT_MUTED;
                    }}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          </footer>
        </div>
      </div>
    </SmoothScroll>
  );
}
