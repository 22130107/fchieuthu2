import { useState } from 'react';
import Header from '../components/home/Header.tsx';
import NavigationMenu from '../components/home/NavigationMenu.tsx';
import SmoothScroll from '../components/home/SmoothScroll.tsx';

// ─── Feed Item Data ────────────────────────────────────────────────────────
const AVATAR =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCHiuAOeV0HHOYvo-QKow5Gn4fFQX5414y3rQa_eO3Hx94L1P4-_8Nuu_YPxpFmbUvyS_TBzW5eMerjPxJTK9tQeZhDu3to4qToCf4ssyFOm35OHFQhixcAMaiWMwOkmKN9GIQ2Ht5mm2aSCj2QOlrnf_U74uqnigcH6tCYZWKVx9ncVvtfOQkxyM1Cf4dnlp6DlElXJgeaHXq-q1lfXZykkBMmxUlwU7QaIGGtfEvK0LW_BolVab4MSWNRIQ1ShF3s67RfaoyIbpk';

const STUDIO_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB0shf1J12p7b5NyIAsFlkyKSXhATvQTCUZWOexq8Km6AjaCxFKuqom-rxbyNbsrwfXzpUEDx34MJsrQ2sMCTK1AfpI2VsUJ6wZCHgtpZKf_GL8RRuuqXKcNzEz4EFSXMTN-jRxxuJTzISCfjatQoTmbJFLgxcTiBFSu9hDmaayuWXtCx3_AITu93duJlBM8ylSkI6ijYDuFtGkGBdTEWVQHly73woFVIBBPYR74mTF81JdpMLb2O0clLx2FowEkIp8wLzH4MS5w18';

// ─── Platforms ─────────────────────────────────────────────────────────────
const PLATFORMS = [
  {
    icon: '📸',
    label: 'Instagram',
    href: 'https://www.instagram.com/orange.97_/?hl=vi',
  },
  {
    icon: '▶',
    label: 'YouTube',
    href: 'https://www.youtube.com/watch?v=EmLfHg1SbnI&list=RDEmLfHg1SbnI&start_radio=1',
  },
  {
    icon: '♪',
    label: 'TikTok',
    href: 'https://www.tiktok.com/@orange97_',
  },
  {
    icon: '💬',
    label: 'Facebook',
    href: 'https://www.facebook.com/orangeofficial97?locale=vi_VN',
  },
];

// ─── Feed Items ─────────────────────────────────────────────────────────────
interface FeedItem {
  id: number;
  time: string;
  text: string;
  image?: string;
}

const INITIAL_FEED: FeedItem[] = [
  {
    id: 1,
    time: '2 hours ago',
    text: "Just wrapped up the final mix for the upcoming EP. The energy in the studio today was surreal. Can't wait to share this new soundscape with you all. 🌊✨ #NewMusic #StudioVibes",
    image: STUDIO_IMG,
  },
  {
    id: 2,
    time: 'Yesterday',
    text: 'Thinking about the connection between structural design and sound waves. Building the new tour visuals. 📐🎶',
  },
  {
    id: 3,
    time: '3 days ago',
    text: 'Thank you for 1M follows on TikTok 🧡 Every single one of you makes this worth it. More drops coming very soon.',
  },
];

const MORE_FEED: FeedItem[] = [
  {
    id: 4,
    time: 'Last week',
    text: 'Spent the evening watching old race footage. The hunger never goes away. Always learning, always pushing. 🏎️🔥',
  },
  {
    id: 5,
    time: '2 weeks ago',
    text: 'Pre-season vibes. New team, new energy, same focus. Let\'s go. 💪 #F1 #Racing',
  },
];

// ─── FeedCard Component ─────────────────────────────────────────────────────
function FeedCard({ item }: { item: FeedItem }) {
  return (
    <div
      className="border-b pb-6"
      style={{ borderColor: 'rgba(147,163,187,0.2)' }}
    >
      {/* Author row */}
      <div className="flex items-center gap-4 mb-4">
        <div
          className="w-12 h-12 rounded-full overflow-hidden shrink-0"
          style={{ background: 'rgba(56,189,248,0.15)' }}
        >
          <img
            src={AVATAR}
            alt="Orange97 profile"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <p
            className="font-bold text-sm uppercase tracking-widest"
            style={{ color: 'rgb(244,244,237)' }}
          >
            @orange97_
          </p>
          <p className="text-xs mt-0.5" style={{ color: 'rgba(125,211,252,0.6)' }}>
            {item.time}
          </p>
        </div>
        {/* Live dot */}
        <div className="ml-auto flex items-center gap-1.5">
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: 'rgb(56,189,248)' }}
          />
          <span className="text-xs uppercase tracking-widest" style={{ color: 'rgba(125,211,252,0.7)' }}>
            live
          </span>
        </div>
      </div>

      {/* Post text */}
      <p
        className="text-sm leading-relaxed mb-4"
        style={{ color: 'rgba(244,244,237,0.8)' }}
      >
        {item.text}
      </p>

      {/* Image if any */}
      {item.image && (
        <div
          className="rounded-xl overflow-hidden h-60"
          style={{ clipPath: 'ellipse(120% 100% at 50% 20%)' }}
        >
          <img
            src={item.image}
            alt="Studio session"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
      )}
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────
export default function SocialPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [feedItems, setFeedItems] = useState<FeedItem[]>(INITIAL_FEED);
  const [moreLoaded, setMoreLoaded] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleLoadMore = () => {
    if (!moreLoaded) {
      setFeedItems((prev) => [...prev, ...MORE_FEED]);
      setMoreLoaded(true);
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <SmoothScroll>
      <div
        className="w-full min-h-screen"
        style={{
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

          <main className="px-4 md:px-12 pb-24 pt-6">
            {/* ── Hero ── */}
            <section className="text-center mb-16 pt-10">
              {/* Eyebrow */}
              <p
                style={{
                  color: 'rgba(125,211,252,0.7)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.35em',
                  fontSize: 11,
                  marginBottom: 12,
                }}
              >
                stay connected
              </p>

              <h1
                style={{
                  color: '#f0f8ff',
                  textTransform: 'uppercase',
                  fontSize: 'clamp(36px, 6vw, 72px)',
                  letterSpacing: '-0.02em',
                  fontVariationSettings: '"wdth" 93, "wght" 700',
                  textShadow: '0 0 60px rgba(56,189,248,0.25)',
                  lineHeight: 1.1,
                  marginBottom: 16,
                }}
              >
                Connect &amp; Engage
              </h1>

              <p
                className="max-w-xl mx-auto text-base leading-relaxed"
                style={{ color: 'rgba(125,211,252,0.65)' }}
              >
                Join the conversation. Explore the latest updates, behind-the-scenes
                moments, and connect directly with the community.
              </p>

              {/* Divider ornament */}
              <div className="flex items-center justify-center gap-3 mt-6">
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
            </section>

            {/* ── Bento Grid ── */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-[1400px] mx-auto">
              {/* ── Live Feed ── */}
              <div
                className="lg:col-span-8 rounded-2xl p-8 flex flex-col"
                style={{
                  background: 'rgba(15,39,68,0.7)',
                  border: '1px solid rgba(56,189,248,0.12)',
                  backdropFilter: 'blur(16px)',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
                }}
              >
                {/* Feed header */}
                <div className="flex justify-between items-center mb-8">
                  <h2
                    className="text-2xl font-bold uppercase tracking-wider"
                    style={{
                      color: 'rgb(244,244,237)',
                      fontVariationSettings: '"wdth" 93, "wght" 700',
                    }}
                  >
                    Live Feed
                  </h2>
                  <span
                    className="flex items-center gap-2 px-3 py-1 rounded-full text-xs uppercase tracking-widest font-bold"
                    style={{
                      background: 'rgba(56,189,248,0.1)',
                      border: '1px solid rgba(56,189,248,0.25)',
                      color: 'rgb(125,211,252)',
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full animate-pulse"
                      style={{ background: 'rgb(56,189,248)' }}
                    />
                    Updating Live
                  </span>
                </div>

                {/* Feed list */}
                <div className="space-y-6 flex-grow">
                  {feedItems.map((item) => (
                    <FeedCard key={item.id} item={item} />
                  ))}
                </div>

                {/* Load more */}
                {!moreLoaded && (
                  <button
                    onClick={handleLoadMore}
                    className="w-full py-3 rounded-xl mt-8 text-xs uppercase tracking-widest font-bold transition-all duration-300 hover:scale-[1.02]"
                    style={{
                      border: '1px solid rgba(56,189,248,0.3)',
                      color: 'rgb(125,211,252)',
                      background: 'transparent',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        'rgba(56,189,248,0.08)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                    }}
                  >
                    Load More
                  </button>
                )}
              </div>

              {/* ── Sidebar ── */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                {/* Platforms card */}
                <div
                  className="rounded-2xl p-8"
                  style={{
                    background: 'rgba(15,39,68,0.7)',
                    border: '1px solid rgba(56,189,248,0.12)',
                    backdropFilter: 'blur(16px)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
                  }}
                >
                  <h3
                    className="text-lg font-bold uppercase tracking-widest mb-6"
                    style={{ color: 'rgb(244,244,237)' }}
                  >
                    Platforms
                  </h3>
                  <div className="space-y-3">
                    {PLATFORMS.map((p) => (
                      <a
                        key={p.label}
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 group"
                        style={{
                          background: 'rgba(56,189,248,0.05)',
                          border: '1px solid rgba(56,189,248,0.08)',
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLAnchorElement).style.background =
                            'rgba(56,189,248,0.12)';
                          (e.currentTarget as HTMLAnchorElement).style.borderColor =
                            'rgba(56,189,248,0.25)';
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLAnchorElement).style.background =
                            'rgba(56,189,248,0.05)';
                          (e.currentTarget as HTMLAnchorElement).style.borderColor =
                            'rgba(56,189,248,0.08)';
                        }}
                      >
                        <span
                          className="text-lg w-8 text-center transition-transform duration-300 group-hover:scale-125"
                          style={{ color: 'rgb(56,189,248)' }}
                        >
                          {p.icon}
                        </span>
                        <span
                          className="text-sm font-bold uppercase tracking-widest"
                          style={{ color: 'rgb(244,244,237)' }}
                        >
                          {p.label}
                        </span>
                        <span
                          className="ml-auto text-sm transition-all duration-300 group-hover:translate-x-1"
                          style={{ color: 'rgba(125,211,252,0.5)' }}
                        >
                          →
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Newsletter card */}
                <div
                  className="rounded-2xl p-8 flex-grow relative overflow-hidden"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(26,187,240,0.15) 0%, rgba(15,39,68,0.9) 60%)',
                    border: '1px solid rgba(56,189,248,0.2)',
                    backdropFilter: 'blur(16px)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
                  }}
                >
                  {/* Glow blob */}
                  <div
                    className="absolute -top-12 -right-12 w-40 h-40 rounded-full pointer-events-none"
                    style={{
                      background: 'rgba(56,189,248,0.12)',
                      filter: 'blur(40px)',
                    }}
                  />

                  <div className="relative z-10">
                    <p
                      className="text-xs uppercase tracking-[0.3em] mb-1"
                      style={{ color: 'rgba(125,211,252,0.6)' }}
                    >
                      stay updated
                    </p>
                    <h3
                      className="text-xl font-bold uppercase tracking-wider mb-2"
                      style={{
                        color: 'rgb(244,244,237)',
                        fontVariationSettings: '"wdth" 93, "wght" 700',
                      }}
                    >
                      The Muse Letter
                    </h3>
                    <p
                      className="text-sm leading-relaxed mb-6"
                      style={{ color: 'rgba(125,211,252,0.65)' }}
                    >
                      Exclusive updates, early access to events, and behind-the-scenes
                      thoughts delivered monthly.
                    </p>

                    {subscribed ? (
                      <div
                        className="text-center py-4 rounded-xl"
                        style={{
                          background: 'rgba(56,189,248,0.1)',
                          border: '1px solid rgba(56,189,248,0.25)',
                        }}
                      >
                        <p
                          className="text-sm font-bold uppercase tracking-widest"
                          style={{ color: 'rgb(125,211,252)' }}
                        >
                          ✓ You're subscribed!
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleSubscribe} className="space-y-3">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Your email address"
                          required
                          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300"
                          style={{
                            background: 'rgba(15,39,68,0.8)',
                            border: '1px solid rgba(56,189,248,0.2)',
                            color: 'rgb(244,244,237)',
                          }}
                          onFocus={(e) => {
                            (e.currentTarget as HTMLInputElement).style.borderColor =
                              'rgba(56,189,248,0.5)';
                            (e.currentTarget as HTMLInputElement).style.boxShadow =
                              '0 0 0 3px rgba(56,189,248,0.08)';
                          }}
                          onBlur={(e) => {
                            (e.currentTarget as HTMLInputElement).style.borderColor =
                              'rgba(56,189,248,0.2)';
                            (e.currentTarget as HTMLInputElement).style.boxShadow = 'none';
                          }}
                        />
                        <button
                          type="submit"
                          className="w-full py-3 rounded-xl text-xs uppercase tracking-widest font-bold transition-all duration-300 hover:opacity-90 hover:scale-[1.02]"
                          style={{
                            background:
                              'linear-gradient(135deg, rgb(26,187,240) 0%, rgba(56,189,248,0.7) 100%)',
                            color: 'rgb(12,26,46)',
                          }}
                        >
                          Subscribe
                        </button>
                      </form>
                    )}
                  </div>
                </div>

                {/* Stats card */}
                <div
                  className="rounded-2xl p-6"
                  style={{
                    background: 'rgba(15,39,68,0.7)',
                    border: '1px solid rgba(56,189,248,0.12)',
                    backdropFilter: 'blur(16px)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
                  }}
                >
                  <h3
                    className="text-xs uppercase tracking-widest font-bold mb-5"
                    style={{ color: 'rgba(125,211,252,0.6)' }}
                  >
                    Community Stats
                  </h3>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: '1M+', label: 'TikTok' },
                      { value: '480K', label: 'Instagram' },
                      { value: '92K', label: 'YouTube' },
                    ].map((stat) => (
                      <div key={stat.label} className="text-center">
                        <p
                          className="text-xl font-bold"
                          style={{
                            color: 'rgb(125,211,252)',
                            fontVariationSettings: '"wdth" 93, "wght" 700',
                          }}
                        >
                          {stat.value}
                        </p>
                        <p
                          className="text-xs mt-1 uppercase tracking-wider"
                          style={{ color: 'rgba(244,244,237,0.4)' }}
                        >
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </SmoothScroll>
  );
}
