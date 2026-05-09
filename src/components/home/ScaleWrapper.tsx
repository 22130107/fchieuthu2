import { useEffect, useRef, useState } from 'react';

interface ScaleWrapperProps {
  designWidth: number;
  designHeight?: number; // optional, tự đo nếu không truyền
  children: React.ReactNode;
  className?: string;
}

export default function ScaleWrapper({
  designWidth,
  designHeight,
  children,
  className = '',
}: ScaleWrapperProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [measuredHeight, setMeasuredHeight] = useState(designHeight ?? 0);

  useEffect(() => {
    const update = () => {
      if (!wrapperRef.current || !innerRef.current) return;
      const newScale = wrapperRef.current.offsetWidth / designWidth;
      const contentHeight = innerRef.current.scrollHeight;
      setScale(newScale);
      setMeasuredHeight(contentHeight);
    };

    // Đo ngay lập tức
    update();

    const ro = new ResizeObserver(update);
    if (innerRef.current) ro.observe(innerRef.current);
    if (wrapperRef.current) ro.observe(wrapperRef.current);
    window.addEventListener('resize', update);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [designWidth]);

  const scaledHeight = measuredHeight * scale;

  return (
    <div
      ref={wrapperRef}
      className={className}
      style={{
        width: '100%',
        height: scaledHeight > 0 ? `${scaledHeight}px` : 'auto',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <div
        ref={innerRef}
        style={{
          width: `${designWidth}px`,
          transformOrigin: 'top left',
          transform: `scale(${scale})`,
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        {children}
      </div>
    </div>
  );
}
