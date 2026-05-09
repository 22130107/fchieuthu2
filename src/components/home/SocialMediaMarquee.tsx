import React from 'react';

export default function SocialMediaMarquee() {
  const socialIcons = [
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fc7b683b7162ef5fca423e658d550e4e1d7424a8a.svg?generation=1777189218163124&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F8b0bef395b79563e3a2fc0943700be872a45a5b9.svg?generation=1777189218175351&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F45e6df1e2de407a6c8fc9321155eafab4e52a9f9.svg?generation=1777189218159136&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fefb5429a30a6d566575b805dd33c509d3f87b5f8.svg?generation=1777189218156655&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Ff00205819f34307e74f025db82c95d58b583ed51.svg?generation=1777189218138539&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F75c11e92fa4ad69d5425eaeda389778106444123.svg?generation=1777189218162176&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fb418e35fc246867cd2681059f7d46b6fe31f7119.svg?generation=1777189218162720&alt=media',
  ];

  const socialIcons2 = [
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F7df3e24dd0c59fe915f13c259563589f2eed3239.svg?generation=1776330607182866&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F28ad9613e0572ee09555cdaadbd40435a6e3fc24.svg?generation=1777189218172308&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F24c1062e5ce2d4bc740264ea7371a792d0307591.svg?generation=1776330607260349&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F7a452574c8ade24741bfb66460ebe0b35c63abdc.svg?generation=1776330607325011&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F8665b4a186450ca1b288eeb2f2140ec6b536af10.svg?generation=1776330607324890&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F8f505d69ca58d520e7eb6ebaf140a146024668ab.svg?generation=1776330607390564&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F9ad43cbe655c5f55f2b81fa357b2d3f27e1b9b34.svg?generation=1776330607390563&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F58652b0f5db97515cd7fe2561e10648a551ea6be.svg?generation=1776330607458404&alt=media',
  ];

  const socialIcons3 = [
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fdb46484b51f8fd31c9a5cf3cd80aa42d0d1e053f.svg?generation=1777189218384732&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fd7c1046b7773ec66169444bf9a549e91eb736ec3.svg?generation=1777189218394825&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F22a258ccc6791d2f8344d0fc1ffd5c7bde430475.svg?generation=1777189218428670&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fc79835ebe502c5cc3162447d08051b383c2516e8.svg?generation=1777189218445893&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fcbb18b8a2e6cb808ce5692f004c8e63f71833ba8.svg?generation=1777189218436460&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F5de2a848f4ca1ba627566a509c74aa57fe5aab90.svg?generation=1777189218457380&alt=media',
    'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Ffc5fb49ddb10e2d7f0c3a0235d358a2da279612f.svg?generation=1777189218448256&alt=media',
  ];

  const IconRow = ({ icons }: { icons: string[] }) => (
    <div className="flex relative gap-[44.4444px] shrink-[0]">
      {icons.map((icon, idx) => (
        <div key={idx} className="items-center flex justify-center text-[rgb(210,_255,_0)] shrink-[0]">
          <div className="flex w-full h-[46.6667px]">
            <div className="table content-['']" style={{ gridArea: '1 / 1 / 2 / 2' }}></div>
            <div className="fill-none size-full overflow-hidden align-middle">
              <img src={icon} className="block size-full" alt={`Social ${idx + 1}`} />
            </div>
            <div className="table content-['']" style={{ gridArea: '1 / 1 / 2 / 2' }}></div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="items-start flex justify-start overflow-clip absolute h-[46.6667px] left-[0%] right-[0%] bottom-[66.6667px] gap-[44.4444px] z-[-1]">
      <div className="relative w-screen z-[5]">
        <div className="flex relative w-[110%] ml-[-5%]" style={{ transform: 'translate3d(71.0957px, 0px, 0px)' }}>
          <div className="flex relative translate-x-[-32.2908%] shrink-[0]">
            <div className="items-center flex justify-start text-[153.6px] shrink-[0]">
              <IconRow icons={socialIcons} />
              {socialIcons2.map((icon, idx) => (
                <div key={idx} className="items-center flex justify-center text-[rgb(210,_255,_0)] shrink-[0]">
                  <img src={icon} className="flex max-w-full overflow-clip align-middle w-full h-[46.6667px]" alt={`Social ${idx + 1}`} />
                  <div className="w-[44.4444px] h-0 shrink-[0]"></div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex relative translate-x-[-31.585%] shrink-[0]">
            <div className="items-center flex justify-start text-[153.6px] shrink-[0]">
              <IconRow icons={socialIcons3} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
