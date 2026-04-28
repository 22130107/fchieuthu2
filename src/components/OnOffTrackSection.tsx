import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function OnOffTrackSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const textContainer = containerRef.current?.querySelector('.items-center.flex.justify-center');
      const lineWrappers = gsap.utils.toArray('.onoff-line-wrapper');
      
      if (textContainer) {
        const tlOnOff = gsap.timeline({
          scrollTrigger: {
            trigger: textContainer,
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        });

        lineWrappers.forEach((line: any, i: number) => {
          const yellowBlock = line.querySelector('.yellow-block');
          const text = line.querySelector('.text-content');

          tlOnOff
            .fromTo(yellowBlock, 
              { scaleX: 0, transformOrigin: 'left' },
              { scaleX: 1, duration: 0.4, ease: 'power2.inOut' },
              i * 0.15
            )
            .set(text, { opacity: 1 }, ">-0.2")
            .to(yellowBlock, { 
              scaleX: 0, 
              transformOrigin: 'right', 
              duration: 0.4, 
              ease: 'power2.inOut' 
            }, ">");
        });
      }

      // Animate side images
      gsap.from('.left-image', {
        scrollTrigger: {
          trigger: '.left-image',
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });

      gsap.from('.right-image', {
        scrollTrigger: {
          trigger: '.right-image',
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        x: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const renderOnOffLine = (children: React.ReactNode) => (
    <span className="onoff-line-wrapper inline-block relative overflow-hidden">
      <span className="text-content inline-block opacity-0">{children}</span>
      <span className="yellow-block absolute inset-0 bg-[#FFB7C5] scale-x-0 z-10" />
    </span>
  );

  return (
    <div ref={containerRef} className="relative">
      <div className="sticky top-0">
        <section className="text-[rgb(40,_44,_32)]">
          <div className="ml-auto mr-auto relative w-full pt-0 pr-[22.2222px] pb-0 pl-[22.2222px]">
            <div className="items-center flex justify-center relative min-h-[855px] z-[10]">
              <div className="flex gap-[66.6667px]">
                {/* ON TRACK */}
                <div className="items-end flex flex-col justify-start text-right gap-[22.2222px] translate-x-[-1.7496e-08px]">
                  <div className="relative text-right">
                    <h2
                      aria-label="ON"
                      className="font-bold text-right uppercase whitespace-pre-line text-[130px] tracking-[-3.88889px] leading-[105.3px] text-[#FFB7C5]"
                      style={{ fontFamily: 'Brier, Arial, sans-serif', fontVariationSettings: '"wdth" 93, "wght" 750' }}
                    >
                      {renderOnOffLine("ON")}
                    </h2>
                    <h2
                      aria-label="TRACK"
                      className="font-bold text-right uppercase whitespace-pre-line text-[124.444px] tracking-[-4.44444px] leading-[105.778px]"
                      style={{ fontVariationSettings: '"wdth" 93, "wght" 750' }}
                    >
                      {renderOnOffLine("TRACK")}
                    </h2>
                    <div className="absolute text-right w-[283.399px] h-[215.556px] top-[0%] right-[-17.7778px] bottom-[0%] z-[10]">
                      <div className="table text-right content-['']" style={{ gridArea: '1 / 1 / 2 / 2' }}></div>
                      <img
                        src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F3201fd8b55b338ad42d7a328fbeb9556aa50b1d8.png?generation=1776330604310126&alt=media"
                        className="inline-block size-full overflow-clip text-right aspect-[auto_283_/_215]"
                        style={{ textDecoration: 'none' }}
                        alt="Graphic"
                      />
                      <div className="table text-right content-['']" style={{ gridArea: '1 / 1 / 2 / 2' }}></div>
                    </div>
                  </div>
                  <div className="flex flex-col text-right w-[373.333px] mt-[22.2222px]">
                    <p
                      aria-label="Most recent results, career stats and photos from trackside."
                      className="text-right whitespace-pre-line text-[22.2222px] tracking-[-0.222222px] leading-[27.7778px]"
                      style={{ fontVariationSettings: '"wdth" 100, "wght" 500' }}
                    >
                      <span
                        className="inline-block relative text-right"
                        style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 100, "wght" 500', textDecoration: 'none' }}
                      >
                        {renderOnOffLine(<>Most recent <strong className="font-bold text-right" style={{ fontVariationSettings: '"wdth" 100, "wght" 500' }}>results</strong>, career stats</>)}
                      </span>
                      <br />
                      <span
                        className="inline-block relative text-right"
                        style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 100, "wght" 500', textDecoration: 'none' }}
                      >
                        {renderOnOffLine("and photos from trackside.")}
                      </span>
                    </p>
                  </div>
                  <div className="text-right">
                    <a
                      href="https://landonorris.com/on-track"
                      className="items-center aspect-square border flex justify-center max-w-full text-right w-[66.6667px] h-[66.6667px] bg-[#FFB7C5] border-[#FFB7C5] pt-0 pr-[17.7778px] pb-0 pl-[17.7778px] rounded-[0.6rem]"
                    >
                      <div className="items-center flex justify-center text-right gap-[11.1111px]">
                        <div className="items-center aspect-square flex justify-center relative text-right w-[21.3333px]">
                          <div className="aspect-square flex pointer-events-none text-right h-[17.7778px] rotate-180">
                            <div className="table pointer-events-none text-right content-['']" style={{ gridArea: '1 / 1 / 2 / 2' }}></div>
                            <img
                              src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F91979b02c33ab72dd4b7289e7d8dbd2c1bcedf48.png?generation=1776330604302170&alt=media"
                              className="size-full overflow-clip pointer-events-none text-right aspect-[auto_17_/_17]"
                              alt="Arrow"
                            />
                            <div className="table pointer-events-none text-right content-['']" style={{ gridArea: '1 / 1 / 2 / 2' }}></div>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>

                {/* OFF TRACK */}
                <div className="items-start flex flex-col justify-start text-left gap-[22.2222px] translate-x-[2.02678e-08px]">
                  <div className="relative text-left">
                    <h2
                      aria-label="OFF"
                      className="font-bold text-left uppercase whitespace-pre-line text-[130px] tracking-[-3.88889px] leading-[105.3px]"
                      style={{ fontFamily: 'Brier, Arial, sans-serif', fontVariationSettings: '"wdth" 93, "wght" 750' }}
                    >
                      {renderOnOffLine("OFF")}
                    </h2>
                    <h2
                      aria-label="TRACK"
                      className="font-bold text-left uppercase whitespace-pre-line text-[124.444px] tracking-[-4.44444px] leading-[105.778px]"
                      style={{ fontVariationSettings: '"wdth" 93, "wght" 750' }}
                    >
                      {renderOnOffLine("TRACK")}
                    </h2>
                  </div>
                  <div className="items-start flex flex-col justify-start text-left w-[373.333px] mt-[22.2222px]">
                    <p
                      aria-label="Campaigns, shoots and other such promotional materials for fans"
                      className="text-left whitespace-pre-line text-[22.2222px] tracking-[-0.222222px] leading-[27.7778px]"
                      style={{ fontVariationSettings: '"wdth" 100, "wght" 500' }}
                    >
                      <span
                        className="inline-block relative text-left"
                        style={{ clipPath: 'inset(0px 0px 0px 0%)', fontVariationSettings: '"wdth" 100, "wght" 500', textDecoration: 'none' }}
                      >
                        {renderOnOffLine(<><strong className="font-bold text-left" style={{ fontVariationSettings: '"wdth" 100, "wght" 500' }}>Campaigns</strong>, shoots and other such</>)}
                      </span>
                      <br />
                      <span
                        className="inline-block relative text-left"
                        style={{ clipPath: 'inset(0px 0px 0px 0%)', fontVariationSettings: '"wdth" 100, "wght" 500', textDecoration: 'none' }}
                      >
                        {renderOnOffLine("promotional materials for fans")}
                      </span>
                    </p>
                  </div>
                  <div className="text-left">
                    <a
                      href="https://landonorris.com/off-track"
                      className="items-center aspect-square border flex justify-center max-w-full text-left w-[66.6667px] h-[66.6667px] bg-[#FFB7C5] border-[#FFB7C5] pt-0 pr-[17.7778px] pb-0 pl-[17.7778px] rounded-[0.6rem]"
                    >
                      <div className="items-center flex justify-center text-left gap-[11.1111px]">
                        <div className="items-center aspect-square flex justify-center relative text-left w-[21.3333px]">
                          <div className="aspect-square flex pointer-events-none text-left h-[17.7778px]">
                            <div className="table pointer-events-none text-left content-['']" style={{ gridArea: '1 / 1 / 2 / 2' }}></div>
                            <img
                              src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F91979b02c33ab72dd4b7289e7d8dbd2c1bcedf48.png?generation=1776330604302170&alt=media"
                              className="size-full overflow-clip pointer-events-none text-left aspect-[auto_17_/_17]"
                              alt="Arrow"
                            />
                            <div className="table pointer-events-none text-left content-['']" style={{ gridArea: '1 / 1 / 2 / 2' }}></div>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute left-[0%] top-[0%] right-[0%] bottom-[0%] z-[0]">
              <div className="left-image items-end flex justify-end absolute h-full left-[-8%] bottom-[0%]">
                <img
                  alt="Lando Norris wearing a lime helmet, side profile"
                  src="/bgr.png"
                  className="block h-[85%] w-auto object-contain overflow-clip align-bottom"
                />
              </div>
              <div className="right-image items-end flex justify-start absolute h-full right-[-5%] bottom-[0%]">
                <img
                  alt="Lando Norris wearing a fleece side profile"
                  src="/bgr1.png"
                  className="block h-[85%] w-auto object-contain overflow-clip align-bottom"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
      <section className="relative z-[10]">
        <div className="items-start flex justify-center overflow-clip relative min-h-[855px]">
          <img
            alt="Lando lifting helmet up"
            src="/16.jpg"
            className="block max-w-full object-cover overflow-clip absolute align-middle w-full h-[1026px] translate-y-[-171px] scale-[1.1_1.1]"
          />
        </div>
      </section>
    </div>
  );
}
