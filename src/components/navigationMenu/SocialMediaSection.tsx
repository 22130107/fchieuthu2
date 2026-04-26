import React from 'react';

export default function SocialMediaSection() {
  const socialImages = [
    {
      url: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Ff1c8cf2db2c40c2e4d0b12e458abab7cfbe141a0.webp?generation=1776330606803759&alt=media',
      transform: 'translate-x-[-533.333px] translate-y-[129.778px] -rotate-21',
      scale: 'scale-[0.7756_0.7756]',
      zIndex: 'z-[1]',
    },
    {
      url: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Ff8f0f3040d8d8ec84a47dde9e554bf1c7acf990a.webp?generation=1776330606867958&alt=media',
      transform: 'translate-x-[-391.111px] translate-y-[71.1111px] -rotate-14',
      scale: 'scale-[0.8498_0.8498]',
      zIndex: 'z-[2]',
    },
    {
      url: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F42514cb154d4d9b9ce96a6ae06a0c09bfe4079e7.webp?generation=1776330606923166&alt=media',
      transform: 'translate-x-[-195.556px] translate-y-[23.1111px] -rotate-7',
      scale: 'scale-[0.9346_0.9346]',
      zIndex: 'z-[3]',
    },
    {
      url: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Ff0bf9f9e5370f3063784e648dee31b0da0ce50ca.webp?generation=1776330606872652&alt=media',
      transform: '',
      scale: '',
      zIndex: 'z-[10]',
    },
    {
      url: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F41a08401a7375f9c3f3a33c53ca7ace9ac702a11.webp?generation=1776330606867911&alt=media',
      transform: 'translate-x-[195.556px] translate-y-[23.1111px] rotate-7',
      scale: 'scale-[0.9346_0.9346]',
      zIndex: 'z-[3]',
    },
    {
      url: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F601c419ade348a6a24bdc68f10d05478e5e3da94.webp?generation=1776330606872277&alt=media',
      transform: 'translate-x-[391.111px] translate-y-[71.1111px] rotate-14',
      scale: 'scale-[0.8498_0.8498]',
      zIndex: 'z-[2]',
    },
    {
      url: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fc0e0c5bac0da2f192f350955f122a8dab40ce099.webp?generation=1776330606923211&alt=media',
      transform: 'translate-x-[533.333px] translate-y-[129.778px] rotate-21',
      scale: 'scale-[0.7756_0.7756]',
      zIndex: 'z-[1]',
    },
  ];

  const socialLinks = [
    { label: 'tiktok', href: 'https://www.tiktok.com/@landonorris' },
    { label: 'instagram', href: 'https://www.instagram.com/lando' },
    { label: 'Youtube', href: 'https://www.youtube.com/@LandoNorris' },
    { label: 'Twitch', href: 'https://www.twitch.tv/landonorris' },
  ];

  return (
    <section className="relative text-[rgb(17,_17,_18)] z-[5]">
      <div className="ml-auto mr-auto w-full max-w-[1920px] pt-0 pr-[22.2222px] pb-0 pl-[22.2222px]">
        <div className="h-[142.222px]"></div>
        <div className="items-center flex justify-center">
          <div className="items-center flex flex-col justify-start text-center w-full gap-[44.4444px]">
            <div className="relative text-center">
              <div className="flex ml-auto mr-auto relative text-center w-[62.2222px] h-[62.2222px] text-[rgb(210,_255,_0)]">
                <div className="table text-center content-['']" style={{ gridArea: '1 / 1 / 2 / 2' }}></div>
                <img
                  src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F6639745332152faaaefd981085e4633dadd07287.png?generation=1777189218037537&alt=media"
                  className="size-full overflow-clip text-center aspect-[auto_62_/_62]"
                  alt="Icon"
                />
                <div className="table text-center content-['']" style={{ gridArea: '1 / 1 / 2 / 2' }}></div>
              </div>
            </div>

            <h2
              aria-label="what's upOn Socials"
              className="items-center flex flex-col font-bold justify-start text-center uppercase whitespace-pre-line text-[80px] tracking-[-2.22222px] leading-[70.88px]"
              style={{ fontVariationSettings: '"wdth" 93, "wght" 750' }}
            >
              <div className="overflow-clip text-center uppercase" style={{ fontVariationSettings: '"wdth" 93, "wght" 750' }}>
                <div className="text-center uppercase" style={{ clipPath: 'ellipse(100% 120% at 50% 0%)', fontVariationSettings: '"wdth" 93, "wght" 750' }}>
                  <span className="text-center uppercase" style={{ fontVariationSettings: '"wdth" 93, "wght" 750' }}>
                    <span className="text-center uppercase" style={{ fontVariationSettings: '"wdth" 93, "wght" 750' }}>
                      what's up
                    </span>
                  </span>
                </div>
                <div className="text-center uppercase" style={{ clipPath: 'ellipse(100% 120% at 50% 0%)', fontVariationSettings: '"wdth" 93, "wght" 750' }}>
                  <span className="text-center uppercase" style={{ fontVariationSettings: '"wdth" 93, "wght" 750' }}>
                    <span className="text-center uppercase" style={{ fontFamily: 'Brier, Arial, sans-serif', fontVariationSettings: '"wdth" 93, "wght" 750' }}>
                      On Socials
                    </span>
                  </span>
                </div>
              </div>
            </h2>

            <div className="items-center flex justify-center relative text-center w-full h-[640px] max-w-[1422.22px]">
              {socialImages.map((image, idx) => (
                <div
                  key={idx}
                  className={`overflow-clip absolute text-center w-[355.556px] h-[622.222px] ${image.transform} ${image.scale} ${image.zIndex} shrink-[0] rounded-[3.684725rem]`}
                >
                  <div className="size-full overflow-hidden absolute text-center left-0 top-0 right-[0%] bottom-[0%] bg-black">
                    <img
                      src={image.url}
                      className="block size-full max-w-full object-cover overflow-clip absolute text-center align-middle left-[0%] top-[0%] right-[0%] bottom-[0%] z-[10]"
                      alt={`Social media ${idx + 1}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="items-center justify-start text-center mt-[66.6667px]">
              <div
                aria-label="Follow Lando on social media"
                className="text-center whitespace-pre-line text-[35.5556px] tracking-[0.888889px] leading-[36.9778px]"
                style={{ fontFamily: 'Brier, Arial, sans-serif' }}
              >
                <span className="inline-block relative text-center" style={{ clipPath: 'inset(0px 0% 0px 0px)', textDecoration: 'none' }}>
                  Follow Lando on social media
                </span>
              </div>
            </div>

            <div className="flex text-center gap-[33.3333px]">
              {socialLinks.map((link, idx) => (
                <a key={idx} href={link.href} className="block max-w-full text-center">
                  <div className="text-center" style={{ clipPath: 'polygon(0px -2%, 0px 94%, 100% 94%, 100% -2%)' }}>
                    <div
                      aria-label={link.label}
                      className="font-extrabold text-center uppercase whitespace-pre-line text-[17.7778px] leading-[17.7778px]"
                      style={{ fontVariationSettings: '"wdth" 86', textShadow: 'rgb(17, 17, 18) 0px 17.7778px 0px' }}
                    >
                      <span
                        className="inline-block relative text-center uppercase"
                        style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 86', textDecoration: 'none', textShadow: 'rgb(17, 17, 18) 0px 17.7778px 0px' }}
                      >
                        {link.label.split('').map((letter, i) => (
                          <span
                            key={i}
                            className="inline-block text-center uppercase"
                            style={{ fontVariationSettings: '"wdth" 86', textDecoration: 'none', textShadow: 'rgb(17, 17, 18) 0px 17.7778px 0px' }}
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
        <div className="h-[142.222px]"></div>
      </div>
    </section>
  );
}
