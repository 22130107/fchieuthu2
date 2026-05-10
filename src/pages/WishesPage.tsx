import { useState } from 'react';
import Header from '../components/home/Header.tsx';
import NavigationMenu from '../components/home/NavigationMenu.tsx';
import SmoothScroll from '../components/home/SmoothScroll.tsx';
import Particles from '../components/home/Particles.tsx';

// ─── Wish Data ─────────────────────────────────────────────────────────────
interface Wish {
  id: number;
  name: string;
  time: string;
  message: string;
  likes: number;
  emoji: string;
  avatar: string;
  isLiked?: boolean;
}

const INITIAL_WISHES: Wish[] = [
  {
    id: 1,
    name: 'Minh Anh',
    time: '2 giờ trước',
    message: 'Album mới thực sự chạm đến cảm xúc của mình. Cảm ơn Muse vì đã luôn tạo ra những giai điệu tuyệt vời như thế này! ✨💙',
    likes: 42,
    emoji: '🎹',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUKK5VJuPM-4MzRZnP5tbXte-O9aBFLzItnExO6RGTlmENChxibkGPOTEkn6I93Ut1kszLy4ssUP9vPeccAAYDv0wy25hNIV9R1URHIcsq4mDDgvoBF55T_P_-kOGquuZvswF0ihLfa40h-XBvK18bpGz_0ims6yO383n1fBmwJFtj3NQ8mlAoq1jsIiMJ2UgtmL84tP7TUyjwdYrAtmzuWvoTW3qeML2dyOKhAfQ5swQvyTGcKGfj6-TjPtMNqNtDFn_QhgB_i_0',
    isLiked: true,
  },
  {
    id: 2,
    name: 'Hoàng Nam',
    time: 'Hôm qua',
    message: 'Chờ đợi concert tiếp theo của bạn! Hy vọng sẽ sớm được nghe live bản phối mới. Fighting! 🎸🔥',
    likes: 18,
    emoji: '🌟',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrgPwVdxx0OdSgPpbJCINxjCnzj2Alm63O94RPp9xxBOPYDK9nLW6Pz53AK7dUeTc3XeBzc5etSZaB2QOl8i-UCiIqFifmwVONDQjcm3tcvjQw5jG0UMPm88A_U20HvbVv8H1x8BsD7rtrPd8e39vq4dJ_1lCe5JD5R6JB_BhXJ_t5Ld0GYy7Ypuw5NDcy2D6ezEYhbzPw_jJ4cVvZw7dv7Bf4EHPC7PoIFzk6N2gPv0L4KMlJDNLPujvRd3dJoDYDMRf0T6Q_hug',
  },
  {
    id: 3,
    name: 'Thanh Thảo',
    time: '3 ngày trước',
    message: 'Những bức ảnh trong Press Kit đẹp quá, nhìn rất chuyên nghiệp mà vẫn giữ được cái chất riêng của artist. Mãi ủng hộ! ☁️',
    likes: 105,
    emoji: '📸',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1emnX8bk7cf0bzgycDsOMcL-6ZtB1PvADP-MCUG9GNwi7AyfabxHrWnZV1evcI8YirplJdmlc2evTEIFwKoAk5fK5ZZ6VlKg3aeNFUOKR1e3fy2hWrmFNHfQ46qzz-wPBnIebNoFPfKc0PBC3i5QBts4qcMcB84usB0NSHGbskRHzUBfcp68Jip6nve6Qn1uEkpVvPV1cBVDJZjIP6JM_mWQDzfW1DkGojVTecoZ_kedxWdeJGdO8lzCZwK-9nvLjusfXCuca6WM',
    isLiked: true,
  },
  {
    id: 4,
    name: 'Quốc Trung',
    time: '1 tuần trước',
    message: 'Thiết kế trang web này quá xịn xò. Mood cực kỳ hợp với âm nhạc của Muse luôn. 10 điểm không có nhưng! 🎈',
    likes: 67,
    emoji: '💻',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWkmBqm4YNcRwI3EGxnZgisONf2RA_FDeJDGvW8Wa_HqOfKmeSXekm5YB-OlmMQhufNpC-PteEiHBB1oUxEQZyi3yf17fpsW77xsE2zzgL5GSxs1rm_FStS07srxWV4Yz8MbAqPlTH6Zk65ApF0Bxv0AnSaNE_5359Rx77DW21Qxd_yEl0NEkxFhXiVfKmbZQ-jzvyPDpvn4Ok4MLOTnmawUurw6dfYWJEofVxLcdLOg6xtFGdn5LXesW8Qh-ARXxzI7vJ9Pao6WI',
    isLiked: true,
  },
  {
    id: 5,
    name: 'Khánh Linh',
    time: '2 tuần trước',
    message: 'Gửi ngàn trái tim đến team Professional Muse! Các bạn là nguồn cảm hứng lớn nhất của mình trong học tập và công việc. Yêu cả nhà! 💙✨',
    likes: 214,
    emoji: '🌈',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmh23sI3Xpz-gHu48lWXwxSTSVnja1Y4zHlTSFIfUS9hVzWUHZSnsieLt-DvUZbhvvBnqHtWNI9wXGKSL9kvWTLVsuo2s47u0TZSw_xpMKLIrQPstTvY_0Xe8C9pCf_PC_z00U5zLITjjseGHzBD4rChnlxXIX2qLxXpSB7k4R5GUMW_uU98ighIZt3HQVEDlK-ThqgS0hRvH7eRTw69BKcP_NfaQmkzaU7NBIhV_ixeG0QO6lCIBswKNYSyhOYEXYfs7XsUXO_oQ',
    isLiked: true,
  },
];

// ─── WishCard Component ─────────────────────────────────────────────────────
function WishCard({ wish, onLike }: { wish: Wish; onLike: (id: number) => void }) {
  const isPrimary = wish.id % 2 === 1;

  return (
    <div
      className="rounded-xl p-8 transition-all duration-300 hover:-translate-y-1 hover:rotate-[0.5deg] flex flex-col h-full"
      style={{
        background: isPrimary ? 'rgba(255,255,255,0.95)' : 'rgba(239,244,255,0.95)',
        border: `1px solid ${isPrimary ? 'rgba(0,90,183,0.15)' : 'rgba(56,189,248,0.15)'}`,
        borderLeft: `4px solid ${isPrimary ? 'rgb(0,90,183)' : 'rgb(125,211,252)'}`,
        boxShadow: '0 15px 30px rgba(0,127,255,0.08)',
      }}
    >
      {/* Author row */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-10 h-10 rounded-full overflow-hidden shrink-0"
          style={{ background: 'rgba(213,227,252,1)' }}
        >
          <img
            src={wish.avatar}
            alt={`${wish.name} avatar`}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h4
            className="font-bold text-sm"
            style={{ color: 'rgb(13,28,46)' }}
          >
            {wish.name}
          </h4>
          <p
            className="text-xs uppercase tracking-wider"
            style={{ color: 'rgba(65,71,84,0.6)' }}
          >
            {wish.time}
          </p>
        </div>
      </div>

      {/* Message - flex-grow để chiếm hết không gian còn lại */}
      <p
        className="text-sm leading-relaxed mb-6 italic flex-grow"
        style={{ color: 'rgba(65,71,84,0.85)' }}
      >
        {wish.message}
      </p>

      {/* Footer */}
      <div
        className="flex justify-between items-center border-t pt-4"
        style={{ borderColor: 'rgba(213,227,252,0.5)' }}
      >
        <button
          onClick={() => onLike(wish.id)}
          className="flex items-center gap-1 transition-all duration-200 hover:scale-110"
          style={{ color: wish.isLiked ? 'rgb(0,90,183)' : 'rgba(65,71,84,0.4)' }}
        >
          <span
            className="text-lg"
            style={{
              fontVariationSettings: wish.isLiked ? "'FILL' 1" : "'FILL' 0",
            }}
          >
            ♥
          </span>
          <span className="text-xs font-bold tracking-wider">{wish.likes}</span>
        </button>
        <span className="text-2xl">{wish.emoji}</span>
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────
export default function WishesPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [wishes, setWishes] = useState<Wish[]>(INITIAL_WISHES);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    message: '',
    emoji: '💙',
  });

  const handleLike = (id: number) => {
    setWishes((prev) =>
      prev.map((wish) =>
        wish.id === id
          ? {
              ...wish,
              isLiked: !wish.isLiked,
              likes: wish.isLiked ? wish.likes - 1 : wish.likes + 1,
            }
          : wish
      )
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim() && formData.message.trim()) {
      const newWish: Wish = {
        id: wishes.length + 1,
        name: formData.name,
        time: 'Vừa xong',
        message: formData.message,
        likes: 0,
        emoji: formData.emoji,
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUKK5VJuPM-4MzRZnP5tbXte-O9aBFLzItnExO6RGTlmENChxibkGPOTEkn6I93Ut1kszLy4ssUP9vPeccAAYDv0wy25hNIV9R1URHIcsq4mDDgvoBF55T_P_-kOGquuZvswF0ihLfa40h-XBvK18bpGz_0ims6yO383n1fBmwJFtj3NQ8mlAoq1jsIiMJ2UgtmL84tP7TUyjwdYrAtmzuWvoTW3qeML2dyOKhAfQ5swQvyTGcKGfj6-TjPtMNqNtDFn_QhgB_i_0',
      };
      setWishes([newWish, ...wishes]);
      setFormData({ name: '', message: '', emoji: '💙' });
      setShowForm(false);
    }
  };

  const emojiOptions = ['💙', '✨', '🎵', '🎹', '🌟', '📸', '💻', '🌈', '🎸', '🔥'];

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
                <span className="text-lg">♥</span>
                <span className="text-xs font-bold uppercase tracking-widest">
                  Góc Nhỏ Kỷ Niệm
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
                Lời Chúc Từ Trái Tim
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
                Cảm ơn bạn đã luôn đồng hành cùng hành trình sáng tạo của Muse. Hãy để lại
                những tâm tư, lời nhắn nhủ hay đơn giản là một lời chào nhé! 💙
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
                {showForm ? '✕ Đóng' : '✎ Viết Lời Chúc'}
              </button>
            </section>

            {/* ── Message Form ── */}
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
                    Gửi Lời Chúc Của Bạn
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label
                        className="block text-sm font-bold mb-2 uppercase tracking-wider"
                        style={{ color: 'rgba(125,211,252,0.7)' }}
                      >
                        Tên của bạn
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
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
                        Lời nhắn
                      </label>
                      <textarea
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        required
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl outline-none transition-all duration-300 resize-none"
                        style={{
                          background: 'rgba(10,22,40,0.6)',
                          border: '1px solid rgba(56,189,248,0.2)',
                          color: 'rgb(244,244,237)',
                        }}
                        placeholder="Chia sẻ suy nghĩ của bạn..."
                      />
                    </div>

                    <div>
                      <label
                        className="block text-sm font-bold mb-2 uppercase tracking-wider"
                        style={{ color: 'rgba(125,211,252,0.7)' }}
                      >
                        Chọn emoji
                      </label>
                      <div className="flex gap-2 flex-wrap">
                        {emojiOptions.map((emoji) => (
                          <button
                            key={emoji}
                            type="button"
                            onClick={() => setFormData({ ...formData, emoji })}
                            className="w-12 h-12 rounded-xl text-2xl transition-all duration-200 hover:scale-110"
                            style={{
                              background:
                                formData.emoji === emoji
                                  ? 'rgba(56,189,248,0.2)'
                                  : 'rgba(10,22,40,0.6)',
                              border: `2px solid ${
                                formData.emoji === emoji
                                  ? 'rgb(56,189,248)'
                                  : 'rgba(56,189,248,0.15)'
                              }`,
                            }}
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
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
                      Gửi Lời Chúc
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
                {wishes.map((wish) => (
                  <WishCard key={wish.id} wish={wish} onLike={handleLike} />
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
                  Xem Thêm Lời Chúc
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
