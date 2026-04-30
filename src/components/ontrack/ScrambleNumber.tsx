import { useEffect, useRef, useState } from 'react';

interface ScrambleNumberProps {
  value: number | string;
  duration?: number;       // ms tổng thời gian scramble
  fps?: number;            // số lần đổi mỗi giây
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode; // nội dung thêm sau số (vd: suffix)
}

/**
 * Hiển thị số thay đổi liên tục (scramble) rồi dừng lại ở giá trị thực
 * khi element vào viewport.
 */
export function ScrambleNumber({
  value,
  duration = 900,
  fps = 20,
  className = '',
  style,
  children,
}: ScrambleNumberProps) {
  const [display, setDisplay] = useState<string>('0');
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const hasPlayed = useRef(false);

  const target = String(value);
  // Chỉ scramble phần số, giữ nguyên ký tự không phải số
  const isNumeric = /^\d+(\.\d+)?$/.test(target);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasPlayed.current) {
          hasPlayed.current = true;
          observer.disconnect();
          runScramble();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function runScramble() {
    const totalFrames = Math.round((duration / 1000) * fps);
    const interval = duration / totalFrames;
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;

      if (frame >= totalFrames) {
        clearInterval(timer);
        setDisplay(target);
        setDone(true);
        return;
      }

      if (isNumeric) {
        // Scramble số: random trong khoảng hợp lý, dần tiến về target
        const targetNum = parseFloat(target);
        const maxDigits = target.replace('.', '').length;
        const hasDecimal = target.includes('.');

        if (hasDecimal) {
          const [intPart, decPart] = target.split('.');
          const randInt = Math.floor(Math.random() * Math.pow(10, intPart.length));
          const randDec = Math.floor(Math.random() * Math.pow(10, decPart.length))
            .toString()
            .padStart(decPart.length, '0');
          // Ở 70% cuối, bắt đầu tiến về giá trị thực
          if (progress > 0.6) {
            const lerped = targetNum + (Math.random() - 0.5) * targetNum * (1 - progress) * 0.5;
            const lerpedStr = Math.max(0, lerped).toFixed(decPart.length);
            setDisplay(lerpedStr);
          } else {
            setDisplay(`${randInt}.${randDec}`);
          }
        } else {
          const max = Math.pow(10, maxDigits);
          if (progress > 0.6) {
            // Tiến dần về target
            const targetN = parseInt(target);
            const rand = targetN + Math.round((Math.random() - 0.5) * targetN * (1 - progress) * 2);
            setDisplay(String(Math.max(0, rand)));
          } else {
            setDisplay(String(Math.floor(Math.random() * max)));
          }
        }
      } else {
        // Scramble ký tự: random từng ký tự
        const chars = '0123456789';
        const scrambled = target
          .split('')
          .map((ch) => (/\d/.test(ch) ? chars[Math.floor(Math.random() * chars.length)] : ch))
          .join('');
        setDisplay(scrambled);
      }
    }, interval);
  }

  return (
    <span ref={ref} className={className} style={style}>
      {display}
      {done && children}
    </span>
  );
}
