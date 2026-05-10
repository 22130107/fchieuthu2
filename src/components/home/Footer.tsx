import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScaleWrapper from './ScaleWrapper.tsx';

gsap.registerPlugin(ScrollTrigger);

const DESIGN_WIDTH = 1440;
const DESIGN_HEIGHT = 1200;

export default function Footer({ darkBg = false }: { darkBg?: boolean }) {
  const CONTACT_HREF = 'mailto:business@landonorris.com';
  const titleRef = useRef<HTMLDivElement>(null);
  const splashRef = useRef<HTMLDivElement>(null);
  const pageLinks = [
    { label: 'Home', href: 'https://landonorris.com/' },
    { label: 'On Track', href: 'https://landonorris.com/on-track' },
    { label: 'Off Track', href: 'https://landonorris.com/off-track' },
    { label: 'Calendar', href: 'https://landonorris.com/calendar' },
  ];

  const socialLinks = [
    { label: 'Tiktok', href: 'https://www.tiktok.com/@orange97_' },
    { label: 'Instagram', href: 'https://www.instagram.com/orange.97_/?hl=vi' },
    { label: 'Youtube', href: 'https://www.youtube.com/watch?v=EmLfHg1SbnI&list=RDEmLfHg1SbnI&start_radio=1' },
    { label: 'Facebook', href: 'https://www.facebook.com/orangeofficial97?locale=vi_VN' },
  ];

  // Splash streaks config
  const streaks = [
    { angle: -70, length: 180, width: 4,  color: 'rgb(26,187,240)',   delay: 0,    x: -60,  y: -40  },
    { angle: -45, length: 240, width: 6,  color: 'rgb(125,211,252)',  delay: 0.04, x: -30,  y: -60  },
    { angle: -20, length: 160, width: 3,  color: 'rgb(14,165,233)',   delay: 0.06, x: 20,   y: -70  },
    { angle:  10, length: 200, width: 5,  color: 'rgb(56,189,248)',   delay: 0.02, x: 60,   y: -50  },
    { angle:  40, length: 140, width: 4,  color: 'rgb(26,187,240)',   delay: 0.08, x: 80,   y: -30  },
    { angle:  65, length: 220, width: 6,  color: 'rgb(125,211,252)',  delay: 0.03, x: 50,   y: 20   },
    { angle:  90, length: 170, width: 3,  color: 'rgb(14,165,233)',   delay: 0.07, x: 20,   y: 60   },
    { angle: 120, length: 190, width: 5,  color: 'rgb(56,189,248)',   delay: 0.01, x: -20,  y: 70   },
    { angle: 150, length: 150, width: 4,  color: 'rgb(26,187,240)',   delay: 0.05, x: -70,  y: 40   },
    { angle: 175, length: 210, width: 6,  color: 'rgb(125,211,252)',  delay: 0.09, x: -80,  y: 0    },
    { angle: -55, length: 130, width: 3,  color: 'rgba(26,187,240,0.6)',  delay: 0.1,  x: -40,  y: -80  },
    { angle:  30, length: 260, width: 8,  color: 'rgba(56,189,248,0.5)',  delay: 0,    x: 40,   y: -20  },
  ];

  useEffect(() => {
    if (!titleRef.current || !splashRef.current) return;

    const title = titleRef.current;
    const splash = splashRef.current;
    const streakEls = Array.from(splash.querySelectorAll<HTMLElement>('[data-streak]'));
    const words = Array.from(title.querySelectorAll<HTMLElement>('[data-word]'));

    // Initial state
    gsap.set(streakEls, { scaleX: 0, opacity: 1, transformOrigin: 'left center' });
    gsap.set(words, { opacity: 0, y: 40, scale: 0.8 });

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: title,
        start: 'top 75%',
        once: true,
        onEnter: () => {
          const tl = gsap.timeline();

          // 1. Streaks shoot out
          tl.to(streakEls, {
            scaleX: 1,
            duration: 0.25,
            ease: 'power3.out',
            stagger: { each: 0.03, from: 'random' },
          });

          // 2. Streaks fade out with trail
          tl.to(streakEls, {
            opacity: 0,
            x: (i) => streaks[i % streaks.length].x * 0.5,
            y: (i) => streaks[i % streaks.length].y * 0.5,
            duration: 0.5,
            ease: 'power2.in',
            stagger: { each: 0.02, from: 'random' },
          }, '-=0.1');

          // 3. Words explode in
          tl.to(words, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            ease: 'back.out(1.7)',
            stagger: 0.08,
          }, '-=0.3');
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <ScaleWrapper designWidth={DESIGN_WIDTH} designHeight={DESIGN_HEIGHT}>
    <section className={`relative ${darkBg ? 'bg-black' : 'bg-transparent'} text-[rgb(244,_244,_237)] z-[0]`}>
      <div className="h-[248.889px]"></div>
      <div className="ml-auto mr-auto relative w-full px-6 py-6 z-[5]">
        <div className="relative">
          <div className="relative w-full aspect-[1688_/_896] text-[rgb(17,_17,_18)] rounded-[2rem] overflow-hidden border-4 shadow-2xl"
            style={{
              background: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(2px)',
              WebkitBackdropFilter: 'blur(2px)',
              borderColor: 'rgb(26,187,240)',
              boxShadow: '0 0 40px rgba(26,187,240,0.3), 0 25px 60px rgba(0,0,0,0.15)',
            }}
          >
            <div className="flex flex-col h-full">
              <div className="flex justify-between mt-auto relative w-full mb-[248.889px] pt-0 px-8">
                {/* Pages Column */}
                <div className="items-center flex flex-col justify-start">
                  <div className="flex overflow-clip text-[rgb(80,_80,_80)] gap-[11.1111px]">
                    <div className="uppercase text-[11.1111px] leading-[11.1111px]" style={{ fontVariationSettings: '"wdth" 100, "wght" 700' }}>
                      pages
                    </div>
                  </div>
                  <div className="items-center flex flex-col justify-start mt-[17.7778px] mb-[35.5556px] gap-[4.44444px]">
                    {pageLinks.map((link, idx) => (
                      <a key={idx} href={link.href} className="block max-w-full">
                        <div style={{ clipPath: 'polygon(0px -2%, 0px 94%, 100% 94%, 100% -2%)' }}>
                          <div
                            aria-label={link.label}
                            className="font-extrabold uppercase whitespace-pre-line text-[33.3333px] leading-[33.3333px]"
                            style={{ fontVariationSettings: '"wdth" 86', textShadow: 'rgb(17, 17, 18) 0px 33.3333px 0px' }}
                          >
                            <span
                              className="inline-block relative uppercase"
                              style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 86', textDecoration: 'none', textShadow: 'rgb(17, 17, 18) 0px 33.3333px 0px' }}
                            >
                              {link.label.split('').map((letter, i) => (
                                <span
                                  key={i}
                                  className="inline-block uppercase"
                                  style={{ fontVariationSettings: '"wdth" 86', textDecoration: 'none', textShadow: 'rgb(17, 17, 18) 0px 33.3333px 0px' }}
                                >
                                  {letter}
                                </span>
                              ))}
                            </span>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                  <a href={CONTACT_HREF} className="block max-w-full" style={{ color: 'rgb(26,187,240)' }}>
                    <div style={{ clipPath: 'polygon(0px -2%, 0px 94%, 100% 94%, 100% -2%)' }}>
                      <div
                        aria-label="Contact"
                        className="font-extrabold uppercase whitespace-pre-line text-[22.2222px] leading-[22.2222px]"
                        style={{ fontVariationSettings: '"wdth" 86', textShadow: 'rgb(26,187,240) 0px 22.2222px 0px' }}
                      >
                        <span
                          className="inline-block relative uppercase"
                          style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 86', textDecoration: 'none', textShadow: 'rgb(26,187,240) 0px 22.2222px 0px' }}
                        >
                          {['C', 'o', 'n', 't', 'a', 'c', 't'].map((letter, i) => (
                            <span
                              key={i}
                              className="inline-block uppercase"
                              style={{ fontVariationSettings: '"wdth" 86', textDecoration: 'none', textShadow: 'rgb(26,187,240) 0px 22.2222px 0px' }}
                            >
                              {letter}
                            </span>
                          ))}
                        </span>
                      </div>
                    </div>
                  </a>
                </div>

                {/* Follow On Column */}
                <div className="items-center flex flex-col justify-start">
                  <div className="flex overflow-clip gap-[11.1111px]" style={{ color: 'black' }}>
                    <div className="uppercase text-[11.1111px] leading-[11.1111px]" style={{ fontVariationSettings: '"wdth" 100, "wght" 700' }}>
                      Follow On
                    </div>
                  </div>
                  <div className="items-center flex flex-col justify-start mt-[17.7778px] mb-[35.5556px] gap-[4.44444px]">
                    {socialLinks.map((link, idx) => (
                      <a key={idx} href={link.href} className="block max-w-full" style={{ color: 'black' }}>
                        <div style={{ clipPath: 'polygon(0px -2%, 0px 94%, 100% 94%, 100% -2%)' }}>
                          <div
                            aria-label={link.label}
                            className="font-extrabold uppercase whitespace-pre-line text-[33.3333px] leading-[33.3333px]"
                            style={{ fontVariationSettings: '"wdth" 86', color: 'black', textShadow: 'black 0px 33.3333px 0px' }}
                          >
                            <span
                              className="inline-block relative uppercase"
                              style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 86', textDecoration: 'none', color: 'black', textShadow: 'black 0px 33.3333px 0px' }}
                            >
                              {link.label.split('').map((letter, i) => (
                                <span
                                  key={i}
                                  className="inline-block uppercase"
                                  style={{ fontVariationSettings: '"wdth" 86', textDecoration: 'none', color: 'black', textShadow: 'black 0px 33.3333px 0px' }}
                                >
                                  {letter}
                                </span>
                              ))}
                            </span>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Center Content */}
              <div className="items-start flex justify-center absolute text-center left-[0%] top-[213.333px] right-[0%]">
                <div className="items-center flex flex-col justify-start ml-auto mr-auto relative text-center w-[853.333px]">

                  {/* Splash streaks container */}
                  <div
                    ref={splashRef}
                    className="absolute pointer-events-none"
                    style={{ zIndex: 0, top: '50%', left: '50%', width: 0, height: 0 }}
                  >
                    {streaks.map((s, i) => (
                      <div
                        key={i}
                        data-streak
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: `${s.length}px`,
                          height: `${s.width}px`,
                          background: `linear-gradient(to right, ${s.color}, transparent)`,
                          borderRadius: '9999px',
                          transform: `rotate(${s.angle}deg)`,
                          transformOrigin: 'left center',
                          boxShadow: `0 0 10px ${s.color}, 0 0 20px ${s.color}`,
                          marginTop: `-${s.width / 2}px`,
                        }}
                      />
                    ))}
                  </div>

                  <h2
                    ref={titleRef}
                    aria-label="Always bringing the fight."
                    className="font-bold text-center uppercase whitespace-pre-line text-[93.3333px] tracking-[-0.0625px] leading-[79.8933px] relative"
                    style={{ fontVariationSettings: '"wdth" 93, "wght" 660', zIndex: 1 }}
                  >
                      <span className="inline-block relative text-center uppercase" style={{ clipPath: 'inset(0px 0.1051% 0px 0px)', fontVariationSettings: '"wdth" 93, "wght" 660', textDecoration: 'none' }}>
                      <span data-word className="inline-block">Always{' '}</span>
                      <span data-word className="inline-block text-center uppercase text-[96.6667px] tracking-[-2.22222px] leading-[82.7467px]" style={{ fontFamily: 'Brier, Arial, sans-serif', fontVariationSettings: '"wdth" 93, "wght" 660', color: 'rgb(26,187,240)', textShadow: '0 0 30px rgba(26,187,240,0.5)' }}>
                        bringing
                      </span>
                    </span>
                    <span className="inline-block relative text-center uppercase" style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 93, "wght" 660', textDecoration: 'none' }}>
                      <span data-word className="inline-block">the{' '}</span>
                      <span data-word className="inline-block text-center uppercase text-[96.6667px] tracking-[-2.22222px] leading-[82.7467px]" style={{ fontFamily: 'Brier, Arial, sans-serif', fontVariationSettings: '"wdth" 93, "wght" 660', color: 'rgb(26,187,240)', textShadow: '0 0 30px rgba(26,187,240,0.5)' }}>
                        fight
                      </span>
                      <span data-word className="inline-block">.</span>
                    </span>
                  </h2>
                </div>
              </div>

              {/* Running Text Behind Image */}
              <div className="absolute left-0 right-0 bottom-[80px] h-[200px] z-[3] overflow-hidden pointer-events-none flex items-center">
                <div className="flex whitespace-nowrap animate-marquee-rtl">
                  <span className="inline-block px-8 text-[160px] font-black uppercase tracking-tighter leading-[1]" style={{ WebkitTextStroke: '3px rgb(26,187,240)', color: 'rgb(244, 244, 237)' }}>
                    ORANGE • FANCLUB • ORANGE • FANCLUB • ORANGE • FANCLUB • ORANGE • FANCLUB • 
                  </span>
                  <span className="inline-block px-8 text-[160px] font-black uppercase tracking-tighter leading-[1]" style={{ WebkitTextStroke: '3px rgb(26,187,240)', color: 'rgb(244, 244, 237)' }}>
                    ORANGE • FANCLUB • ORANGE • FANCLUB • ORANGE • FANCLUB • ORANGE • FANCLUB • 
                  </span>
                </div>
              </div>

              {/* Bottom Image */}
              <div className="items-end flex justify-center pointer-events-none absolute left-[0%] right-[0%] bottom-[0%] z-[5]">
                <div className="items-end flex justify-center pointer-events-none relative">
                  <img
                    src="/download.png"
                    className="block max-w-full overflow-clip pointer-events-none relative align-middle w-[866.667px] h-[708.889px] bottom-[-53.3333px] shrink-[0]"
                    alt="Lando Norris"
                  />
                  <div className="absolute bottom-[31.1111px]">
                    <a
                      href="mailto:business@landonorris.com"
                      className="items-center border flex justify-center max-w-full h-[53.3333px] pt-0 pr-[17.7778px] pb-0 pl-[17.7778px] rounded-[0.6rem] transition-all duration-300"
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
                            aria-label="business enquiries"
                            className="font-extrabold uppercase whitespace-pre-line text-[17.7778px] leading-[17.7778px]"
                            style={{ fontVariationSettings: '"wdth" 86', textShadow: 'white 0px 17.7778px 0px' }}
                          >
                            {['b', 'u', 's', 'i', 'n', 'e', 's', 's', ' ', 'e', 'n', 'q', 'u', 'i', 'r', 'i', 'e', 's'].map((letter, i) => (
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </ScaleWrapper>
  );
}
