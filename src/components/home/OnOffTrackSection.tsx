import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScaleWrapper from './ScaleWrapper.tsx';

gsap.registerPlugin(ScrollTrigger);

// Design dimensions
const DESIGN_WIDTH = 1440;
const DESIGN_HEIGHT = 1800; // sticky section + image section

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

      gsap.from('.left-image', {
        scrollTrigger: { trigger: '.left-image', start: 'top 80%', toggleActions: 'play none none none' },
        x: -100, opacity: 0, duration: 1, ease: 'power3.out',
      });
      gsap.from('.right-image', {
        scrollTrigger: { trigger: '.right-image', start: 'top 80%', toggleActions: 'play none none none' },
        x: 100, opacity: 0, duration: 1, ease: 'power3.out',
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
      <ScaleWrapper designWidth={DESIGN_WIDTH} designHeight={855}>
        <div className="sticky top-0">
          <section className="text-[rgb(40,_44,_32)]">
            <div className="ml-auto mr-auto relative w-full pt-0 pr-[22.2222px] pb-0 pl-[22.2222px]">
              <div className="items-center flex justify-center relative min-h-[855px] z-[10]">
                <div className="flex gap-[66.6667px]">
                  {/* ON TRACK */}
                  <div className="items-end flex flex-col justify-start text-right gap-[22.2222px]">
                    <div className="relative text-right">
                      {/* Decorative line */}
                      <div style={{
                        position: 'absolute', top: '10px', right: '-24px',
                        width: '3px', height: '80%',
                        background: 'linear-gradient(to bottom, rgb(2,100,180), transparent)',
                        borderRadius: '2px',
                      }} />
                      <h2
                        aria-label="ON"
                        className="font-bold text-right uppercase whitespace-pre-line text-[130px] tracking-[-3.88889px] leading-[105.3px]"
                        style={{
                          fontFamily: 'Brier, Arial, sans-serif',
                          fontVariationSettings: '"wdth" 93, "wght" 750',
                          background: 'linear-gradient(135deg, rgb(2,100,180) 0%, rgb(14,165,233) 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
                      >
                        ON
                      </h2>
                      <h2
                        aria-label="TRACK"
                        className="font-bold text-right uppercase whitespace-pre-line text-[124.444px] tracking-[-4.44444px] leading-[105.778px]"
                        style={{
                          fontVariationSettings: '"wdth" 93, "wght" 750',
                          WebkitTextStroke: '2px rgb(14,165,233)',
                          color: 'transparent',
                        }}
                      >
                        TRACK
                      </h2>
                      {/* Small accent dot */}
                      <div style={{
                        position: 'absolute', bottom: '-8px', right: 0,
                        width: '8px', height: '8px', borderRadius: '50%',
                        background: 'rgb(2,100,180)',
                        boxShadow: '0 0 12px rgba(2,100,180,0.8)',
                      }} />
                    </div>
                    <div className="flex flex-col text-right w-[373.333px] mt-[22.2222px]">
                      <p className="text-right whitespace-pre-line text-[22.2222px] tracking-[-0.222222px] leading-[27.7778px]" style={{ fontVariationSettings: '"wdth" 100, "wght" 500' }}>
                        <span className="inline-block relative text-right" style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 100, "wght" 500', textDecoration: 'none' }}>
                          {renderOnOffLine(<>Most recent <strong className="font-bold" style={{ fontVariationSettings: '"wdth" 100, "wght" 500' }}>results</strong>, career stats</>)}
                        </span>
                        <br />
                        <span className="inline-block relative text-right" style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 100, "wght" 500', textDecoration: 'none' }}>
                          {renderOnOffLine("and photos from trackside.")}
                        </span>
                      </p>
                    </div>
                    <div className="text-right">
                      <a href="/on-track" className="items-center aspect-square border flex justify-center max-w-full w-[66.6667px] h-[66.6667px] pt-0 pr-[17.7778px] pb-0 pl-[17.7778px] rounded-[0.6rem] transition-all duration-300"
                        style={{
                          background: 'rgb(2,100,180)',
                          border: '1px solid rgb(2,100,180)',
                          boxShadow: '0 0 20px rgba(2,100,180,0.8), 0 0 40px rgba(2,100,180,0.4)',
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 30px rgba(2,100,180,1), 0 0 60px rgba(2,100,180,0.6)';
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 20px rgba(2,100,180,0.8), 0 0 40px rgba(2,100,180,0.4)';
                        }}
                      >
                        <div className="items-center flex justify-center gap-[11.1111px]">
                          <div className="items-center aspect-square flex justify-center relative w-[21.3333px]">
                            <div className="aspect-square flex pointer-events-none h-[17.7778px] rotate-180">
                              <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F91979b02c33ab72dd4b7289e7d8dbd2c1bcedf48.png?generation=1776330604302170&alt=media" className="size-full overflow-clip pointer-events-none aspect-[auto_17_/_17]" alt="Arrow" style={{ filter: 'brightness(0) invert(1)' }} />
                            </div>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>

                  {/* Divider */}
                  <div style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    gap: '8px', padding: '20px 0',
                  }}>
                    <div style={{ width: '1px', flex: 1, background: 'linear-gradient(to bottom, transparent, rgba(14,165,233,0.5), transparent)' }} />
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgb(14,165,233)', boxShadow: '0 0 8px rgba(14,165,233,0.8)' }} />
                    <div style={{ width: '1px', flex: 1, background: 'linear-gradient(to bottom, transparent, rgba(14,165,233,0.5), transparent)' }} />
                  </div>

                  {/* OFF TRACK */}
                  <div className="items-start flex flex-col justify-start text-left gap-[22.2222px]">
                    <div className="relative text-left">
                      {/* Decorative line */}
                      <div style={{
                        position: 'absolute', top: '10px', left: '-24px',
                        width: '3px', height: '80%',
                        background: 'linear-gradient(to bottom, rgb(14,165,233), transparent)',
                        borderRadius: '2px',
                      }} />
                      <h2
                        aria-label="OFF"
                        className="font-bold text-left uppercase whitespace-pre-line text-[130px] tracking-[-3.88889px] leading-[105.3px]"
                        style={{
                          fontFamily: 'Brier, Arial, sans-serif',
                          fontVariationSettings: '"wdth" 93, "wght" 750',
                          WebkitTextStroke: '2px rgb(14,165,233)',
                          color: 'transparent',
                        }}
                      >
                        OFF
                      </h2>
                      <h2
                        aria-label="TRACK"
                        className="font-bold text-left uppercase whitespace-pre-line text-[124.444px] tracking-[-4.44444px] leading-[105.778px]"
                        style={{
                          fontVariationSettings: '"wdth" 93, "wght" 750',
                          background: 'linear-gradient(135deg, rgb(14,165,233) 0%, rgb(125,211,252) 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
                      >
                        TRACK
                      </h2>
                      {/* Small accent dot */}
                      <div style={{
                        position: 'absolute', bottom: '-8px', left: 0,
                        width: '8px', height: '8px', borderRadius: '50%',
                        background: 'rgb(14,165,233)',
                        boxShadow: '0 0 12px rgba(14,165,233,0.8)',
                      }} />
                    </div>
                    <div className="items-start flex flex-col justify-start text-left w-[373.333px] mt-[22.2222px]">
                      <p className="text-left whitespace-pre-line text-[22.2222px] tracking-[-0.222222px] leading-[27.7778px]" style={{ fontVariationSettings: '"wdth" 100, "wght" 500' }}>
                        <span className="inline-block relative text-left" style={{ clipPath: 'inset(0px 0px 0px 0%)', fontVariationSettings: '"wdth" 100, "wght" 500', textDecoration: 'none' }}>
                          {renderOnOffLine(<><strong className="font-bold" style={{ fontVariationSettings: '"wdth" 100, "wght" 500' }}>Campaigns</strong>, shoots and other such</>)}
                        </span>
                        <br />
                        <span className="inline-block relative text-left" style={{ clipPath: 'inset(0px 0px 0px 0%)', fontVariationSettings: '"wdth" 100, "wght" 500', textDecoration: 'none' }}>
                          {renderOnOffLine("promotional materials for fans")}
                        </span>
                      </p>
                    </div>
                    <div className="text-left">
                      <a href="https://landonorris.com/off-track" className="items-center aspect-square border flex justify-center max-w-full w-[66.6667px] h-[66.6667px] pt-0 pr-[17.7778px] pb-0 pl-[17.7778px] rounded-[0.6rem] transition-all duration-300"
                        style={{
                          background: 'rgb(14,165,233)',
                          border: '1px solid rgb(14,165,233)',
                          boxShadow: '0 0 20px rgba(14,165,233,0.7), 0 0 40px rgba(14,165,233,0.3)',
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 30px rgba(14,165,233,0.9), 0 0 60px rgba(14,165,233,0.5)';
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 20px rgba(14,165,233,0.7), 0 0 40px rgba(14,165,233,0.3)';
                        }}
                      >
                        <div className="items-center flex justify-center gap-[11.1111px]">
                          <div className="items-center aspect-square flex justify-center relative w-[21.3333px]">
                            <div className="aspect-square flex pointer-events-none h-[17.7778px]">
                              <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F91979b02c33ab72dd4b7289e7d8dbd2c1bcedf48.png?generation=1776330604302170&alt=media" className="size-full overflow-clip pointer-events-none aspect-[auto_17_/_17]" alt="Arrow" style={{ filter: 'brightness(0) invert(1)' }} />
                            </div>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Side images */}
              <div className="absolute left-[0%] top-[0%] right-[0%] bottom-[0%] z-[0]">
                <div className="left-image items-end flex justify-end absolute h-full left-[-8%] bottom-[0%]">
                  <img alt="bgr" src="/bgr.png" className="block h-[85%] w-auto object-contain overflow-clip align-bottom" />
                </div>
                <div className="right-image items-end flex justify-start absolute h-full right-[-5%] bottom-[0%]">
                  <img alt="bgr1" src="/bgr1.png" className="block h-[85%] w-auto object-contain overflow-clip align-bottom" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </ScaleWrapper>

      <ScaleWrapper designWidth={DESIGN_WIDTH} designHeight={855}>
        <section className="relative z-[10]">
          <div className="items-start flex justify-center overflow-clip relative min-h-[855px]">
            <img
              alt="Lando lifting helmet up"
              src="/16.jpg"
              className="block max-w-full object-cover overflow-clip absolute align-middle w-full h-[1026px] translate-y-[-171px] scale-[1.1_1.1]"
            />
          </div>
        </section>
      </ScaleWrapper>
    </div>
  );
}
