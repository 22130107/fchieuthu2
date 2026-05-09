import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScaleWrapper from './ScaleWrapper.tsx';

gsap.registerPlugin(ScrollTrigger);

const DESIGN_WIDTH = 1440;
const DESIGN_HEIGHT = 900;

export default function PartnersMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in animation for titles and text
      gsap.from('.partner-title', {
        scrollTrigger: {
          trigger: '.partner-title',
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
      });

      gsap.from('.partner-text', {
        scrollTrigger: {
          trigger: '.partner-text',
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out',
      });

      // Marquee animation for logos
      if (marqueeRef.current) {
        const marqueeWidth = marqueeRef.current.scrollWidth / 4;
        gsap.to(marqueeRef.current, {
          x: -marqueeWidth,
          duration: 30,
          ease: 'none',
          repeat: -1,
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);
  const partnerLogos = [
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F7c1d21b3cdbccc19eaaa8158e795f704993ff242.svg?generation=1776330606459837&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F521eb38f9e2a6ee3f491d8f9f03f66ada1ef0950.svg?generation=1776330606528081&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fe8bb4334b3824269db8bfacd9a9521037cdf8347.svg?generation=1776330606527728&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fc890c617a0249e3a6647e25cad51c2620125c70c.svg?generation=1776330606598772&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F1d680f75d7d89a17bb64a4bdbbab1c0a863e4f14.svg?generation=1776330606588092&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fbc77bcd7e282e1d41116be89f95dc4f7349e92ba.svg?generation=1776330606596081&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F3d3adca1e8c23ae9d2f50341ce15b671f18c7f8e.svg?generation=1776330606595585&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F04bdd4233b66bdb196d2ab0cfad596fb0cd23738.svg?generation=1776330606595997&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F40deb02d2a49dc1efeb5033b5e8ce3366eaa2cc5.svg?generation=1776330606665660&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F42caebd554456c81c480ed7f3681e5b451c42a56.svg?generation=1776330606654363&alt=media',
  ];

  const LogoRow = () => (
    <>
      {partnerLogos.map((logo, idx) => (
        <React.Fragment key={idx}>
          <div className="items-center flex justify-start text-[153.6px]">
            <img src={logo} className="flex max-w-full overflow-clip align-middle w-full h-[61.1111px] shrink-[0]" alt={`Partner ${idx + 1}`} />
            <div className="w-[124.444px] h-0 shrink-[0]"></div>
          </div>
        </React.Fragment>
      ))}
    </>
  );

  return (
    <ScaleWrapper designWidth={DESIGN_WIDTH} designHeight={DESIGN_HEIGHT}>
    <section ref={containerRef} className="relative text-[rgb(40,_44,_32)]">
      <div className="ml-auto mr-auto relative w-full max-w-[1920px] pt-0 pr-[22.2222px] pb-0 pl-[22.2222px] z-[5]">
        <div className="h-[355.556px]"></div>
        <div className="grid w-full grid-rows-[auto] gap-[normal_22.2222px] auto-cols-[1fr]" style={{ gridTemplateColumns: '23.55% 23.55% 23.55% 23.55%' }}>
          <div className="items-start flex flex-col justify-start" style={{ gridArea: '1 / 1 / 2 / 3' }}>
            <h2
              aria-label="partners"
              className="partner-title font-bold uppercase whitespace-pre-line text-[80px] tracking-[-2.22222px] leading-[70.88px]"
              style={{ fontVariationSettings: '"wdth" 93, "wght" 750' }}
            >
              <span
                className="inline-block relative uppercase"
                style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 93, "wght" 750', textDecoration: 'none' }}
              >
                partners
              </span>
            </h2>
            <h2
              aria-label="&campaigns"
              className="partner-title font-bold uppercase whitespace-pre-line text-[80px] tracking-[-2.22222px] leading-[70.88px]"
              style={{ fontVariationSettings: '"wdth" 93, "wght" 750' }}
            >
              <span
                className="inline-block relative uppercase"
                style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 93, "wght" 750', textDecoration: 'none' }}
              >
                <span
                  className="uppercase text-[83.3333px] leading-[73.8333px]"
                  style={{ fontFamily: 'Brier, Arial, sans-serif', fontVariationSettings: '"wdth" 93, "wght" 750' }}
                >
                  &campaigns
                </span>
              </span>
            </h2>
          </div>
          <div className="flex gap-[44.4444px]" style={{ gridArea: '1 / 3 / 2 / 5' }}>
            <div className="items-start flex flex-col justify-start gap-[22.2222px] max-w-[444.444px]">
              <p
                aria-label="Orange is proud to collaborate with a range of partners, who share his passion for performance across a range of industries."
                className="partner-text whitespace-pre-line text-[22.2222px] tracking-[-0.222222px] leading-[27.7778px]"
                style={{ fontVariationSettings: '"wdth" 100, "wght" 500' }}
              >
                <span
                  className="inline-block relative"
                  style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 100, "wght" 500', textDecoration: 'none' }}
                >
                  Orange is proud to collaborate with a range
                </span>
                <span
                  className="inline-block relative"
                  style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 100, "wght" 500', textDecoration: 'none' }}
                >
                  of partners, who share his passion for
                </span>
                <span
                  className="inline-block relative"
                  style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 100, "wght" 500', textDecoration: 'none' }}
                >
                  performance across a range of industries.
                </span>
              </p>
            </div>
          </div>
        </div>
        <div className="h-[142.222px]"></div>
        <div className="overflow-clip relative w-screen left-[-22.2222px] max-w-[1920px]">
          <div className="overflow-hidden relative w-screen">
            <div ref={marqueeRef} className="flex relative w-[120%] ml-[-10%]">
              <div className="flex relative translate-x-[-82.71%] shrink-[0]">
                <LogoRow />
              </div>
              <div className="flex relative translate-x-[-82.71%] shrink-[0]">
                <LogoRow />
              </div>
              <div className="flex relative translate-x-[-82.71%] shrink-[0]">
                <LogoRow />
              </div>
              <div className="flex relative translate-x-[-82.71%] shrink-[0]">
                <LogoRow />
              </div>
            </div>
          </div>
        </div>
        <div className="h-[328.889px]"></div>
      </div>
    </section>
    </ScaleWrapper>
  );
}
