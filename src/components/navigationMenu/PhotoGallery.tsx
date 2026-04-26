import React from 'react';

interface Photo {
  label: string;
  src: string;
  alt: string;
  width: string;
  height: string;
}

interface QuoteCard {
  text: string;
  signature: string;
}

export default function PhotoGallery() {
  const photos: Photo[] = [
    {
      label: 'Qatar, 2024',
      src: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F8636c3233d29c04b302f6908cbf069bb63bd75c5.webp?generation=1776330603767317&alt=media',
      alt: 'Lando in casual clothes walking through paddock',
      width: '230.85px',
      height: '286.083px',
    },
    {
      label: 'FIA Prize Giving, 2024',
      src: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fcf3f098ea88153f52f380118231913c9a00c2973.webp?generation=1776330603968833&alt=media',
      alt: 'Lando lifting trophy in tux',
      width: '250.515px',
      height: '250.515px',
    },
    {
      label: 'Miami GP, 2024',
      src: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F0800e3cc8228c939720498ba0d80df646ab33d2f.webp?generation=1776330604130774&alt=media',
      alt: 'Lando lifting trophy',
      width: '559.854px',
      height: '508.554px',
    },
    {
      label: 'Monaco, 2023',
      src: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F82c86e735bda92286ad768fac51be6ea43ca184e.webp?generation=1776330604044831&alt=media',
      alt: 'Lando playing golf',
      width: '187.929px',
      height: '179.208px',
    },
    {
      label: 'Britain, 2025',
      src: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F2af9fbe3bff4cf57fb931c9c89938aa6c9a05c0a.webp?generation=1776330604044805&alt=media',
      alt: 'Lando in f1 car',
      width: '271.462px',
      height: '245.812px',
    },
    {
      label: 'Barcelona, 2024',
      src: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Faa67690970363aadd9d3f2c76a9e5b1a24096129.webp?generation=1776330604108209&alt=media',
      alt: 'Lando taking photo out of a plane',
      width: '521.122px',
      height: '521.122px',
    },
  ];

  const quoteCard1: QuoteCard = {
    text: "It doesn't matter where you start, it's how you progress from there.",
    signature: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F58add8bc334bb1b925c18d2e90582238769278a5.svg?generation=1776330603981087&alt=media',
  };

  const quoteCard2: QuoteCard = {
    text: "Since I was 7 years old and had my first experience with kart racing, I've worked tirelessly to make that dream come true.",
    signature: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fba093b6f703db702c00a15eb4da2e63105fb8f73.webp?generation=1776330604108201&alt=media',
  };

  return (
    <section className="relative h-[2877px]">
      <div className="ml-auto mr-auto sticky w-full top-0">
        <div>
          <div className="relative">
            <div className="flex sticky top-0">
              <div
                className="flex h-screen pt-[59.85px] pr-[22.2222px] pb-[44.4444px] pl-[1440px] shrink-[0]"
                style={{ transform: 'translate3d(-0.3193px, 0px, 0px)' }}
              >
                {/* Column 1 */}
                <div className="items-start flex flex-col h-full justify-start shrink-[0]">
                  <div className="relative">
                    <div className="flex flex-col gap-[22.2222px]">
                      <div className="flex overflow-clip text-[rgb(180,_184,_165)] gap-[11.1111px]">
                        <div
                          aria-label={photos[0].label}
                          className="uppercase whitespace-pre-line text-[11.1111px] leading-[11.1111px]"
                          style={{ fontVariationSettings: '"wdth" 100, "wght" 700' }}
                        >
                          <span className="relative uppercase" style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 100, "wght" 700' }}>
                            {photos[0].label}
                          </span>
                        </div>
                      </div>
                      <div className="items-center flex justify-end overflow-clip" style={{ width: photos[0].width, height: photos[0].height }}>
                        <img
                          alt={photos[0].alt}
                          src={photos[0].src}
                          className="block object-cover overflow-clip pointer-events-none align-middle w-[calc(100%+71.1111px)] h-[calc(100%+71.1111px)] origin-[0%_50%] translate-x-[15.8809px] shrink-[0]"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mt-auto relative left-[123.291px] mb-[71.991px]">
                    <div className="flex flex-col gap-[22.2222px]">
                      <div className="flex overflow-clip text-[rgb(180,_184,_165)] gap-[11.1111px]">
                        <div
                          aria-label={photos[1].label}
                          className="uppercase whitespace-pre-line text-[11.1111px] leading-[11.1111px]"
                          style={{ fontVariationSettings: '"wdth" 100, "wght" 700' }}
                        >
                          <span className="relative uppercase" style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 100, "wght" 700' }}>
                            {photos[1].label}
                          </span>
                        </div>
                      </div>
                      <div className="items-center flex justify-end overflow-clip" style={{ width: photos[1].width, height: photos[1].height }}>
                        <img
                          alt={photos[1].alt}
                          src={photos[1].src}
                          className="block object-cover overflow-clip pointer-events-none align-middle w-[calc(100%+71.1111px)] h-[calc(100%+71.1111px)] origin-[0%_50%] translate-x-[11.6978px] shrink-[0]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-[269.41px] shrink-[0]"></div>

                {/* Column 2 with Quote */}
                <div className="items-start flex flex-col h-full justify-start shrink-[0]">
                  <div className="relative mt-[14.2785px] max-w-[308.889px]">
                    <div className="flex flex-col gap-[22.2222px]">
                      <div className="flex flex-col gap-[22.2222px]">
                        <div
                          aria-label={quoteCard1.text}
                          className="whitespace-pre-line text-[rgb(180,_184,_165)] text-[26.6667px] tracking-[0.888889px] leading-[25.0667px]"
                          style={{ fontFamily: 'Brier, Arial, sans-serif' }}
                        >
                          <span className="relative" style={{ clipPath: 'inset(0px 0% 0px 0px)' }}>
                            It doesn't matter <span className="text-[rgb(221,_225,_210)]">where</span>
                          </span>
                          <span className="relative" style={{ clipPath: 'inset(0px 0% 0px 0px)' }}>
                            you start, it's <span className="text-[rgb(221,_225,_210)]">how</span> you
                          </span>
                          <span className="relative" style={{ clipPath: 'inset(0px 0% 0px 0px)' }}>
                            progress from there.
                          </span>
                        </div>
                        <div className="w-[73.3333px] h-[33.3333px]">
                          <img
                            alt="Lando's signature in lime color"
                            src={quoteCard1.signature}
                            className="inline-block size-full max-w-full object-cover overflow-clip align-middle"
                            style={{ textDecoration: 'none' }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-auto relative">
                    <div className="flex flex-col gap-[22.2222px]">
                      <div className="flex overflow-clip text-[rgb(180,_184,_165)] gap-[11.1111px]">
                        <div
                          aria-label={photos[2].label}
                          className="uppercase whitespace-pre-line text-[11.1111px] leading-[11.1111px]"
                          style={{ fontVariationSettings: '"wdth" 100, "wght" 700' }}
                        >
                          <span className="relative uppercase" style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 100, "wght" 700' }}>
                            {photos[2].label}
                          </span>
                        </div>
                      </div>
                      <div className="items-center flex justify-end overflow-clip" style={{ width: photos[2].width, height: photos[2].height }}>
                        <img
                          alt={photos[2].alt}
                          src={photos[2].src}
                          className="block object-cover overflow-clip pointer-events-none align-middle w-[calc(100%+71.1111px)] h-[calc(100%+71.1111px)] origin-[0%_50%] shrink-[0]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[85.5px] left-[0%] bottom-[-85.5px]"></div>
    </section>
  );
}
