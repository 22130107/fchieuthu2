import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router'
import Lenis from 'lenis'
import './index.css'
import App from './App.tsx'
import OnTrackPage from './pages/OnTrackPage.tsx'
import LetterPage from './pages/LetterPage.tsx'
import SocialPage from './pages/SocialPage.tsx'
import ProjectsPage from './pages/ProjectsPage.tsx'
import FanArtPage from './pages/Sportify.tsx'
import HubPage from './pages/HubPage.tsx'
import WishesPage from './pages/WishesPage.tsx'
import FanArtGalleryPage from './pages/FanArtPage.tsx'
import AuthPage from './pages/AuthPage.tsx'
import ProfilePage from './pages/ProfilePage.tsx'
import AdminPage from './pages/AdminPage.tsx'

// Khởi tạo Lenis một lần duy nhất cho toàn app
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  gestureOrientation: 'vertical',
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 2,
  infinite: false,
});

// Export lenis instance để có thể truy cập từ components khác
(window as any).lenis = lenis;

function raf(time: number) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Dùng Lenis scrollTo để scroll mượt về top, không gây giựt
    lenis.scrollTo(0, { immediate: true });
  }, [pathname]);
  return null;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/on-track" element={<OnTrackPage />} />
        <Route path="/letter" element={<LetterPage />} />
        <Route path="/social" element={<SocialPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/spotifly" element={<FanArtPage />} />
        <Route path="/hub" element={<HubPage />} />
        <Route path="/wishes" element={<WishesPage />} />
        <Route path="/fanart" element={<FanArtGalleryPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
