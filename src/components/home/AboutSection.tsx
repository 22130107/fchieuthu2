import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScaleWrapper from './ScaleWrapper.tsx';

gsap.registerPlugin(ScrollTrigger);

const DESIGN_WIDTH = 1440;
const DESIGN_HEIGHT = 900;

export default function AboutSection({ darkBg = false }: { darkBg?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const textContainer = containerRef.current?.querySelector('.flex-col.items-center');
      const lineWrappers = gsap.utils.toArray('.about-line-wrapper');
      
      if (textContainer) {
        const tlAbout = gsap.timeline({
          scrollTrigger: {
            trigger: textContainer,
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        });

        lineWrappers.forEach((line: any, i: number) => {
          const pinkBlock = line.querySelector('.pink-block');
          const text = line.querySelector('.text-content');

          tlAbout
            .fromTo(pinkBlock, 
              { scaleX: 0, transformOrigin: 'left' },
              { scaleX: 1, duration: 0.4, ease: 'power2.inOut' },
              i * 0.15 // Tăng từ 0.08 lên 0.15 để chậm hơn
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

  const renderAboutLine = (children: React.ReactNode) => (
    <span className="about-line-wrapper inline-block relative overflow-hidden leading-[1.1]">
      <span className="text-content inline-block opacity-0 translate-y-0">{children}</span>
      <span className="pink-block absolute inset-0 bg-[#FFB7C5] scale-x-0 z-10" />
    </span>
  );

  return (
    <ScaleWrapper designWidth={DESIGN_WIDTH} designHeight={DESIGN_HEIGHT}>
    <section ref={containerRef} className={`${darkBg ? 'bg-black' : 'bg-[rgba(0,0,0,0.75)] backdrop-blur-md'} relative border-t-0`}>
      <div className="ml-auto mr-auto w-full pt-0 pb-0 px-0">
        <div className="items-center flex flex-col justify-start ml-auto mr-auto text-center text-[rgb(221,_225,_210)] w-full pt-[60px] pr-0 pb-[120px] pl-0">
          <div
            className="text-center uppercase flex flex-col items-center whitespace-pre-line text-[90px] tracking-[-1px] leading-[85px]"
            style={{ fontVariationSettings: '"wdth" 93, "wght" 660' }}
          >
            {renderAboutLine(
              <>
                <strong className="text-[rgb(26,187,240)] text-[96px] tracking-[-2px] leading-[80px] font-bold" style={{ fontFamily: "Brier", textShadow: '0 0 20px rgba(26,187,240,0.6)' }}>Redefining</strong> limits,
              </>
            )}
            {renderAboutLine(
              <>
                fighting for <strong className="text-[rgb(26,187,240)] text-[96px] tracking-[-2px] leading-[80px] font-bold" style={{ fontFamily: "Brier", textShadow: '0 0 20px rgba(26,187,240,0.6)' }}>wins</strong>,
              </>
            )}
            {renderAboutLine("bringing it all in")}
            {renderAboutLine("all ways. Defining a")}
            {renderAboutLine(
              <>
                <strong className="text-[rgb(26,187,240)] text-[96px] tracking-[-2px] leading-[80px] font-bold" style={{ fontFamily: "Brier", textShadow: '0 0 20px rgba(26,187,240,0.6)' }}>legacy</strong> in Formula 1
              </>
            )}
            {renderAboutLine("on and off the")}
            {renderAboutLine("track.")}
          </div>
        </div>
      </div>
    </section>
    </ScaleWrapper>
  );
}
