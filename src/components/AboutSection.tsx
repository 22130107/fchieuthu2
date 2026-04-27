import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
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
    <section ref={containerRef} className="bg-[rgba(0,0,0,0.75)] backdrop-blur-md relative border-t-0">
      <div className="ml-auto mr-auto w-full pt-0 pb-0 px-0">
        <div className="items-center flex flex-col justify-start ml-auto mr-auto text-center text-[rgb(221,_225,_210)] gap-[66.6667px] w-full pt-[106.667px] pr-0 pb-[213.333px] pl-0">
          <div className="flex flex-col relative text-center gap-[22.2222px]">
            <div className="relative text-center">
              <div className="flex ml-auto mr-auto relative text-center w-[107.778px] h-[56.6667px] aspect-[6.0625_/_3.1875]">
                <img
                  src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F73b32b0c3eb86f4fc846d9ac6037f8303f1ef76a.png?generation=1776330603766812&alt=media"
                  className="size-full overflow-clip text-center aspect-[auto_107_/_56]"
                  alt="McLaren logo"
                />
              </div>
            </div>
            <div
              className="text-center uppercase whitespace-pre-line text-[11.1111px] leading-[11.1111px]"
              style={{ fontVariationSettings: '"wdth" 100, "wght" 700' }}
            >
              {renderAboutLine("mclaren f1 since 2019")}
            </div>
          </div>
          
          <div
            className="text-center uppercase flex flex-col items-center whitespace-pre-line text-[90px] tracking-[-1px] leading-[85px]"
            style={{ fontVariationSettings: '"wdth" 93, "wght" 660' }}
          >
            {renderAboutLine(
              <>
                <strong className="text-[#FFB7C5] text-[96px] tracking-[-2px] leading-[80px] font-bold" style={{ fontFamily: "Brier" }}>Redefining</strong> limits,
              </>
            )}
            {renderAboutLine(
              <>
                fighting for <strong className="text-[#FFB7C5] text-[96px] tracking-[-2px] leading-[80px] font-bold" style={{ fontFamily: "Brier" }}>wins</strong>,
              </>
            )}
            {renderAboutLine("bringing it all in")}
            {renderAboutLine("all ways. Defining a")}
            {renderAboutLine(
              <>
                <strong className="text-[#FFB7C5] text-[96px] tracking-[-2px] leading-[80px] font-bold" style={{ fontFamily: "Brier" }}>legacy</strong> in Formula 1
              </>
            )}
            {renderAboutLine("on and off the")}
            {renderAboutLine("track.")}
          </div>
        </div>
      </div>
    </section>
  );
}
