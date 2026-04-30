import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Photo {
  label: string;
  src: string;
  alt: string;
  width: string;
  height: string;
}

interface QuoteCard {
  text: string;
  signature: string;
}

export default function PhotoGallery({ darkBg = false }: { darkBg?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const photos: Photo[] = [
    {
      label: 'Qatar, 2024',
      src: '/1.jpg',
      alt: 'Lando Norris',
      width: '180px',
      height: '224px',
    },
    {
      label: 'FIA Prize Giving, 2024',
      src: '/2.jpg',
      alt: 'Lando Norris',
      width: '200px',
      height: '200px',
    },
    {
      label: 'Miami GP, 2024',
      src: '/3.jpg',
      alt: 'Lando Norris',
      width: '450px',
      height: '408px',
    },
    {
      label: 'Monaco, 2023',
      src: '/4.jpg',
      alt: 'Lando Norris',
      width: '210px',
      height: '190px',
    },
    {
      label: 'High Performance Gala, 2024',
      src: '/5.jpg',
      alt: 'Lando Norris',
      width: '220px',
      height: '275px',
    },
    {
      label: 'Barcelona, 2024',
      src: '/6.jpg',
      alt: 'Lando Norris',
      width: '220px',
      height: '275px',
    },
    {
      label: 'Britain, 2025',
      src: '/7.jpg',
      alt: 'Lando Norris',
      width: '330px',
      height: '267px',
    },
    {
      label: 'Battersea, 2024',
      src: '/8.jpg',
      alt: 'Lando Norris',
      width: '190px',
      height: '238px',
    },
  ];

  const quoteCard1: QuoteCard = {
    text: "It doesn't matter where you start, it's how you progress from there.",
    signature: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F58add8bc334bb1b925c18d2e90582238769278a5.svg?generation=1776330603981087&alt=media',
  };

  const quoteCard2: QuoteCard = {
    text: "Since I was 7 years old and had my first experience with kart racing, I've worked tirelessly to make that dream come true.",
    signature: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fba093b6f703db702c00a15eb4da2e63105fb8f73.webp?generation=1776330604108201&alt=media',
  };

  useLayoutEffect(() => {
    let refreshTimer: ReturnType<typeof setTimeout>;

    const ctx = gsap.context(() => {
      if (!trackRef.current || !containerRef.current) return;

      const track = trackRef.current;
      const scrollWidth = track.scrollWidth;
      const viewportWidth = window.innerWidth;
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: () => `+=${scrollWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onLeave: () => {
            const overlay = containerRef.current?.querySelector('.overlay-backdrop') as HTMLElement;
            if (overlay) {
              overlay.style.display = 'none';
            }
          },
          onEnterBack: () => {
            const overlay = containerRef.current?.querySelector('.overlay-backdrop') as HTMLElement;
            if (overlay) {
              overlay.style.display = '';
            }
          },
        },
      });

      // Start slightly in (30% of viewport) to feel more immediate
      tl.fromTo(track, 
        { x: viewportWidth * 0.3 },
        {
          x: () => -(scrollWidth - viewportWidth),
          ease: 'none',
        }
      );

      // Animate overlay to fade out — hoàn toàn trong suốt ở 80% timeline
      const overlayEl = containerRef.current?.querySelector('.overlay-backdrop') as HTMLElement;
      if (overlayEl) {
        tl.to(overlayEl, {
          opacity: 0,
          backdropFilter: 'blur(0px)',
          ease: 'none',
        }, '<');
      }

      // Animate all text elements — scoped vào container này
      const textEls = containerRef.current?.querySelectorAll('.reveal-text');
      if (textEls && textEls.length > 0) {
        tl.to(Array.from(textEls), {
          color: 'rgb(0, 0, 0)',
          ease: 'none',
          onUpdate: function() {
            const progress = tl.progress();
            const r = Math.round(180 - (180 * progress));
            const g = Math.round(184 - (184 * progress));
            const b = Math.round(165 - (165 * progress));
            textEls.forEach((el: any) => {
              el.style.setProperty('color', `rgb(${r}, ${g}, ${b})`, 'important');
            });
          }
        }, 0);
      }

      // Animate text reveals with staggered line-by-line pink block sweep
      const revealElements = gsap.utils.toArray('.reveal-text');
      
      revealElements.forEach((el: any) => {
        const lineWrappers = el.querySelectorAll('.line-wrapper');
        
        const tlText = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            containerAnimation: tl,
            start: 'left 85%',
            toggleActions: 'play none none none',
          }
        });

        lineWrappers.forEach((line: any) => {
          const pinkBlock = line.querySelector('.pink-block');
          const text = line.querySelector('.text-content');

          tlText
            .fromTo(pinkBlock, 
              { scaleX: 0, transformOrigin: 'left' },
              { scaleX: 1, duration: 0.3, ease: 'power2.inOut' }
            )
            .set(text, { opacity: 1 })
            .to(pinkBlock, { 
              scaleX: 0, 
              transformOrigin: 'right', 
              duration: 0.3, 
              ease: 'power2.inOut' 
            });
        });
      });

      // Refresh sau khi tất cả elements đã render để tính đúng offset
      // Dùng setTimeout để đợi F1DriverProfile tính xong chiều cao
      refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 300);
    }, containerRef);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  const renderLines = (lines: string[]) => {
    return lines.map((line, i) => (
      <span key={i} className="line-wrapper block relative overflow-hidden leading-normal">
        <span className="text-content inline-block opacity-0 translate-y-0">{line}</span>
        <span className="pink-block absolute inset-0 bg-[#FFB7C5] scale-x-0 z-10" />
      </span>
    ));
  };

  return (
    <section ref={containerRef} className={`relative overflow-hidden ${darkBg ? 'bg-black' : 'bg-transparent'}`}>
      <div className={`overlay-backdrop absolute inset-0 z-0 ${darkBg ? 'bg-black' : 'bg-[rgba(0,0,0,0.75)] backdrop-blur-md'}`} />
      <div className="flex h-screen items-center sticky top-0 overflow-hidden">
        <div ref={trackRef} className="flex flex-nowrap items-center gap-[150px] px-[20vw] will-change-transform">
          
          {/* Group 1: Qatar (Top) and FIA (Bottom) */}
          <div className="flex flex-col h-[80vh] justify-between shrink-0 gap-[100px]">
            <div className="flex flex-col gap-4 transform rotate-[-1deg] transition-all duration-500 hover:rotate-0 hover:scale-105 group">
              <span className="reveal-text text-[11px] uppercase tracking-widest text-[rgb(180,184,165)] opacity-50 group-hover:opacity-100 transition-opacity">
                {renderLines([photos[0].label])}
              </span>
              <div style={{ width: photos[0].width, height: photos[0].height }} className="shadow-2xl overflow-hidden">
                <img src={photos[0].src} alt={photos[0].alt} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out" />
              </div>
            </div>
            <div className="flex flex-col gap-4 mt-auto transform rotate-[2deg] transition-all duration-500 hover:rotate-0 hover:scale-105 group">
              <span className="reveal-text text-[11px] uppercase tracking-widest text-[rgb(180,184,165)] text-center opacity-50 group-hover:opacity-100 transition-opacity">
                {renderLines([photos[1].label])}
              </span>
              <div style={{ width: photos[1].width, height: photos[1].height }} className="mx-auto shadow-2xl overflow-hidden">
                <img src={photos[1].src} alt={photos[1].alt} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out" />
              </div>
            </div>
          </div>

          {/* Group 2: Quote 1 (Top) and Miami (Bottom) */}
          <div className="flex flex-col h-[85vh] justify-between shrink-0 gap-[50px]">
            <div className="max-w-[320px] pt-[5vh] transform hover:scale-105 transition-transform duration-500">
              <div className="reveal-text text-[28px] leading-[1.1] text-[rgb(180,184,165)] font-serif italic tracking-tight">
                {renderLines([
                  "It doesn't matter where you start,",
                  "it's how you progress from there."
                ])}
              </div>
              <img src={quoteCard1.signature} alt="signature" className="w-[80px] mt-6 filter brightness-150" />
            </div>
            <div className="flex flex-col gap-4 transform rotate-[-0.5deg] transition-all duration-500 hover:rotate-0 hover:scale-105 group">
              <span className="reveal-text text-[11px] uppercase tracking-widest text-[rgb(180,184,165)] text-center opacity-50 group-hover:opacity-100 transition-opacity">
                {renderLines([photos[2].label])}
              </span>
              <div style={{ width: photos[2].width, height: photos[2].height }} className="shadow-2xl overflow-hidden">
                <img src={photos[2].src} alt={photos[2].alt} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out" />
              </div>
            </div>
          </div>

          {/* Group 3: Monaco (Top) and Britain (Bottom) */}
          <div className="flex flex-col h-[70vh] justify-between shrink-0 gap-[150px]">
            <div className="flex flex-col gap-4 self-end transform rotate-[1.5deg] transition-all duration-500 hover:rotate-0 hover:scale-105 group">
              <span className="reveal-text text-[11px] uppercase tracking-widest text-[rgb(180,184,165)] opacity-50 group-hover:opacity-100 transition-opacity">
                {renderLines([photos[3].label])}
              </span>
              <div style={{ width: photos[3].width, height: photos[3].height }} className="shadow-2xl overflow-hidden">
                <img src={photos[3].src} alt={photos[3].alt} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out" />
              </div>
            </div>
            <div className="flex flex-col gap-4 transform rotate-[-1.2deg] transition-all duration-500 hover:rotate-0 hover:scale-105 group">
              <span className="reveal-text text-[11px] uppercase tracking-widest text-[rgb(180,184,165)] opacity-50 group-hover:opacity-100 transition-opacity">
                {renderLines([photos[4].label])}
              </span>
              <div style={{ width: photos[4].width, height: photos[4].height }} className="shadow-2xl overflow-hidden">
                <img src={photos[4].src} alt={photos[4].alt} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out" />
              </div>
            </div>
          </div>

          {/* Group 4: Gala (Top) and Battersea (Bottom) */}
          <div className="flex flex-col h-[75vh] justify-between shrink-0 gap-[80px]">
            <div className="flex flex-col gap-4 self-center transform rotate-[-2deg] transition-all duration-500 hover:rotate-0 hover:scale-105 group">
              <span className="reveal-text text-[11px] uppercase tracking-widest text-[rgb(180,184,165)] text-center opacity-50 group-hover:opacity-100 transition-opacity">
                {renderLines([photos[6].label])}
              </span>
              <div style={{ width: photos[6].width, height: photos[6].height }} className="shadow-2xl overflow-hidden">
                <img src={photos[6].src} alt={photos[6].alt} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out" />
              </div>
            </div>
            <div className="flex flex-col gap-4 mt-auto transform rotate-[1deg] transition-all duration-500 hover:rotate-0 hover:scale-105 group">
              <span className="reveal-text text-[11px] uppercase tracking-widest text-[rgb(180,184,165)] opacity-50 group-hover:opacity-100 transition-opacity">
                {renderLines([photos[7].label])}
              </span>
              <div style={{ width: photos[7].width, height: photos[7].height }} className="shadow-2xl overflow-hidden">
                <img src={photos[7].src} alt={photos[7].alt} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out" />
              </div>
            </div>
          </div>

          {/* Group 5: Barcelona (Full) and Quote 2 */}
          <div className="flex items-end shrink-0 gap-[50px] pb-[5vh]">
            <div className="flex flex-col gap-4 transform rotate-[0.8deg] transition-all duration-500 hover:rotate-0 hover:scale-105 group">
              <span className="reveal-text text-[11px] uppercase tracking-widest text-[rgb(180,184,165)] opacity-50 group-hover:opacity-100 transition-opacity">
                {renderLines([photos[5].label])}
              </span>
              <div style={{ width: photos[5].width, height: photos[5].height }} className="shadow-2xl overflow-hidden">
                <img src={photos[5].src} alt={photos[5].alt} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out" />
              </div>
            </div>
            <div className="max-w-[400px] pb-[20px] transform hover:scale-105 transition-transform duration-500">
              <div className="reveal-text text-[26px] leading-[1.2] text-[rgb(180,184,165)] font-serif italic">
                {renderLines([
                  "Since I was 7 years old and had my first",
                  "experience with kart racing, I've worked",
                  "tirelessly to make that dream come true."
                ])}
              </div>
              <img src={quoteCard1.signature} alt="signature" className="w-[80px] mt-6 filter brightness-150" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
