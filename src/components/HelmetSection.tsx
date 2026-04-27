import React from 'react';

export default function HelmetSection() {
  return (
    <div className="bg-[rgb(17,_17,_18)]">
      <section className="relative z-[6]">
        <div className="ml-auto mr-auto relative w-full pt-[44.4444px] pb-[22.2222px]">
          <div className="grid w-full grid-rows-[auto] gap-[normal_22.2222px] auto-cols-[1fr]" style={{ gridTemplateColumns: '23.55% 23.55% 23.55% 23.55%' }}>
            <div className="items-start flex flex-col justify-start" style={{ gridArea: '1 / 1 / 2 / 3' }}>
              <h2
                aria-label="Helmets"
                className="font-bold uppercase whitespace-pre-line text-[80px] tracking-[-2.22222px] leading-[70.88px]"
                style={{ fontVariationSettings: '"wdth" 93, "wght" 750' }}
              >
                <span
                  className="inline-block relative uppercase"
                  style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 93, "wght" 750', textDecoration: 'none' }}
                >
                  Helmets
                </span>
              </h2>
              <h2
                aria-label="Hall of Fame"
                className="font-bold uppercase whitespace-pre-line text-[80px] tracking-[-2.22222px] leading-[70.88px]"
                style={{ fontVariationSettings: '"wdth" 93, "wght" 750' }}
              >
                <span
                  className="inline-block relative uppercase"
                  style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 93, "wght" 750', textDecoration: 'none' }}
                >
                  <span
                    className="uppercase text-[rgb(178,_199,_58)] text-[83.3333px] leading-[73.8333px]"
                    style={{ fontFamily: 'Brier, Arial, sans-serif', fontVariationSettings: '"wdth" 93, "wght" 750' }}
                  >
                    Hall of Fame
                  </span>
                </span>
              </h2>
            </div>
            <div className="items-start justify-start text-[rgb(185,_187,_173)]" style={{ gridArea: '1 / 3 / 2 / 4' }}>
              <p
                aria-label="From his iconic blobs to innovative one-off designs, Lando has always been passionate about designing innovative and memorable helmets."
                className="whitespace-pre-line text-[22.2222px] tracking-[-0.222222px] leading-[27.7778px]"
                style={{ fontVariationSettings: '"wdth" 100, "wght" 500' }}
              >
                <span
                  className="inline-block relative"
                  style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 100, "wght" 500', textDecoration: 'none' }}
                >
                  From his iconic blobs to innovative one-off
                </span>
                <span
                  className="inline-block relative"
                  style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 100, "wght" 500', textDecoration: 'none' }}
                >
                  designs, Lando has always been
                </span>
                <span
                  className="inline-block relative"
                  style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 100, "wght" 500', textDecoration: 'none' }}
                >
                  passionate about designing innovative
                </span>
                <span
                  className="inline-block relative"
                  style={{ clipPath: 'inset(0px 0% 0px 0px)', fontVariationSettings: '"wdth" 100, "wght" 500', textDecoration: 'none' }}
                >
                  and memorable helmets.
                </span>
              </p>
            </div>
          </div>
          <div className="h-[155.556px]"></div>
          <div role="list" className="grid-cols-4 grid grid-rows-[auto] gap-[22.2222px] auto-cols-[1fr]">
            {[
              {
                name: 'Season',
                year: '2025',
                helmetImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fa48170bdeccd1cbbb42e0306c632a4eebfa407f4.webp?generation=1776330604421186&alt=media',
                bgImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fc5dfebfa45ad978be04b54764eaed1642835e691.webp?generation=1776330604499721&alt=media',
                gridArea: '1 / 1 / 2 / 2',
              },
              {
                name: 'Discoball',
                year: '2025',
                helmetImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F0c469913d0fbdf87e83a45a73178143982d76af1.webp?generation=1776330604651316&alt=media',
                bgImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fecdd84cf370035aca78ee95b93d841e749a628e6.webp?generation=1776330604652738&alt=media',
                gridArea: '1 / 2 / 2 / 3',
              },
              {
                name: 'Dark Glitter',
                year: '2025',
                helmetImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F1299c90f4ad444bca7cdb08681411570e5acacec.webp?generation=1776330604713382&alt=media',
                bgImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F654822377edd446a58e2c6a2fee2be276b81e675.webp?generation=1776330604733313&alt=media',
                gridArea: '1 / 3 / 2 / 4',
              },
              {
                name: 'Season',
                year: '2024',
                helmetImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F779db85703a3cdbbaa3e132d7ca7cbfd9b247a6a.webp?generation=1776330604843461&alt=media',
                bgImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fd49712b817e2e1c1bfc69e5d0da772f4e83ba918.webp?generation=1776330604879355&alt=media',
                gridArea: '1 / 4 / 2 / 5',
              },
              {
                name: 'Porcelain',
                year: '2024',
                helmetImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F865b39a8976f0e4809297d422c09018fcd6a6e97.webp?generation=1776330604941390&alt=media',
                bgImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F53a4883b55eca0485a28f7de1e61ab118b790a2e.webp?generation=1776330605140966&alt=media',
                gridArea: '2 / 1 / 3 / 2',
              },
              {
                name: 'Japan',
                year: '2024',
                helmetImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F2c1d5f5cf4f157e42425f030ce10feb8a8dc7435.webp?generation=1776330605074086&alt=media',
                bgImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F3d1b4af648a9f9992bb0bcd4ee926ab6e07f2134.webp?generation=1776330605149717&alt=media',
                gridArea: '2 / 2 / 3 / 3',
              },
              {
                name: 'GIF',
                year: '2024',
                helmetImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F36b6bfea7ca6b701d4146e0dcf87657fdd7fcd3a.webp?generation=1776330605203524&alt=media',
                bgImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F076f463f4ecd0f38bfee53ae847b35bf9bea3399.webp?generation=1776330605203656&alt=media',
                gridArea: '2 / 3 / 3 / 4',
              },
              {
                name: 'Dark Mode',
                year: '2024',
                helmetImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F811f925ba89e4533be6ba40ed58294356afacb0d.webp?generation=1776330605277608&alt=media',
                bgImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fac2385b55cb8e65b42266ea82dd5d9560fb6b92f.webp?generation=1776330605349384&alt=media',
                gridArea: '2 / 4 / 3 / 5',
              },
              {
                name: 'Race',
                year: '2023',
                helmetImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F1e0efe86c37115d8a1792818e1f54fee03c0a966.webp?generation=1776330605419665&alt=media',
                bgImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F8c61dec66ec20a12c8e0996b0561f93d1aac675b.webp?generation=1776330605394357&alt=media',
                gridArea: '3 / 1 / 4 / 2',
              },
              {
                name: 'Las Vegas',
                year: '2023',
                helmetImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F81cd9d3e3a052c149a3b98348202aa264b3329e0.webp?generation=1776330605522904&alt=media',
                bgImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F8a9ecef8371c038a2cb67505cd41b39389d40f3b.webp?generation=1776330605523046&alt=media',
                gridArea: '3 / 2 / 4 / 3',
              },
              {
                name: 'Chrome',
                year: '2023',
                helmetImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Ffc711580e5cc39accbb8bb059b2693b8ae8004e7.webp?generation=1776330605656365&alt=media',
                bgImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F34045ae99f58cceb45ab1c8b20055172250ef37f.webp?generation=1776330605720975&alt=media',
                gridArea: '3 / 3 / 4 / 4',
              },
              {
                name: 'Beachball',
                year: '2023',
                helmetImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F72eeae5cddc8c808b5512b3c48878ec7cd1c17bf.webp?generation=1776330605720935&alt=media',
                bgImage: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fc6e9da2ea747530d5d962893923d81cf7aad27a8.webp?generation=1776330605721908&alt=media',
                gridArea: '3 / 4 / 4 / 5',
              },
            ].map((helmet, idx) => (
              <div key={idx} role="listitem" className="relative border border-gray-700 rounded-lg p-4 hover:border-[rgb(210,255,0)] transition-colors" style={{ gridArea: helmet.gridArea }}>
                <div className="relative">
                  <div className="flex relative w-full aspect-[406.89_/_411]">
                    <div className="items-center flex justify-center absolute left-[0%] top-[0%] right-[0%] bottom-[0%] z-[0]">
                      <div>
                        <img
                          src={helmet.helmetImage}
                          className="inline-block size-full max-w-full overflow-clip relative align-middle left-[0%] top-[0%]"
                          style={{ textDecoration: 'none' }}
                          alt={`${helmet.name} ${helmet.year}`}
                        />
                      </div>
                      <img
                        src={helmet.bgImage}
                        className="bg-center bg-cover block size-full max-w-full overflow-clip absolute align-middle left-[0%] top-[0%] right-[0%] bottom-[0%] scale-[1.05_1.05]"
                        style={{
                          backgroundImage: 'url("https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F783f349a463ea57fd06859181adb1287d29a063f.webp?generation=1776330604566796&alt=media")',
                          clipPath: 'ellipse(100% 0% at 50% 0%)',
                        }}
                        alt=""
                      />
                    </div>
                  </div>
                  <div className="items-center flex justify-end absolute h-[35.5556px] right-[0%] bottom-[0%] z-[5]">
                    <h3 className="font-semibold text-[16px] text-[rgb(185,_187,_173)]">{helmet.name}</h3>
                    <div className="items-center flex justify-end ml-[14.2222px]">
                      <div className="font-bold text-[rgb(210,_255,_0)] text-[16px]">{helmet.year}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
