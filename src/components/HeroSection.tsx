import React, { useLayoutEffect, useRef } from 'react';
import NextRaceCard from './NextRaceCard';
import gsap from 'gsap';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.letter', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: 'power3.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative h-[1710px]" ref={containerRef}>
      <div className="sticky top-0">
        <section className="relative z-[10]">
          <div className="items-center flex justify-center ml-auto mr-auto relative w-full min-h-[855px] pt-0 pb-0">
            <div className="h-screen absolute w-screen left-[0%] top-[0%] right-[0%] bottom-[0%] z-[10]"></div>
            <NextRaceCard />
          </div>
        </section>
        <section className="absolute w-full left-[0%] top-[0%] right-[0%] bottom-[0%]">
          <div className="items-center flex justify-center ml-auto mr-auto w-full min-h-[855px]">
            <div className="relative w-full h-[266.667px]">
              <div className="items-start flex justify-center ml-auto mr-auto absolute left-[0%] top-[-266.667px] right-[0%]">
                <div className="items-center flex flex-col justify-start text-center gap-[22.2222px]">
                  <div className="text-center w-[88px] h-[40.6112px] outline-offset-[-2px]">
                    <div className="text-center">
                      <img
                        src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F3ace99496b8fe1eccbffc4f87b875dd204a08a57.svg?generation=1776330603790505&alt=media"
                        className="inline-block max-w-full object-cover overflow-clip text-center align-middle w-[33.3333px] h-[37.7778px] translate-y-[2.89518e-09px]"
                        style={{ textDecoration: "none" }}
                        alt="Icon"
                      />
                    </div>
                  </div>
                  <div className="flex overflow-clip text-center gap-[11.1111px]">
                    <div
                      aria-label="Message from lando"
                      className="text-center uppercase whitespace-pre-line text-[11.1111px] leading-[11.1111px]"
                      style={{ fontVariationSettings: '"wdth" 100, "wght" 700' }}
                    >
                      {'Message from lando'.split('').map((letter, i) => (
                        <span
                          key={i}
                          className="letter inline-block text-center uppercase"
                          style={{ fontVariationSettings: '"wdth" 100, "wght" 700', textDecoration: "none" }}
                        >
                          {letter === ' ' ? '\u00A0' : letter}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="items-center flex justify-center pointer-events-none absolute w-screen left-[0%] top-[0%] right-[0%] bottom-[0%] z-[10]">
                <div className="items-center flex justify-center pointer-events-none w-[628.889px] h-[406.667px] outline-offset-[-2px]">
                  <div className="relative w-[1244.44px] aspect-[70_/_50] max-w-[800px] z-[5] shrink-[0]">
                    <div className="size-full">
                      <div className="table content-['']" style={{ gridArea: "1 / 1 / 2 / 2" }}></div>
                      <img className="inline-block size-full overflow-clip aspect-[auto_800_/_571]" style={{ textDecoration: "none" }} alt="Hero" />
                      <div className="table content-['']" style={{ gridArea: "1 / 1 / 2 / 2" }}></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute left-[0%] top-[50%] right-[0%]"></div>
            </div>
          </div>
        </section>
      </div>
      <div className="absolute h-[85.5px] left-[0%] top-[0%]"></div>
      <div className="absolute h-[769.5px] left-[0%] top-[85.5px]"></div>
      <div className="pointer-events-none absolute w-px h-[256.5px] left-[0%] bottom-0"></div>
      <div className="h-screen pointer-events-none absolute w-[10px] left-[0%] bottom-0"></div>
    </div>
  );
}
