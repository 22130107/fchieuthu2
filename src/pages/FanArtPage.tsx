import { useState } from 'react';
import Header from '../components/home/Header.tsx';
import NavigationMenu from '../components/home/NavigationMenu.tsx';
import SmoothScroll from '../components/home/SmoothScroll.tsx';
import Particles from '../components/home/Particles.tsx';

// ─── FanArt Data ───────────────────────────────────────────────────────────
interface FanArt {
  id: number;
  artist: string;
  time: string;
  title: string;
  description?: string;
  imageUrl: string;
  likes: number;
  avatar: string;
  isLiked?: boolean;
}

const INITIAL_FANARTS: FanArt[] = [
  {
    id: 1,
    artist: 'Minh Anh',
    time: '2 giờ trước',
    title: 'Orange97 Portrait',
    description: 'Digital painting inspired by the latest album cover 🎨',
    imageUrl: '/1.jpg',
    likes: 156,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUKK5VJuPM-4MzRZnP5tbXte-O9aBFLzItnExO6RGTlmENChxibkGPOTEkn6I93Ut1kszLy4ssUP9vPeccAAYDv0wy25hNIV9R1URHIcsq4mDDgvoBF55T_P_-kOGquuZvswF0ihLfa40h-XBvK18bpGz_0ims6yO383n1fBmwJFtj3NQ8mlAoq1jsIiMJ2UgtmL84tP7TUyjwdYrAtmzuWvoTW3qeML2dyOKhAfQ5swQvyTGcKGfj6-TjPtMNqNtDFn_QhgB_i_0',
    isLiked: true,
  },
  {
    id: 2,
    artist: 'Thanh Thảo',
    time: 'Hôm qua',
    title: 'Concert Moment',
    description: 'Sketch from the last live performance ✨',
    imageUrl: '/2.jpg',
    likes: 203,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1emnX8bk7cf0bzgycDsOMcL-6ZtB1PvADP-MCUG9GNwi7AyfabxHrWnZV1evcI8YirplJdmlc2evTEIFwKoAk5fK5ZZ6VlKg3aeNFUOKR1e3fy2hWrmFNHfQ46qzz-wPBnIebNoFPfKc0PBC3i5QBts4qcMcB84usB0NSHGbskRHzUBfcp68Jip6nve6Qn1uEkpVvPV1cBVDJZjIP6JM_mWQDzfW1DkGojVTecoZ_kedxWdeJGdO8lzCZwK-9nvLjusfXCuca6WM',
    isLiked: true,
  },
  {
    id: 3,
    artist: 'Hoàng Nam',
    time: '3 ngày trước',
    title: 'Album Art Reimagined',
    description: 'My take on the album artwork 🎵',
    imageUrl: '/3.jpg',
    likes: 89,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrgPwVdxx0OdSgPpbJCINxjCnzj2Alm63O94RPp9xxBOPYDK9nLW6Pz53AK7dUeTc3XeBzc5etSZaB2QOl8i-UCiIqFifmwVONDQjcm3tcvjQw5jG0UMPm88A_U20HvbVv8H1x8BsD7rtrPd8e39vq4dJ_1lCe5JD5R6JB_BhXJ_t5Ld0GYy7Ypuw5NDcy2D6ezEYhbzPw_jJ4cVvZw7dv7Bf4EHPC7PoIFzk6N2gPv0L4KMlJDNLPujvRd3dJoDYDMRf0T6Q_hug',
  },
  {
    id: 4,
    artist: 'Khánh Linh',
    time: '1 tuần trước',
    title: 'Racing Spirit',
    description: 'Orange97 on track! 🏎️💨',
    imageUrl: '/4.jpg',
    likes: 178,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmh23sI3Xpz-gHu48lWXwxSTSVnja1Y4zHlTSFIfUS9hVzWUHZSnsieLt-DvUZbhvvBnqHtWNI9wXGKSL9kvWTLVsuo2s47u0TZSw_xpMKLIrQPstTvY_0Xe8C9pCf_PC_z00U5zLITjjseGHzBD4rChnlxXIX2qLxXpSB7k4R5GUMW_uU98ighIZt3HQVEDlK-ThqgS0hRvH7eRTw69BKcP_NfaQmkzaU7NBIhV_ixeG0QO6lCIBswKNYSyhOYEXYfs7XsUXO_oQ',
    isLiked: true,
  },
  {
    id: 5,
    artist: 'Quốc Trung',
    time: '2 tuần trước',
    title: 'Studio Vibes',
    description: 'Creating magic in the studio 🎹',
    imageUrl: '/5.jpg',
    likes: 134,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWkmBqm4YNcRwI3EGxnZgisONf2RA_FDeJDGvW8Wa_HqOfKmeSXekm5YB-OlmMQhufNpC-PteEiHBB1oUxEQZyi3yf17fpsW77xsE2zzgL5GSxs1rm_FStS07srxWV4Yz8MbAqPlTH6Zk65ApF0Bxv0AnSaNE_5359Rx77DW21Qxd_yEl0NEkxFhXiVfKmbZQ-jzvyPDpvn4Ok4MLOTnmawUurw6dfYWJEofVxLcdLOg6xtFGdn5LXesW8Qh-ARXxzI7vJ9Pao6WI',
  },
  {
    id: 6,
    artist: 'Mai Anh',
    time: '3 tuần trước',
    title: 'Dreamy Illustration',
    description: 'Watercolor style portrait 🌸',
    imageUrl: '/6.jpg',
    likes: 245,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUKK5VJuPM-4MzRZnP5tbXte-O9aBFLzItnExO6RGTlmENChxibkGPOTEkn6I93Ut1kszLy4ssUP9vPeccAAYDv0wy25hNIV9R1URHIcsq4mDDgvoBF55T_P_-kOGquuZvswF0ihLfa40h-XBvK18bpGz_0ims6yO383n1fBmwJFtj3NQ8mlAoq1jsIiMJ2UgtmL84tP7TUyjwdYrAtmzuWvoTW3qeML2dyOKhAfQ5swQvyTGcKGfj6-TjPtMNqNtDFn_QhgB_i_0',
    isLiked: true,
  },
];

// ─── FanArtCard Component ──────────────────────────────────────────────────
function FanArtCard({ fanart, onLike }: { fanart: FanArt; onLike: (id: number) => void }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 flex flex-col h-full"
      style={{
        background: 'rgba(15,39,68,0.7)',
        border: '1px solid rgba(56,189,248,0.12)',
        backdropFilter: 'blur(16px)',
        boxShadow: isHovered
          ? '0 25px 50px rgba(0,0,0,0.5), 0 0 0 1px rgba(56,189,248,0.3)'
          : '0 15px 40px rgba(0,0,0,0.4)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div
        className="relative overflow-hidden"
        style={{
          aspectRatio: '4 / 3',
          background: 'rgba(10,22,40,0.6)',
        }}
      >
        <img
          src={fanart.imageUrl}
          alt={fanart.title}
          className="w-full h-full object-cover transition-all duration-700"
          style={{
            opacity: imageLoaded ? 1 : 0,
            transform: isHovered ? 'scale(1.08)' : 'scale(1)',
          }}
          onLoad={() => setImageLoaded(true)}
        />
        {!imageLoaded && (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ color: 'rgba(125,211,252,0.4)' }}
          >
            <span className="text-sm">Loading...</span>
          </div>
        )}
        {/* Overlay gradient */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: 'linear-gradient(to top, rgba(10,22,40,0.8) 0%, transparent 50%)',
            opacity: isHovered ? 1 : 0.6,
          }}
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Title */}
        <h3
          className="font-bold text-lg mb-2"
          style={{
            color: 'rgb(244,244,237)',
            fontFamily: '"Montserrat", sans-serif',
          }}
        >
          {fanart.title}
        </h3>

        {/* Description */}
        {fanart.description && (
          <p
            className="text-sm leading-relaxed mb-4 flex-grow"
            style={{ color: 'rgba(125,211,252,0.65)' }}
          >
            {fanart.description}
          </p>
        )}

        {/* Author & Actions */}
        <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: 'rgba(56,189,248,0.1)' }}>
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full overflow-hidden shrink-0"
              style={{ background: 'rgba(56,189,248,0.15)' }}
            >
              <img
                src={fanart.avatar}
                alt={`${fanart.artist} avatar`}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p
                className="font-bold text-xs"
                style={{ color: 'rgb(244,244,237)' }}
              >
                {fanart.artist}
              </p>
              <p
                className="text-xs"
                style={{ color: 'rgba(125,211,252,0.4)' }}
              >
                {fanart.time}
              </p>
            </div>
          </div>

          <button
            onClick={() => onLike(fanart.id)}
            className="flex items-center gap-1 transition-all duration-200 hover:scale-110"
            style={{ color: fanart.isLiked ? 'rgb(26,187,240)' : 'rgba(125,211,252,0.4)' }}
          >
            <span
              className="text-xl"
              style={{
                fontVariationSettings: fanart.isLiked ? "'FILL' 1" : "'FILL' 0",
              }}
            >
              ♥
            </span>
            <span className="text-sm font-bold">{fanart.likes}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────
export default function FanArtPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [fanarts, setFanarts] = useState<FanArt[]>(INITIAL_FANARTS);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    artist: '',
    title: '',
    description: '',
    imageUrl: '',
  });

  const handleLike = (id: number) => {
    setFanarts((prev) =>
      prev.map((fanart) =>
        fanart.id === id
          ? {
              ...fanart,
              isLiked: !fanart.isLiked,
              likes: fanart.isLiked ? fanart.likes - 1 : fanart.likes + 1,
            }
          : fanart
      )
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.artist.trim() && formData.title.trim() && formData.imageUrl.trim()) {
      const newFanArt: FanArt = {
        id: fanarts.length + 1,
        artist: formData.artist,
        time: 'Vừa xong',
        title: formData.title,
        description: formData.description,
        imageUrl: formData.imageUrl,
        likes: 0,
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUKK5VJuPM-4MzRZnP5tbXte-O9aBFLzItnExO6RGTlmENChxibkGPOTEkn6I93Ut1kszLy4ssUP9vPeccAAYDv0wy25hNIV9R1URHIcsq4mDDgvoBF55T_P_-kOGquuZvswF0ihLfa40h-XBvK18bpGz_0ims6yO383n1fBmwJFtj3NQ8mlAoq1jsIiMJ2UgtmL84tP7TUyjwdYrAtmzuWvoTW3qeML2dyOKhAfQ5swQvyTGcKGfj6-TjPtMNqNtDFn_QhgB_i_0',
      };
      setFanarts([newFanArt, ...fanarts]);
      setFormData({ artist: '', title: '', description: '', imageUrl: '' });
      setShowForm(false);
    }
  };

  return (
    <>
      <Header onMenuClick={() => setIsMenuOpen(true)} />
      {isMenuOpen && <NavigationMenu onClose={() => setIsMenuOpen(false)} />}
      
      <SmoothScroll>
      <div
        className="w-full min-h-screen"
        style={{
          background: 'linear-gradient(135deg, #0c1a2e 0%, #0f2744 40%, #0a1628 100%)',
          fontFamily: '"Hanken Grotesk", Arial, sans-serif',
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

          <main className="px-4 md:px-12 pb-24 pt-6">
            {/* ── Hero Section ── */}
            <section className="mb-16 pt-10 max-w-4xl mx-auto text-center">
              {/* Badge */}
              <div
                className="inline-flex items-center gap-2 px-4 py-1 rounded-full mb-6"
                style={{
                  background: 'rgba(56,189,248,0.12)',
                  border: '1px solid rgba(56,189,248,0.3)',
                  color: 'rgb(125,211,252)',
                }}
              >
                <span className="text-lg">🎨</span>
                <span className="text-xs font-bold uppercase tracking-widest">
                  Community Gallery
                </span>
              </div>

              <h1
                className="mb-4 text-center"
                style={{
                  color: '#f0f8ff',
                  fontSize: 'clamp(36px, 6vw, 64px)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2,
                  fontFamily: '"Montserrat", sans-serif',
                  textShadow: '0 0 60px rgba(56,189,248,0.25)',
                }}
              >
                Fan Art Gallery
              </h1>

              <p
                className="text-lg leading-relaxed mb-8 text-center px-4"
                style={{
                  color: 'rgba(125,211,252,0.65)',
                  maxWidth: '42rem',
                  marginLeft: 'auto',
                  marginRight: 'auto',
                }}
              >
                Khám phá những tác phẩm nghệ thuật tuyệt vời từ cộng đồng fan. Chia sẻ sáng tạo của bạn và truyền cảm hứng cho mọi người! 🎨✨
              </p>

              {/* CTA Button */}
              <button
                onClick={() => setShowForm(!showForm)}
                className="px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, rgb(26,187,240) 0%, rgba(56,189,248,0.7) 100%)',
                  color: 'rgb(12,26,46)',
                  boxShadow: '0 10px 30px rgba(26,187,240,0.35)',
                }}
              >
                {showForm ? '✕ Đóng' : '📤 Đăng Tác Phẩm'}
              </button>
            </section>

            {/* ── Upload Form ── */}
            {showForm && (
              <section className="max-w-2xl mx-auto mb-16">
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl p-8"
                  style={{
                    background: 'rgba(15,39,68,0.7)',
                    border: '1px solid rgba(56,189,248,0.12)',
                    backdropFilter: 'blur(16px)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
                  }}
                >
                  <h3
                    className="text-xl font-bold mb-6"
                    style={{
                      color: 'rgb(244,244,237)',
                      fontFamily: '"Montserrat", sans-serif',
                    }}
                  >
                    Đăng Tác Phẩm Của Bạn
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label
                        className="block text-sm font-bold mb-2 uppercase tracking-wider"
                        style={{ color: 'rgba(125,211,252,0.7)' }}
                      >
                        Tên nghệ sĩ
                      </label>
                      <input
                        type="text"
                        value={formData.artist}
                        onChange={(e) =>
                          setFormData({ ...formData, artist: e.target.value })
                        }
                        required
                        className="w-full px-4 py-3 rounded-xl outline-none transition-all duration-300"
                        style={{
                          background: 'rgba(10,22,40,0.6)',
                          border: '1px solid rgba(56,189,248,0.2)',
                          color: 'rgb(244,244,237)',
                        }}
                        placeholder="Nhập tên của bạn..."
                      />
                    </div>

                    <div>
                      <label
                        className="block text-sm font-bold mb-2 uppercase tracking-wider"
                        style={{ color: 'rgba(125,211,252,0.7)' }}
                      >
                        Tiêu đề tác phẩm
                      </label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) =>
                          setFormData({ ...formData, title: e.target.value })
                        }
                        required
                        className="w-full px-4 py-3 rounded-xl outline-none transition-all duration-300"
                        style={{
                          background: 'rgba(10,22,40,0.6)',
                          border: '1px solid rgba(56,189,248,0.2)',
                          color: 'rgb(244,244,237)',
                        }}
                        placeholder="Đặt tên cho tác phẩm..."
                      />
                    </div>

                    <div>
                      <label
                        className="block text-sm font-bold mb-2 uppercase tracking-wider"
                        style={{ color: 'rgba(125,211,252,0.7)' }}
                      >
                        Mô tả (tùy chọn)
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) =>
                          setFormData({ ...formData, description: e.target.value })
                        }
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl outline-none transition-all duration-300 resize-none"
                        style={{
                          background: 'rgba(10,22,40,0.6)',
                          border: '1px solid rgba(56,189,248,0.2)',
                          color: 'rgb(244,244,237)',
                        }}
                        placeholder="Chia sẻ về tác phẩm của bạn..."
                      />
                    </div>

                    <div>
                      <label
                        className="block text-sm font-bold mb-2 uppercase tracking-wider"
                        style={{ color: 'rgba(125,211,252,0.7)' }}
                      >
                        URL hình ảnh
                      </label>
                      <input
                        type="url"
                        value={formData.imageUrl}
                        onChange={(e) =>
                          setFormData({ ...formData, imageUrl: e.target.value })
                        }
                        required
                        className="w-full px-4 py-3 rounded-xl outline-none transition-all duration-300"
                        style={{
                          background: 'rgba(10,22,40,0.6)',
                          border: '1px solid rgba(56,189,248,0.2)',
                          color: 'rgb(244,244,237)',
                        }}
                        placeholder="https://example.com/image.jpg"
                      />
                      <p className="text-xs mt-2" style={{ color: 'rgba(125,211,252,0.4)' }}>
                        Nhập link hình ảnh từ Imgur, Google Drive, hoặc nguồn khác
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:scale-[1.02]"
                      style={{
                        background:
                          'linear-gradient(135deg, rgb(26,187,240) 0%, rgba(56,189,248,0.7) 100%)',
                        color: 'rgb(12,26,46)',
                        boxShadow: '0 10px 30px rgba(26,187,240,0.35)',
                      }}
                    >
                      Đăng Tác Phẩm
                    </button>
                  </div>
                </form>
              </section>
            )}

            {/* ── Grid Layout ── */}
            <section className="max-w-7xl mx-auto">
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                  gap: '1.5rem',
                }}
              >
                {fanarts.map((fanart) => (
                  <FanArtCard key={fanart.id} fanart={fanart} onLike={handleLike} />
                ))}
              </div>

              {/* Load More Button */}
              <div className="text-center mt-16">
                <button
                  className="px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:scale-105"
                  style={{
                    background: 'rgba(15,39,68,0.7)',
                    border: '1px solid rgba(56,189,248,0.2)',
                    color: 'rgb(125,211,252)',
                    backdropFilter: 'blur(16px)',
                  }}
                >
                  Xem Thêm Tác Phẩm
                </button>
              </div>
            </section>
          </main>
        </div>
      </div>
    </SmoothScroll>
    </>
  );
}
