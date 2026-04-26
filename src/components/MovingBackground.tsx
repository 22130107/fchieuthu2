import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

export default function MovingBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const blobs = document.querySelectorAll('.blob');
      
      blobs.forEach((blob) => {
        gsap.to(blob, {
          x: 'random(-200, 200)',
          y: 'random(-200, 200)',
          rotation: 'random(0, 360)',
          scale: 'random(1, 1.5)',
          duration: 'random(15, 25)',
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 'random(0, 10)',
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-transparent"
    >
      {/* Abstract Animated Blobs */}
      <div 
        className="blob absolute w-[900px] h-[900px] rounded-full blur-[100px] opacity-[0.3]"
        style={{ 
          background: 'radial-gradient(circle, rgba(178,199,58,0.8) 0%, rgba(178,199,58,0) 70%)',
          top: '-20%',
          left: '-20%',
        }}
      />
      <div 
        className="blob absolute w-[1200px] h-[1200px] rounded-full blur-[140px] opacity-[0.2]"
        style={{ 
          background: 'radial-gradient(circle, rgba(170,59,255,0.6) 0%, rgba(170,59,255,0) 70%)',
          bottom: '-30%',
          right: '-15%',
        }}
      />
      <div 
        className="blob absolute w-[700px] h-[700px] rounded-full blur-[90px] opacity-[0.25]"
        style={{ 
          background: 'radial-gradient(circle, rgba(210,255,0,0.7) 0%, rgba(210,255,0,0) 70%)',
          top: '20%',
          right: '10%',
        }}
      />
      <div 
        className="blob absolute w-[800px] h-[800px] rounded-full blur-[110px] opacity-[0.15]"
        style={{ 
          background: 'radial-gradient(circle, rgba(255,100,50,0.5) 0%, rgba(255,100,50,0) 70%)',
          bottom: '10%',
          left: '30%',
        }}
      />
      
      {/* Noise Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.05]"
        style={{ 
          backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")',
          filter: 'contrast(170%) brightness(1000%)',
        }}
      />
    </div>
  );
}
