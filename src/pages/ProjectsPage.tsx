import { useState } from 'react';
import Header from '../components/home/Header.tsx';
import NavigationMenu from '../components/home/NavigationMenu.tsx';
import SmoothScroll from '../components/home/SmoothScroll.tsx';

// ─── Project Data ─────────────────────────────────────────────────────────────
interface Project {
  id: number;
  category: string;
  title: string;
  description: string;
  imageUrl: string;
  span: 'wide' | 'tall' | 'standard';
  grayscale?: boolean;
}

const INITIAL_PROJECTS: Project[] = [
  {
    id: 1,
    span: 'wide',
    category: 'Music Video',
    title: 'Echoes in Azure',
    description:
      'A visual journey exploring the intersection of brutalist architecture and fluid dynamics, shot entirely in a custom-built physical set with minimal CGI.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAK5DlGG0QBYnxtJovf4C9WBy3EJcp2VBh1Xzo9gCOmoCM_vWyDIGBOkVZHC4ynIGhBQbN6eemcnUp52Cm6vpA8qWsw-rZ-lGIuKSL2qmTSZFo4REkfDOmuAte16ctAuGf1Wk2WYsVP83bPgd85GTjbVZZa7AzapJs2MpxFn7cm_0Vj2NT5HeXBq_-4NHH1Fz7EnRiAbRB4Km0My9pZ_VB7vNh_aB6HvL6IKUoTZWkz0YOde463FRcGF-cA3v2jHukJ7-dx2_zzKjU',
  },
  {
    id: 2,
    span: 'tall',
    category: 'Art Installation',
    title: 'Lucid Frameworks',
    description: 'Gallery exhibition at The Modernist Space, London.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuADjuAW5sHtnSGAPPjGP9njzwb6Mj6NG8LOmwp6MEWE8CwSIge460QlipwvYnmXKemfNNkdvrs_NVdgjB2TExV_VC4BCVWRRyYFpDoztQ1BRlYgFs8-PDx16qHHCQEEFZ4uZ_eGp8hoZY2x5E4m7wA4dtDgNxINfAghRCFJx_Gl7NPwW1-pnThsAkvxh6MjWU6qcjMjSku787rbNafLjcAg4zTPXSr_qwYLOdiS4mTOM0unEtFVcpYIerep3RKl1isTzx0i6qy4_jg',
  },
  {
    id: 3,
    span: 'standard',
    category: 'Album Art',
    title: 'Atmosphere LP',
    description: 'Cover design for the upcoming studio album release.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDIDFkFFKMaKJrzJBNSVGekJDWTtsifkXISIo5JJ-xQ9io5tKieNNOPBhA5Aa5uNAJzYJEk0fo8l8PFU2hF-L0V_GQBOBPfiifyHe5Xck5KznHILGZyMIrEEtzTSVZIbONCJxXoSVLyUtqRqzlksVeq7jjoOQEsGnVb346bQr6zEex1lyYFtPtglE8nujGL7UcfyEyYYKajMvc8uPn0c577rmxO20TuvBGsOp7MjdlUGWuu_dOTOmqCbrI-X6mxCGYLM_Q-YvN6rnA',
  },
  {
    id: 4,
    span: 'standard',
    category: 'Collaboration',
    title: 'Vogue Japan',
    description: 'Sound design and set curation for the Spring editorial campaign.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBG6aGCAfgPoPgTY3FqIwin0rCprycTt0tyV38KZ9LO8p4Bgh_aLupGaMc53kn-K-ORm9wqSk7Ivv8ZqfaWaXklBkALwoMl81MTluoqgrH17XTOHZEtU5XN3d9nchRw7NTXYBqYCdKmuuW7i66uo-P4oWaOfpgG5mDoQnl6sjf02YPWsYdXpLLKsh3Qz1ddCo9j0wxOuKGr2aUAHWarZMU9QCjboIKLqTG3IGdxb787QXu4dWfuYUXhXtX5xoytfuHiVpXb3Z0Xdoc',
    grayscale: true,
  },
  {
    id: 5,
    span: 'standard',
    category: 'Live Performance',
    title: 'Symphony of Light Tour',
    description: 'Stage design and visual direction for the 2024 European tour.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAOHJHf4Ol_-wS06-yFovJxYZGnP654q_CdXAQ5z1UR_yMe41QgYfXStuNgoGNCcGmOVLhGeielv8kuyx_KpLdaA0tR0FzaGkCPpvY4As25qM8Fmi78CcQdmsRCAoVQmEqHCVBSc2ISusr-B32eJP8PzDEPwIrOSq7s2IvLMTmUMSENDsg3bx3n8p9cxVBdrvLfwLNkN3ZCK1MQb8DkEn4tkY-UkFgshAd2VYzTJUuKLWO8HN9wTpCy5_9tzBQCQ7ispB2KNIpzWxM',
  },
];

const MORE_PROJECTS: Project[] = [
  {
    id: 6,
    span: 'standard',
    category: 'Music Video',
    title: 'Neon Requiem',
    description: 'A nocturnal short film merging jazz improvisation with urban photography.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAK5DlGG0QBYnxtJovf4C9WBy3EJcp2VBh1Xzo9gCOmoCM_vWyDIGBOkVZHC4ynIGhBQbN6eemcnUp52Cm6vpA8qWsw-rZ-lGIuKSL2qmTSZFo4REkfDOmuAte16ctAuGf1Wk2WYsVP83bPgd85GTjbVZZa7AzapJs2MpxFn7cm_0Vj2NT5HeXBq_-4NHH1Fz7EnRiAbRB4Km0My9pZ_VB7vNh_aB6HvL6IKUoTZWkz0YOde463FRcGF-cA3v2jHukJ7-dx2_zzKjU',
  },
  {
    id: 7,
    span: 'standard',
    category: 'Art Installation',
    title: 'Meridian',
    description: 'An immersive sound-and-light installation for the Venice Biennale.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuADjuAW5sHtnSGAPPjGP9njzwb6Mj6NG8LOmwp6MEWE8CwSIge460QlipwvYnmXKemfNNkdvrs_NVdgjB2TExV_VC4BCVWRRyYFpDoztQ1BRlYgFs8-PDx16qHHCQEEFZ4uZ_eGp8hoZY2x5E4m7wA4dtDgNxINfAghRCFJx_Gl7NPwW1-pnThsAkvxh6MjWU6qcjMjSku787rbNafLjcAg4zTPXSr_qwYLOdiS4mTOM0unEtFVcpYIerep3RKl1isTzx0i6qy4_jg',
  },
];

const ALL_CATEGORIES = ['All Works', 'Music Videos', 'Collaborations', 'Art Installations'];

// ─── Helper ───────────────────────────────────────────────────────────────────
const ACCENT = 'rgb(26,187,240)';
const ACCENT_GLOW = 'rgba(56,189,248,0.25)';
const CARD_BG = 'rgba(15,39,68,0.7)';
const CARD_BORDER = '1px solid rgba(56,189,248,0.12)';
const TEXT_PRIMARY = 'rgb(244,244,237)';
const TEXT_MUTED = 'rgba(125,211,252,0.65)';

// ─── ProjectCard ──────────────────────────────────────────────────────────────
function ProjectCard({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false);
  const isWide = project.span === 'wide';
  const isTall = project.span === 'tall';
  const imgHeight = isWide ? 420 : isTall ? 420 : 280;

  return (
    <div
      style={{
        background: CARD_BG,
        border: CARD_BORDER,
        backdropFilter: 'blur(16px)',
        boxShadow: hovered
          ? `0 30px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(56,189,248,0.2)`
          : '0 15px 40px rgba(0,0,0,0.4)',
        borderRadius: 16,
        padding: 28,
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        transition: 'box-shadow 0.4s ease, transform 0.4s ease',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        gridColumn: isWide ? 'span 8' : isTall ? 'span 4' : 'span 4',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div
        style={{
          width: '100%',
          height: imgHeight,
          borderRadius: 12,
          overflow: 'hidden',
          marginBottom: 24,
          position: 'relative',
        }}
      >
        <img
          src={project.imageUrl}
          alt={project.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.7s ease, filter 0.5s ease',
            transform: hovered ? 'scale(1.05)' : 'scale(1)',
            filter: project.grayscale
              ? hovered
                ? 'grayscale(0%)'
                : 'grayscale(20%)'
              : 'none',
          }}
        />
        {/* Overlay gradient */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to top, rgba(10,22,40,0.5) 0%, transparent 60%)',
            opacity: hovered ? 0.8 : 0.4,
            transition: 'opacity 0.4s ease',
          }}
        />
      </div>

      {/* Content */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{ flex: 1 }}>
          {/* Category pill */}
          <span
            style={{
              display: 'inline-block',
              background: 'rgba(56,189,248,0.1)',
              border: '1px solid rgba(56,189,248,0.25)',
              color: ACCENT,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              padding: '5px 14px',
              borderRadius: 9999,
              marginBottom: 12,
            }}
          >
            {project.category}
          </span>

          {/* Title */}
          <p
            style={{
              color: hovered ? ACCENT : TEXT_PRIMARY,
              fontSize: isWide ? 28 : 20,
              fontWeight: 700,
              letterSpacing: '-0.01em',
              lineHeight: 1.25,
              marginBottom: 8,
              transition: 'color 0.3s ease',
            }}
          >
            {project.title}
          </p>

          {/* Description */}
          <p
            style={{
              color: TEXT_MUTED,
              fontSize: 14,
              lineHeight: 1.6,
              maxWidth: isWide ? 560 : 'none',
            }}
          >
            {project.description}
          </p>
        </div>

        {/* Arrow */}
        <span
          style={{
            color: hovered ? ACCENT : 'rgba(125,211,252,0.3)',
            fontSize: 28,
            marginLeft: 16,
            transition: 'color 0.3s ease, transform 0.3s ease',
            transform: hovered ? 'translate(3px, -3px)' : 'translate(0, 0)',
            flexShrink: 0,
            lineHeight: 1,
          }}
        >
          ↗
        </span>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ProjectsPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All Works');
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [moreLoaded, setMoreLoaded] = useState(false);

  const handleLoadMore = () => {
    if (!moreLoaded) {
      setProjects((prev) => [...prev, ...MORE_PROJECTS]);
      setMoreLoaded(true);
    }
  };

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

        {/* Decorative grid lines */}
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

          <main style={{ padding: '0 48px 96px', maxWidth: 1440, margin: '0 auto' }}>
            {/* ── Hero ── */}
            <section
              style={{
                textAlign: 'center',
                marginBottom: 64,
                paddingTop: 56,
              }}
            >
              <p
                style={{
                  color: 'rgba(125,211,252,0.7)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.35em',
                  fontSize: 11,
                  marginBottom: 12,
                }}
              >
                Portfolio
              </p>

              <h1
                style={{
                  color: '#f0f8ff',
                  textTransform: 'uppercase',
                  fontSize: 'clamp(36px, 6vw, 72px)',
                  letterSpacing: '-0.02em',
                  fontVariationSettings: '"wdth" 93, "wght" 700',
                  textShadow: `0 0 60px ${ACCENT_GLOW}`,
                  lineHeight: 1.1,
                  marginBottom: 16,
                }}
              >
                Creative Portfolio
              </h1>

              <p
                style={{
                  color: TEXT_MUTED,
                  fontSize: 18,
                  lineHeight: 1.6,
                  maxWidth: 640,
                  margin: '0 auto 32px',
                }}
              >
                An expansive collection of visual and auditory explorations. Filtering through the
                noise to present a curated gallery of professional endeavors.
              </p>

              {/* Divider ornament */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 12,
                  marginBottom: 40,
                }}
              >
                <div style={{ width: 60, height: 1, background: 'rgba(125,211,252,0.3)' }} />
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: 'rgba(125,211,252,0.6)',
                  }}
                />
                <div style={{ width: 60, height: 1, background: 'rgba(125,211,252,0.3)' }} />
              </div>

              {/* Filter Chips */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: 12,
                }}
              >
                {ALL_CATEGORIES.map((cat) => {
                  const isActive = cat === activeFilter;
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveFilter(cat)}
                      style={{
                        background: isActive ? 'rgba(56,189,248,0.15)' : 'transparent',
                        border: isActive
                          ? '1px solid rgba(56,189,248,0.4)'
                          : '1px solid rgba(56,189,248,0.12)',
                        color: isActive ? ACCENT : 'rgba(125,211,252,0.6)',
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                        padding: '10px 22px',
                        borderRadius: 9999,
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive) {
                          (e.currentTarget as HTMLButtonElement).style.borderColor =
                            'rgba(56,189,248,0.3)';
                          (e.currentTarget as HTMLButtonElement).style.color =
                            'rgba(125,211,252,0.9)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) {
                          (e.currentTarget as HTMLButtonElement).style.borderColor =
                            'rgba(56,189,248,0.12)';
                          (e.currentTarget as HTMLButtonElement).style.color =
                            'rgba(125,211,252,0.6)';
                        }
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* ── Bento Grid ── */}
            <section
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(12, 1fr)',
                gap: 24,
              }}
            >
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </section>

            {/* ── Load More ── */}
            <div style={{ marginTop: 64, display: 'flex', justifyContent: 'center' }}>
              {!moreLoaded ? (
                <button
                  onClick={handleLoadMore}
                  style={{
                    background: 'transparent',
                    border: '2px solid rgba(56,189,248,0.2)',
                    color: ACCENT,
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    padding: '14px 36px',
                    borderRadius: 9999,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      'rgba(56,189,248,0.5)';
                    (e.currentTarget as HTMLButtonElement).style.background =
                      'rgba(56,189,248,0.08)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      'rgba(56,189,248,0.2)';
                    (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                  }}
                >
                  Load More Projects
                </button>
              ) : (
                <p
                  style={{
                    color: 'rgba(125,211,252,0.4)',
                    fontSize: 12,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}
                >
                  All projects loaded
                </p>
              )}
            </div>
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
              <p
                style={{
                  color: ACCENT,
                  fontWeight: 700,
                  fontSize: 20,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                The Professional Muse
              </p>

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

              <p style={{ color: 'rgba(125,211,252,0.4)', fontSize: 13 }}>
                © 2024 The Professional Muse. All rights reserved.
              </p>
            </div>
          </footer>
        </div>
      </div>
    </SmoothScroll>
  );
}
