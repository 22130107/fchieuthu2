import React from 'react';
import SocialMediaMarquee from './SocialMediaMarquee';

export default function Footer() {
  const pageLinks = [
    { label: 'Home', href: 'https://landonorris.com/' },
    { label: 'On Track', href: 'https://landonorris.com/on-track' },
    { label: 'Off Track', href: 'https://landonorris.com/off-track' },
    { label: 'Calendar', href: 'https://landonorris.com/calendar' },
  ];

  const socialLinks = [
    { label: 'Tiktok', href: 'https://www.tiktok.com/@landonorris' },
    { label: 'Instagram', href: 'https://www.instagram.com/lando' },
    { label: 'Youtube', href: 'https://www.youtube.com/@LandoNorris' },
    { label: 'Twitch', href: 'https://www.twitch.tv/landonorris' },
  ];

  return (
    <section className="relative bg-[rgb(244,_244,_237)] text-[rgb(40,_44,_32)] z-[0]">
      <div className="h-[248.889px]"></div>
      <div className="ml-auto mr-auto relative w-full max-w-[1920px] p-[22.2222px] z-[5]">
        <div className="relative">
          <div className="relative w-full aspect-[1688_/_896] bg-[rgb(40,_44,_32)] text-[rgb(244,_244,_237)]">
            <div className="flex flex-col h-full">
              <div className="flex justify-between mt-auto relative w-full mb-[248.889px] pt-0 pr-[227.556px] pb-0 pl-[227.556px]">
                {/* Pages Column */}
                <div className="items-center flex flex-col justify-start">
                  <div className="flex overflow-clip text-[rgb(180,_184,_165)] gap-[11.1111px]">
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
                            style={{ fontVariationSettings: '"wdth" 86', textShadow: 'rgb(244, 244, 237) 0px 33.3333px 0px' }}
                          >
                            <span
                              className="inline-block relative uppercase"
                              style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 86', textDecoration: 'none', textShadow: 'rgb(244, 244, 237) 0px 33.3333px 0px' }}
                            >
                              {link.label.split('').map((letter, i) => (
                                <span
                                  key={i}
                                  className="inline-block uppercase"
                                  style={{ fontVariationSettings: '"wdth" 86', textDecoration: 'none', textShadow: 'rgb(244, 244, 237) 0px 33.3333px 0px' }}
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
                  <a href="https://store.landonorris.com/" className="block max-w-full text-[rgb(210,_255,_0)]">
                    <div style={{ clipPath: 'polygon(0px -2%, 0px 94%, 100% 94%, 100% -2%)' }}>
                      <div
                        aria-label="Store"
                        className="font-extrabold uppercase whitespace-pre-line text-[22.2222px] leading-[22.2222px]"
                        style={{ fontVariationSettings: '"wdth" 86', textShadow: 'rgb(210, 255, 0) 0px 22.2222px 0px' }}
                      >
                        <span
                          className="inline-block relative uppercase"
                          style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 86', textDecoration: 'none', textShadow: 'rgb(210, 255, 0) 0px 22.2222px 0px' }}
                        >
                          {['S', 't', 'o', 'r', 'e'].map((letter, i) => (
                            <span
                              key={i}
                              className="inline-block uppercase"
                              style={{ fontVariationSettings: '"wdth" 86', textDecoration: 'none', textShadow: 'rgb(210, 255, 0) 0px 22.2222px 0px' }}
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
                  <div className="flex overflow-clip text-[rgb(180,_184,_165)] gap-[11.1111px]">
                    <div className="uppercase text-[11.1111px] leading-[11.1111px]" style={{ fontVariationSettings: '"wdth" 100, "wght" 700' }}>
                      Follow On
                    </div>
                  </div>
                  <div className="items-center flex flex-col justify-start mt-[17.7778px] mb-[35.5556px] gap-[4.44444px]">
                    {socialLinks.map((link, idx) => (
                      <a key={idx} href={link.href} className="block max-w-full">
                        <div style={{ clipPath: 'polygon(0px -2%, 0px 94%, 100% 94%, 100% -2%)' }}>
                          <div
                            aria-label={link.label}
                            className="font-extrabold uppercase whitespace-pre-line text-[33.3333px] leading-[33.3333px]"
                            style={{ fontVariationSettings: '"wdth" 86', textShadow: 'rgb(244, 244, 237) 0px 33.3333px 0px' }}
                          >
                            <span
                              className="inline-block relative uppercase"
                              style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 86', textDecoration: 'none', textShadow: 'rgb(244, 244, 237) 0px 33.3333px 0px' }}
                            >
                              {link.label.split('').map((letter, i) => (
                                <span
                                  key={i}
                                  className="inline-block uppercase"
                                  style={{ fontVariationSettings: '"wdth" 86', textDecoration: 'none', textShadow: 'rgb(244, 244, 237) 0px 33.3333px 0px' }}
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
                  <div className="absolute text-center w-[232.222px] h-[151.111px] top-[-120.889px] z-[5]">
                    <div className="size-full text-center">
                      <div className="table text-center content-['']" style={{ gridArea: '1 / 1 / 2 / 2' }}></div>
                      <img
                        src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F3002f78250a5be9bf11093fa50aa7ff0e9f2fbcc.png?generation=1776330606923276&alt=media"
                        className="inline-block size-full overflow-clip text-center aspect-[auto_232_/_151]"
                        style={{ textDecoration: 'none' }}
                        alt="Logo"
                      />
                      <div className="table text-center content-['']" style={{ gridArea: '1 / 1 / 2 / 2' }}></div>
                    </div>
                  </div>
                  <h2
                    aria-label="Always bringing the fight."
                    className="font-bold text-center uppercase whitespace-pre-line text-[93.3333px] tracking-[-0.0625px] leading-[79.8933px]"
                    style={{ fontVariationSettings: '"wdth" 93, "wght" 660' }}
                  >
                    <span
                      className="inline-block relative text-center uppercase"
                      style={{ clipPath: 'inset(0px 0.1051% 0px 0px)', fontVariationSettings: '"wdth" 93, "wght" 660', textDecoration: 'none' }}
                    >
                      Always{' '}
                      <span
                        className="text-center uppercase text-[rgb(178,_199,_58)] text-[96.6667px] tracking-[-2.22222px] leading-[82.7467px]"
                        style={{ fontFamily: 'Brier, Arial, sans-serif', fontVariationSettings: '"wdth" 93, "wght" 660' }}
                      >
                        bringing
                      </span>
                    </span>
                    <span
                      className="inline-block relative text-center uppercase"
                      style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 93, "wght" 660', textDecoration: 'none' }}
                    >
                      the{' '}
                      <span
                        className="text-center uppercase text-[rgb(178,_199,_58)] text-[96.6667px] tracking-[-2.22222px] leading-[82.7467px]"
                        style={{ fontFamily: 'Brier, Arial, sans-serif', fontVariationSettings: '"wdth" 93, "wght" 660' }}
                      >
                        fight
                      </span>
                      .
                    </span>
                  </h2>
                </div>
              </div>

              {/* Social Media Marquee */}
              <SocialMediaMarquee />

              {/* Bottom Image */}
              <div className="items-end flex justify-center pointer-events-none absolute left-[0%] right-[0%] bottom-[0%] z-[5]">
                <div className="items-end flex justify-center pointer-events-none relative">
                  <img
                    src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F70a59150db0b0d41b9497f3fd347d5ca92f6b5a3.webp?generation=1776330606984573&alt=media"
                    className="block max-w-full overflow-clip pointer-events-none relative align-middle w-[866.667px] h-[708.889px] bottom-[-53.3333px] shrink-[0]"
                    alt="Lando Norris"
                  />
                  <div className="absolute bottom-[31.1111px]">
                    <a
                      href="mailto:business@landonorris.com"
                      className="items-center border flex justify-center max-w-full h-[53.3333px] bg-[rgb(210,_255,_0)] border-[rgb(210,_255,_0)] text-[rgb(40,_44,_32)] pt-0 pr-[17.7778px] pb-0 pl-[17.7778px] rounded-[0.6rem]"
                    >
                      <div className="items-center flex justify-center gap-[11.1111px]">
                        <div className="overflow-clip">
                          <div
                            aria-label="business enquiries"
                            className="font-extrabold uppercase whitespace-pre-line text-[17.7778px] leading-[17.7778px]"
                            style={{ fontVariationSettings: '"wdth" 86', textShadow: 'rgb(40, 44, 32) 0px 17.7778px 0px' }}
                          >
                            {['b', 'u', 's', 'i', 'n', 'e', 's', 's', ' ', 'e', 'n', 'q', 'u', 'i', 'r', 'i', 'e', 's'].map((letter, i) => (
                              <span
                                key={i}
                                className="inline-block uppercase"
                                style={{ fontVariationSettings: '"wdth" 86', textDecoration: 'none', textShadow: 'rgb(40, 44, 32) 0px 17.7778px 0px' }}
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
  );
}
