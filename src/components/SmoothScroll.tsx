import { useEffect } from 'react';
import Lenis from 'lenis';

interface SmoothScrollProps {
  children: React.ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  useEffect(() => {
    // Khởi tạo Lenis với cấu hình tùy chỉnh
    const lenis = new Lenis({
      duration: 1.2, // Thời gian cuộn (giây) - càng cao càng chậm
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Easing function mượt mà
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true, // Bật smooth scrolling cho chuột
      wheelMultiplier: 1, // Độ nhạy của chuột (1 = bình thường)
      smoothTouch: false, // Tắt smooth cho touch để tránh lag trên mobile
      touchMultiplier: 2,
      infinite: false,
    });

    // Animation loop
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Cleanup
    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
