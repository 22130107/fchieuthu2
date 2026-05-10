import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScaleWrapper from './ScaleWrapper.tsx';

gsap.registerPlugin(ScrollTrigger);

const DESIGN_WIDTH = 1440;
const DESIGN_HEIGHT = 1200;

export default function WorldDriversChampion() {
  const CONTACT_HREF = 'mailto:business@landonorris.com';
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const textContainer = containerRef.current?.querySelector('.items-start.flex.flex-col');
      const lineWrappers = gsap.utils.toArray('.champion-line-wrapper');
      
      if (textContainer) {
        const tlChampion = gsap.timeline({
          scrollTrigger: {
            trigger: textContainer,
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        });

        lineWrappers.forEach((line: any, i: number) => {
          const yellowBlock = line.querySelector('.yellow-block');
          const text = line.querySelector('.text-content');

          tlChampion
            .fromTo(yellowBlock, 
              { scaleX: 0, transformOrigin: 'left' },
              { scaleX: 1, duration: 0.2, ease: 'power2.inOut' },
              i * 0.08
            )
            .set(text, { opacity: 1 }, ">-0.1")
            .to(yellowBlock, { 
              scaleX: 0, 
              transformOrigin: 'right', 
              duration: 0.2, 
              ease: 'power2.inOut' 
            }, ">");
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const renderChampionLine = (children: React.ReactNode) => (
    <span className="champion-line-wrapper inline-block relative overflow-hidden">
      <span className="text-content inline-block opacity-0">{children}</span>
      <span className="yellow-block absolute inset-0 bg-[#FFB7C5] scale-x-0 z-10" />
    </span>
  );

  return (
    <ScaleWrapper designWidth={DESIGN_WIDTH} designHeight={DESIGN_HEIGHT}>
      <section ref={containerRef} className="relative text-[rgb(40,_44,_32)]">
      <div className="absolute -top-px h-[142.222px] left-[0%] right-[0%] bg-[rgb(17,_17,_18)] z-[0]" style={{ clipPath: 'ellipse(70% 100% at 50% 0%)' }}></div>
      <div className="ml-auto mr-auto relative w-full pt-0 z-[1]">
        <div className="h-[142.222px]"></div>
        <div className="grid w-full grid-rows-[auto] gap-[normal_22.2222px] auto-cols-[1fr]" style={{ gridTemplateColumns: '23.55% 23.55% 23.55% 23.55%' }}>
          <div className="self-center relative pl-32" style={{ gridArea: '1 / 1 / 2 / 3' }}>
            <div className="items-start flex flex-col justify-start relative gap-[33.3333px] z-[5]">
              <div className="flex overflow-clip gap-[11.1111px]">
                <div className="items-center aspect-square flex justify-center w-[17.7778px]">
                  <div className="flex h-[21.3333px]">
                    <div className="table content-['']" style={{ gridArea: '1 / 1 / 2 / 2' }}></div>
                    <div className="fill-none size-full overflow-hidden align-middle">
                      <img
                        src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F0a22e9a960d55642de84b9f465e03adc9b3bae76.svg?generation=1777189217926096&alt=media"
                        className="block size-full"
                        alt="Icon"
                      />
                    </div>
                    <div className="table content-['']" style={{ gridArea: '1 / 1 / 2 / 2' }}></div>
                  </div>
                </div>
                <div
                  aria-label="ORANGE FANCLUB"
                  className="uppercase whitespace-pre-line text-[20px] tracking-[-0.177778px]"
                  style={{ fontVariationSettings: '"wdth" 81.3, "wght" 812' }}
                >
                  {renderChampionLine("ORANGE FANCLUB")}
                </div>
              </div>
              <div>
                <h2
                  aria-label="Nữ Hoàng Nhạc Việt"
                  className="font-bold uppercase whitespace-pre-line text-[124.444px] tracking-[-4.44444px] leading-[101.547px]"
                  style={{ fontVariationSettings: '"wdth" 93, "wght" 750' }}
                >
                  {renderChampionLine("NỮ HOÀNG")}
                  <br />
                  {renderChampionLine("NHẠC VIỆT")}
                </h2>
              </div>
              <div className="max-w-[576.667px]">
                <p
                  aria-label="Tham gia cộng đồng fan hâm mộ Orange để cập nhật những tin tức mới nhất, sự kiện đặc biệt và kết nối với những người yêu nhạc Việt."
                  className="whitespace-pre-line text-[22.2222px] tracking-[-0.222222px] leading-[27.7778px]"
                  style={{ fontVariationSettings: '"wdth" 100, "wght" 500' }}
                >
                  {renderChampionLine("Tham gia cộng đồng fan hâm mộ Orange để cập nhật")}
                  <br />
                  {renderChampionLine("những tin tức mới nhất, sự kiện đặc biệt và kết nối")}
                  <br />
                  {renderChampionLine("với những người yêu nhạc Việt.")}
                </p>
              </div>
              <a
                href={CONTACT_HREF}
                className="items-center border flex justify-center max-w-full h-[53.3333px] pt-0 pr-[17.7778px] pb-0 pl-[17.7778px] shrink-[0] rounded-[0.6rem] transition-all duration-300"
                style={{
                  background: 'rgb(26,187,240)',
                  border: '1px solid rgb(26,187,240)',
                  color: 'white',
                  boxShadow: '0 0 20px rgba(26,187,240,0.7), 0 0 40px rgba(26,187,240,0.3)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 30px rgba(26,187,240,0.9), 0 0 60px rgba(26,187,240,0.5)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 20px rgba(26,187,240,0.7), 0 0 40px rgba(26,187,240,0.3)';
                }}
              >
                <div className="items-center flex justify-center gap-[11.1111px]">
                  <div className="overflow-clip">
                    <div
                      aria-label="Tham gia ngay"
                      className="font-extrabold uppercase whitespace-pre-line text-[17.7778px] leading-[17.7778px]"
                      style={{ fontVariationSettings: '"wdth" 86', textShadow: 'white 0px 17.7778px 0px' }}
                    >
                      {['T', 'H', 'A', 'M', ' ', 'G', 'I', 'A', ' ', 'N', 'G', 'A', 'Y'].map((letter, i) => (
                        <span
                          key={i}
                          className="inline-block uppercase"
                          style={{ fontVariationSettings: '"wdth" 86', textDecoration: 'none', textShadow: 'white 0px 17.7778px 0px' }}
                        >
                          {letter}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="items-center aspect-square flex justify-center relative w-[21.3333px]">
                    <div className="aspect-square flex h-[13.8889px]">
                      <div className="table content-['']" style={{ gridArea: '1 / 1 / 2 / 2' }}></div>
                      <img
                        src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F399a1785084f4af884e54f3385ce44ed05f309cd.png?generation=1776330606253544&alt=media"
                        className="size-full overflow-clip aspect-[auto_13_/_13]"
                        alt="Arrow"
                        style={{ filter: 'brightness(0) invert(1)' }}
                      />
                      <div className="table content-['']" style={{ gridArea: '1 / 1 / 2 / 2' }}></div>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div className="items-start flex justify-center overflow-clip absolute w-[291.111px] h-[211.111px] left-[-120px] bottom-[-120px] z-[0]">
              <img
                src="/18.jpg"
                className="block object-cover overflow-clip align-middle w-full h-[calc(100%+71.1111px)] translate-y-[-71.1111px] shrink-[0]"
                alt="Product"
              />
            </div>
          </div>
          <div className="relative" style={{ gridArea: '1 / 3 / 2 / 5' }}>
            <div className="items-start flex justify-center overflow-clip relative w-[700px] h-[925.556px] top-[-71.1111px]">
              <img
                src="/17.jpg"
                className="block object-cover overflow-clip align-middle w-full h-[calc(100%+71.1111px)] translate-y-[-71.1111px] shrink-[0]"
                alt="Lando Norris"
              />
            </div>
            <div className="items-start flex justify-center overflow-clip absolute w-[444.444px] h-[317.778px] top-[142.222px] right-[-134.444px] z-[10]">
              <img
                src="/16.jpg"
                className="block object-contain overflow-clip align-middle w-full h-[calc(100%+71.1111px)] translate-y-[-71.1111px] shrink-[0]"
                alt="Product detail"
              />
            </div>
            <div className="items-start flex justify-center overflow-clip absolute w-[252.222px] h-[322.222px] left-[-200.889px] bottom-[-142.222px]">
              <img
                src="/1.jpg"
                className="block object-cover overflow-clip align-middle w-full h-[calc(100%+71.1111px)] translate-y-[-71.1111px] shrink-[0]"
                alt="Product"
              />
            </div>
            <div className="absolute w-[270px] h-[204.444px] right-[142.222px] bottom-[-35.5556px]">
              <img
                src="/2.jpg"
                className="inline-block size-full max-w-full object-contain overflow-clip align-middle"
                style={{ textDecoration: 'none' }}
                alt="Product"
              />
            </div>
          </div>
        </div>
        <div className="h-[142.222px]"></div>
      </div>
    </section>
    </ScaleWrapper>
  );
}
