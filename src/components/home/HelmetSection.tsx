import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScaleWrapper from './ScaleWrapper.tsx';

gsap.registerPlugin(ScrollTrigger);

const DESIGN_WIDTH = 1440;
const DESIGN_HEIGHT = 1100;

const ImageWithHover = ({ defaultImg, hoverImg, alt }: { defaultImg: string; hoverImg: string; alt: string }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="relative aspect-square"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={defaultImg}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${isHovered ? 'opacity-0' : 'opacity-100'}`}
        alt={alt}
      />
      <img
        src={hoverImg}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${isHovered ? 'opacity-100' : 'opacity-0'}`}
        alt={alt}
      />
    </div>
  );
};

export default function HelmetSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const textContainer = containerRef.current?.querySelector('.grid.w-full');
      const lineWrappers = gsap.utils.toArray('.helmet-line-wrapper');
      
      if (textContainer) {
        const tlHelmet = gsap.timeline({
          scrollTrigger: {
            trigger: textContainer,
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        });

        lineWrappers.forEach((line: any, i: number) => {
          const pinkBlock = line.querySelector('.pink-block');
          const text = line.querySelector('.text-content');

          tlHelmet
            .fromTo(pinkBlock, 
              { scaleX: 0, transformOrigin: 'left' },
              { scaleX: 1, duration: 0.4, ease: 'power2.inOut' },
              i * 0.15
            )
            .set(text, { opacity: 1 }, ">-0.2")
            .to(pinkBlock, { 
              scaleX: 0, 
              transformOrigin: 'right', 
              duration: 0.4, 
              ease: 'power2.inOut' 
            }, ">");
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const renderHelmetLine = (children: React.ReactNode) => (
    <span className="helmet-line-wrapper inline-block relative overflow-hidden">
      <span className="text-content inline-block opacity-0">{children}</span>
      <span className="pink-block absolute inset-0 bg-[#FFB7C5] scale-x-0 z-10" />
    </span>
  );

  return (
    <ScaleWrapper designWidth={DESIGN_WIDTH} designHeight={DESIGN_HEIGHT}>
      <div ref={containerRef} className="bg-[rgb(17,_17,_18)]">
      <section className="relative z-[6]">
        <div className="ml-auto mr-auto relative w-full pt-[44.4444px] pb-[22.2222px]">
          <div className="grid w-full grid-rows-[auto] gap-[normal_22.2222px] auto-cols-[1fr]" style={{ gridTemplateColumns: '23.55% 23.55% 23.55% 23.55%' }}>
            <div className="items-start flex flex-col justify-start" style={{ gridArea: '1 / 1 / 2 / 3' }}>
              <h2
                aria-label="Helmets"
                className="font-bold uppercase whitespace-pre-line text-[80px] tracking-[-2.22222px] leading-[70.88px]"
                style={{ fontVariationSettings: '"wdth" 93, "wght" 750' }}
              >
                {renderHelmetLine("Helmets")}
              </h2>
              <h2
                aria-label="Hall of Fame"
                className="font-bold uppercase whitespace-pre-line text-[80px] tracking-[-2.22222px] leading-[70.88px]"
                style={{ fontVariationSettings: '"wdth" 93, "wght" 750' }}
              >
                <span className="uppercase text-[rgb(26,187,240)] text-[83.3333px] leading-[73.8333px]" style={{ fontFamily: 'Brier, Arial, sans-serif', fontVariationSettings: '"wdth" 93, "wght" 750', textShadow: '0 0 20px rgba(26,187,240,0.6)' }}>
                  {renderHelmetLine("Hall of Fame")}
                </span>
              </h2>
            </div>
            <div className="items-start justify-start text-[rgb(185,_187,_173)]" style={{ gridArea: '1 / 3 / 2 / 4' }}>
              <p
                aria-label="From his iconic blobs to innovative one-off designs, Lando has always been passionate about designing innovative and memorable helmets."
                className="whitespace-pre-line text-[22.2222px] tracking-[-0.222222px] leading-[27.7778px]"
                style={{ fontVariationSettings: '"wdth" 100, "wght" 500' }}
              >
                {renderHelmetLine("From his iconic blobs to innovative one-off")}
                <br />
                {renderHelmetLine("designs, Lando has always been")}
                <br />
                {renderHelmetLine("passionate about designing innovative")}
                <br />
                {renderHelmetLine("and memorable helmets.")}
              </p>
            </div>
          </div>
          <div className="h-[155.556px]"></div>
          <div role="list" className="grid-cols-4 grid grid-rows-[auto] gap-[22.2222px] auto-cols-[1fr]">
            {Array.from({ length: 12 }, (_, i) => {
              const imageNumber = i + 12;
              const hoverImageNumber = i + 1;
              const row = Math.floor(i / 4) + 1;
              const col = (i % 4) + 1;
              return (
                <div
                  key={imageNumber}
                  role="listitem"
                  className="relative border border-gray-700 rounded-lg overflow-hidden hover:border-[rgb(26,187,240)] transition-colors duration-300"
                  style={{ gridArea: `${row} / ${col} / ${row + 1} / ${col + 1}` }}
                >
                  <ImageWithHover
                    defaultImg={`/${imageNumber}.jpg`}
                    hoverImg={`/${hoverImageNumber}.jpg`}
                    alt={`Helmet ${imageNumber}`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>
      </div>
    </ScaleWrapper>
  );
}
