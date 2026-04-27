import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Progress counter animation
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + Math.floor(Math.random() * 5) + 1;
      });
    }, 50);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          onComplete: () => onComplete(),
        });

        tl.to('.loading-text', {
          y: -50,
          opacity: 0,
          duration: 0.8,
          ease: 'power4.inOut',
        })
        .to(containerRef.current, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 1,
          ease: 'power4.inOut',
        }, "-=0.4");
      }, containerRef);

      return () => ctx.revert();
    }
  }, [progress, onComplete]);

  useEffect(() => {
    // Initial entrance for letters
    gsap.fromTo('.letter', 
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.05, ease: 'power4.out' }
    );
  }, []);

  const brandName = "FANCLUB ORANGE".split("");

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-[rgb(17,17,18)] z-[999] flex flex-col items-center justify-center overflow-hidden"
      style={{ clipPath: 'inset(0 0 0 0)' }}
    >
      {/* Decorative lines */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-[20%] left-0 w-full h-[1px] bg-white"></div>
        <div className="absolute top-[40%] left-0 w-full h-[1px] bg-white"></div>
        <div className="absolute top-[60%] left-0 w-full h-[1px] bg-white"></div>
        <div className="absolute top-[80%] left-0 w-full h-[1px] bg-white"></div>
      </div>

      <div ref={textRef} className="relative z-10 flex flex-col items-center gap-8">
        <div className="flex overflow-hidden px-4">
          {brandName.map((char, i) => (
            <span
              key={i}
              className="letter inline-block text-[6vw] md:text-[7vw] font-black leading-none uppercase tracking-tighter"
              style={{ 
                color: char === " " ? "transparent" : (i > 7 ? "#FFB7C5" : "white"),
                width: char === " " ? "2vw" : "auto",
                fontVariationSettings: '"wdth" 100, "wght" 900'
              }}
            >
              {char}
            </span>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4 w-[300px]">
          <div className="w-full h-[2px] bg-white/10 relative overflow-hidden">
            <div 
              className="absolute left-0 top-0 h-full bg-[#FFB7C5] transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="flex justify-between w-full font-mono text-[14px] tracking-widest text-white/50 uppercase">
            <span>System Initialize</span>
            <span>{progress}%</span>
          </div>
        </div>
      </div>

      {/* Background large text shadow */}
      <div className="absolute bottom-[-5vw] left-[-2vw] text-[20vw] font-black text-white/[0.02] leading-none select-none">
        NORRIS
      </div>
    </div>
  );
}
