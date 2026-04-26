import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

export default function MovingBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const blobs = document.querySelectorAll('.blob');
      
      blobs.forEach((blob) => {
        gsap.to(blob, {
          x: 'random(-100, 100)',
          y: 'random(-100, 100)',
          scale: 'random(0.8, 1.2)',
          duration: 'random(10, 20)',
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 'random(0, 5)',
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-[rgb(244,_244,_237)]"
    >
      {/* Abstract Animated Blobs */}
      <div 
        className="blob absolute w-[800px] h-[800px] rounded-full blur-[120px] opacity-[0.15]"
        style={{ 
          background: 'radial-gradient(circle, rgba(178,199,58,1) 0%, rgba(178,199,58,0) 70%)',
          top: '-10%',
          left: '-10%',
        }}
      />
      <div 
        className="blob absolute w-[1000px] h-[1000px] rounded-full blur-[150px] opacity-[0.1]"
        style={{ 
          background: 'radial-gradient(circle, rgba(170,59,255,1) 0%, rgba(170,59,255,0) 70%)',
          bottom: '-20%',
          right: '-10%',
        }}
      />
      <div 
        className="blob absolute w-[600px] h-[600px] rounded-full blur-[100px] opacity-[0.08]"
        style={{ 
          background: 'radial-gradient(circle, rgba(210,255,0,1) 0%, rgba(210,255,0,0) 70%)',
          top: '30%',
          right: '20%',
        }}
      />
      
      {/* Noise Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{ 
          backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")',
          filter: 'contrast(150%) brightness(100%)',
        }}
      />
    </div>
  );
}
