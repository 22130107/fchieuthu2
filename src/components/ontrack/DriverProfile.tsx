import React, { useEffect, useRef, useState } from 'react';

interface RaceInfo {
  round?: number;
  location: string;
  flag: string;
  date?: string;
  track?: string;
  team?: string;
  teamLogo?: string;
  locationImage?: string;
}

interface DriverProfileProps {
  driverName: string;
  driverNickname: string;
  age: number;
  location: string;
  countryFlag: string;
  tagline: string;
  description: string;
  highlightText: string;
  previousRace?: RaceInfo;
  nextRace?: RaceInfo;
  upcomingRace?: RaceInfo;
}

export function DriverProfile({
  driverName,
  driverNickname,
  age,
  location,
  countryFlag,
  tagline,
  description,
  highlightText,
  previousRace,
  nextRace,
  upcomingRace,
}: DriverProfileProps) {
  const DESIGN_WIDTH = 2400;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const update = () => {
      if (wrapperRef.current) {
        setScale(wrapperRef.current.offsetWidth / DESIGN_WIDTH);
      }
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // Height of the inner content at design size, scaled down
  const DESIGN_HEIGHT = 1068.75;
  const scaledHeight = DESIGN_HEIGHT * scale;

  return (
    <div ref={wrapperRef} style={{ width: '100%', height: `${scaledHeight}px`, overflow: 'hidden', position: 'relative' }}>
      <div style={{ width: `${DESIGN_WIDTH}px`, transformOrigin: 'top left', transform: `scale(${scale})`, position: 'absolute', top: 0, left: 0 }}>
        <div className="h-fit text-[rgb(244,_244,_237)] text-[14px] leading-[20px]" style={{"fontFamily":"\"Mona Sans Variable\", Arial, sans-serif","textDecoration":"none"}}>
      <div className="flex flex-col ml-auto mr-auto relative w-full h-[1068.75px] max-w-[1920px] pt-[95.5556px] pr-[22.2222px] pb-0 pl-[22.2222px]">
        <div className="flex flex-col h-full pt-0 pr-0 pb-[22.2222px] pl-0">
          <div className="items-center flex justify-end relative">
            <div className="items-center flex justify-start relative w-full h-[297.778px]">
            </div>
            <div aria-label={driverName} className="pointer-events-none uppercase whitespace-pre-line text-[396.444px] tracking-[-3.33333px] leading-[351.25px] shrink-[0]" style={{"fontVariationSettings":"\"wdth\" 95, \"wght\" 700"}}>
              <div className="overflow-clip pointer-events-none uppercase" style={{"fontVariationSettings":"\"wdth\" 95, \"wght\" 700"}}>
                <div className="pointer-events-none uppercase" style={{"clipPath":"ellipse(100% 120% at 50% 0%)","fontVariationSettings":"\"wdth\" 95, \"wght\" 700"}}>
                  <span className="pointer-events-none uppercase" style={{"fontVariationSettings":"\"wdth\" 95, \"wght\" 700"}}>
                    {driverName.split('').map((char, idx) => (
                      <span key={idx} className="inline-block pointer-events-none uppercase" style={{"fontVariationSettings":"\"wdth\" 95, \"wght\" 700","textDecoration":"none"}}>{char}</span>
                    ))}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="grid w-full grid-rows-[auto] gap-[normal_22.2222px] auto-cols-[1fr]" style={{"gridTemplateColumns":"23.55% 23.55% 23.55% 23.55%"}}>
            <div className="grid-cols-2 grid grid-rows-[auto] gap-[22.2222px] auto-cols-[1fr]" style={{"gridArea":"1 / 3 / 2 / 5"}}>
              <div aria-label={driverNickname} className="justify-self-start uppercase whitespace-pre-line text-[36.6667px] tracking-[-0.111111px] leading-[35.5667px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700","gridArea":"1 / 1 / 2 / 2"}}>
                <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 75, \"wght\" 700","textDecoration":"none"}}>{driverNickname}</span>
              </div>
              <div className="flex justify-between" style={{"gridArea":"1 / 2 / 2 / 3"}}>
                <div aria-label={`${age} y.o`} className="uppercase whitespace-pre-line text-[36.6667px] tracking-[-0.111111px] leading-[35.5667px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}}>
                  <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 75, \"wght\" 700","textDecoration":"none"}}>{age} y.o</span>
                </div>
                <div className="flex gap-[11.1111px]">
                  <div aria-label={location} className="uppercase whitespace-pre-line text-[36.6667px] tracking-[-0.111111px] leading-[35.5667px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}}>
                    <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 75, \"wght\" 700","textDecoration":"none"}}>{location}</span>
                  </div>
                  <div className="flex relative h-[16.3111px] top-[3.55556px] rounded-[0.2222225rem]">
                    <img alt={`${location} Flag`} src={countryFlag} className="block size-full max-w-full object-cover overflow-clip align-middle" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grow size-full mt-auto relative grid-rows-[auto] basis-[0%] gap-[normal_22.2222px] auto-cols-[1fr]" style={{"gridTemplateColumns":"23.55% 23.55% 23.55% 23.55%"}}>
            <div className="grid-cols-2 items-start flex flex-col justify-end grid-rows-[auto_auto] gap-[16px] auto-cols-[1fr]" style={{"gridArea":"1 / 3 / 2 / 5"}}>
              <div className="grow basis-0 max-h-[142.222px] min-h-[71.1111px]"></div>
              <div className="flex flex-col gap-[22.2222px]">
                <div className="flex overflow-clip text-[rgb(185,_187,_173)] gap-[11.1111px]">
                  <div aria-label={tagline} className="uppercase whitespace-pre-line text-[11.1111px] leading-[11.1111px]" style={{"fontVariationSettings":"\"wdth\" 100, \"wght\" 700"}}>
                    <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 100, \"wght\" 700","textDecoration":"none"}}>{tagline}</span>
                  </div>
                </div>
                <div className="max-w-[728.889px]">
                  <h2 aria-label={description} className="font-bold whitespace-pre-line text-[40px] tracking-[-1.11111px] leading-[44px]" style={{"fontVariationSettings":"\"wdth\" 100, \"wght\" 500"}}>
                    {description.split('\n').map((line, idx) => {
                      if (line.includes(highlightText)) {
                        const parts = line.split(highlightText);
                        return (
                          <span key={idx} className="inline-block relative" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 100, \"wght\" 500","textDecoration":"none"}}>
                            {parts[0]}
                            <span className="text-[rgb(210,_255,_0)]" style={{"fontFamily":"Brier, Arial, sans-serif","fontVariationSettings":"\"wdth\" 100, \"wght\" 500"}}>{highlightText}</span>
                            {parts[1]}
                          </span>
                        );
                      }
                      return (
                        <span key={idx} className="inline-block relative" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 100, \"wght\" 500","textDecoration":"none"}}>{line}</span>
                      );
                    })}
                  </h2>
                </div>
                <div className="flex relative h-[270px] mt-[44.4444px]">
                  {previousRace && (
                    <div>
                      <div role="list">
                        <div role="listitem">
                          <div className="relative w-[132.222px] h-[271.111px] aspect-[119_/_244] text-[rgb(59,_60,_56)] z-[10]" style={{"clipPath":"ellipse(100% 120% at 50% 0%)"}}>
                            <div className="absolute left-[0%] top-[0%] right-[0%] bottom-[0%] z-[-1]">
                              <div className="table content-[&quot;&quot;]" style={{"gridArea":"1 / 1 / 2 / 2"}}></div>
                              <div className="inline fill-none size-full overflow-hidden align-middle">
                                <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fde38fa4d443b94cbc94e642355fb67fc2c3a8149.svg?generation=1777457489532979&amp;alt=media" className="inline size-full" />
                              </div>
                              <div className="table content-[&quot;&quot;]" style={{"gridArea":"1 / 1 / 2 / 2"}}></div>
                            </div>
                            <div className="items-start flex justify-start relative h-[23.1111px] text-[rgb(185,_187,_173)]">
                              <div aria-label="previous" className="uppercase whitespace-pre-line text-[11.1111px] leading-[11.1111px]" style={{"fontVariationSettings":"\"wdth\" 100, \"wght\" 700"}}>
                                <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 100, \"wght\" 700","textDecoration":"none"}}>previous</span>
                              </div>
                            </div>
                            <div className="items-center flex flex-col justify-start h-[122.667px] text-[rgb(244,_244,_237)] gap-[11.1111px]">
                              <div className="relative h-[83.5556px]">
                                <div className="flex ml-auto mr-auto relative w-[97.7778px] h-[83.5556px]">
                                  <div className="table content-[&quot;&quot;]" style={{"gridArea":"1 / 1 / 2 / 2"}}></div>
                                  <img src={previousRace.flag} className="size-full overflow-clip aspect-[auto_78_/_66]" />
                                  <div className="table content-[&quot;&quot;]" style={{"gridArea":"1 / 1 / 2 / 2"}}></div>
                                </div>
                              </div>
                              <div className="flex overflow-clip gap-[5.55556px]">
                                <div aria-label={previousRace.location} className="uppercase whitespace-pre-line text-[11.1111px] leading-[11.1111px]" style={{"fontVariationSettings":"\"wdth\" 100, \"wght\" 700"}}>
                                  <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 100, \"wght\" 700","textDecoration":"none"}}>{previousRace.location}</span>
                                </div>
                                <div aria-label="gp" className="uppercase whitespace-pre-line text-[11.1111px] leading-[11.1111px]" style={{"fontVariationSettings":"\"wdth\" 100, \"wght\" 700"}}>
                                  <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 100, \"wght\" 700","textDecoration":"none"}}>gp</span>
                                </div>
                              </div>
                            </div>
                            <div className="ml-auto mr-auto w-[80%] h-[1.11111px] bg-[rgb(59,_60,_56)]"></div>
                            <div className="items-center flex flex-col justify-center h-[122.667px] text-[rgb(244,_244,_237)] gap-[11.1111px]"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {nextRace && (
                    <div>
                      <div role="list">
                        <div role="listitem">
                          <div className="flex relative w-[306.112px] ml-[22.2222px] aspect-[275.5_/_244]">
                            <div className="items-start flex justify-start absolute h-[23.1111px] left-[0%] top-[0%] text-[rgb(185,_187,_173)]">
                              <div className="flex overflow-clip gap-[11.1111px]">
                                <div aria-label="Next" className="uppercase whitespace-pre-line text-[11.1111px] leading-[11.1111px]" style={{"fontVariationSettings":"\"wdth\" 100, \"wght\" 700"}}>
                                  <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 100, \"wght\" 700","textDecoration":"none"}}>Next</span>
                                </div>
                              </div>
                            </div>
                            <div className="size-full absolute">
                              <div className="flex w-full h-[133.333px] border-b-[1.25px]" style={{"borderBottomColor":"rgb(59, 60, 56)"}}>
                                <div className="items-center flex justify-center overflow-clip relative w-[154.667px] pt-[14.2222px] pr-0 pb-0 pl-0">
                                  <div aria-label="Rnd." className="uppercase whitespace-pre-line text-[36.6667px] tracking-[-0.111111px] leading-[35.5667px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}}>
                                    <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 75, \"wght\" 700","textDecoration":"none"}}>Rnd.</span>
                                  </div>
                                  <div aria-label={nextRace.round?.toString()} className="uppercase whitespace-pre-line text-[36.6667px] tracking-[-0.111111px] leading-[35.5667px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}}>
                                    <span className="uppercase" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}}>{nextRace.round}</span>
                                  </div>
                                  <div className="bg-center bg-no-repeat size-full absolute left-[0%] top-[0%] right-[0%] bottom-[0%] bg-size-[220%] z-[-1] border-r-[1.25px]" style={{"backgroundImage":`url("${nextRace.locationImage}")`,"borderRightColor":"rgb(59, 60, 56)"}}></div>
                                </div>
                                <div className="items-center flex flex-col justify-center overflow-clip w-[154.667px] gap-[11.1111px]">
                                  <div className="flex overflow-clip w-[37.7668px] h-[23.3333px] rounded-[0.2222225rem]">
                                    <img src={nextRace.flag} className="block size-full max-w-full object-cover overflow-clip align-middle" />
                                  </div>
                                  <div aria-label={nextRace.location} className="uppercase whitespace-pre-line text-[11.1111px] leading-[11.1111px]" style={{"fontVariationSettings":"\"wdth\" 100, \"wght\" 700"}}>
                                    <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 100, \"wght\" 700","textDecoration":"none"}}>{nextRace.location}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="items-center flex justify-center w-full h-[calc(100%-133.333px)] gap-[22.2222px] border-b-[1.25px]" style={{"borderBottomColor":"rgb(59, 60, 56)"}}>
                                <div className="relative">
                                  <div className="flex ml-auto mr-auto relative w-[107.778px] h-[56.6667px] aspect-[6.0625_/_3.1875]">
                                    <div className="table content-[&quot;&quot;]" style={{"gridArea":"1 / 1 / 2 / 2"}}></div>
                                    <img src={nextRace.teamLogo} className="size-full overflow-clip aspect-[auto_86_/_45]" />
                                    <div className="table content-[&quot;&quot;]" style={{"gridArea":"1 / 1 / 2 / 2"}}></div>
                                  </div>
                                </div>
                                <div className="items-start flex justify-start overflow-clip text-left gap-[11.1111px] max-w-[106.667px]">
                                  <div aria-label={nextRace.team} className="text-left uppercase whitespace-pre-line text-[11.1111px] leading-[11.1111px]" style={{"fontVariationSettings":"\"wdth\" 100, \"wght\" 700"}}>
                                    {nextRace.team?.split('\n').map((line, idx) => (
                                      <span key={idx} className="inline-block relative text-left uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 100, \"wght\" 700","textDecoration":"none"}}>{line}</span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex pointer-events-none absolute left-[0%] top-[0%] right-[0%] bottom-[0%] text-[rgb(59,_60,_56)] z-[2]">
                              <div className="table pointer-events-none content-[&quot;&quot;]" style={{"gridArea":"1 / 1 / 2 / 2"}}></div>
                              <div className="fill-none size-full overflow-hidden pointer-events-none align-middle">
                                <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F22cbefe58ac3dc69d222bb8ebffd94baff33cf3b.svg?generation=1777457489542221&amp;alt=media" className="block size-full" />
                              </div>
                              <div className="table pointer-events-none content-[&quot;&quot;]" style={{"gridArea":"1 / 1 / 2 / 2"}}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {nextRace?.locationImage && (
                    <div className="bg-center bg-no-repeat relative w-[22.2222px] bg-size-[auto_130%] border-t-[1.25px] border-b-[1.25px]" style={{"backgroundImage":`url("${nextRace.locationImage}")`,"borderTopColor":"rgb(59, 60, 56)","borderBottomColor":"rgb(59, 60, 56)"}}></div>
                  )}
                  {upcomingRace && (
                    <div>
                      <div role="list" className="h-full">
                        <div role="listitem" className="h-full">
                          <div className="flex h-full relative w-[426.667px] border-[rgb(59,_60,_56)] border-[1.25px]">
                            <div className="items-center flex flex-col justify-center w-[287.778px] gap-[22.2222px] shrink-[0] border-r-[1.25px]" style={{"borderRightColor":"rgb(59, 60, 56)"}}>
                              <div className="relative w-[80%] h-[60%]">
                                <div className="flex size-full ml-auto mr-auto relative">
                                  <div className="table content-[&quot;&quot;]" style={{"gridArea":"1 / 1 / 2 / 2"}}></div>
                                  <img src={upcomingRace.track} className="size-full overflow-clip aspect-[auto_183_/_128]" />
                                  <div className="table content-[&quot;&quot;]" style={{"gridArea":"1 / 1 / 2 / 2"}}></div>
                                </div>
                              </div>
                              <div className="flex text-center gap-[22.2222px]">
                                <div className="text-center">
                                  <div className="items-start flex justify-start overflow-clip text-left gap-[5.55556px] max-w-[106.667px]">
                                    <div aria-label={upcomingRace.location} className="text-left uppercase whitespace-pre-line text-[11.1111px] leading-[11.1111px]" style={{"fontVariationSettings":"\"wdth\" 100, \"wght\" 700"}}>
                                      <span className="inline-block relative text-left uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 100, \"wght\" 700","textDecoration":"none"}}>{upcomingRace.location}</span>
                                    </div>
                                  </div>
                                  {upcomingRace.date && (
                                    <div className="items-start flex justify-center overflow-clip text-center gap-[5.55556px] max-w-[106.667px]">
                                      {upcomingRace.date.split(' ').map((part, idx) => (
                                        <div key={idx} aria-label={part} className="text-center uppercase whitespace-pre-line text-[11.1111px] leading-[11.1111px]" style={{"fontVariationSettings":"\"wdth\" 100, \"wght\" 700"}}>
                                          <span className="inline-block relative text-center uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 100, \"wght\" 700","textDecoration":"none"}}>{part}</span>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="items-start flex justify-start absolute h-[23.1111px] left-[22.2222px] top-[22.2222px] text-[rgb(185,_187,_173)]"></div>
                            <div className="w-full">
                              <div className="items-center flex justify-center h-[60%] text-[rgb(210,_255,_0)] border-b-[1.25px]" style={{"borderBottomColor":"rgb(59, 60, 56)"}}>
                                <div className="flex h-[55.5556px]">
                                  <div className="table content-[&quot;&quot;]" style={{"gridArea":"1 / 1 / 2 / 2"}}></div>
                                  <div className="fill-none size-full overflow-hidden align-middle">
                                    <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F58037f7e8d28f9ff62c1f224bdc3acf15cd08be1.svg?generation=1777457489533123&amp;alt=media" className="block size-full" />
                                  </div>
                                  <div className="table content-[&quot;&quot;]" style={{"gridArea":"1 / 1 / 2 / 2"}}></div>
                                </div>
                              </div>
                              <div className="items-center flex justify-center h-[40%]">
                                <div className="flex ml-auto mr-auto relative h-20 aspect-[133_/_72] scale-[1.3_1.3]">
                                  <div className="table content-[&quot;&quot;]" style={{"gridArea":"1 / 1 / 2 / 2"}}></div>
                                  <img src={upcomingRace.flag} className="size-full overflow-clip aspect-[auto_153_/_83]" />
                                  <div className="table content-[&quot;&quot;]" style={{"gridArea":"1 / 1 / 2 / 2"}}></div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {upcomingRace?.locationImage && (
                    <div className="bg-center bg-no-repeat relative w-[22.2222px] bg-size-[auto_130%] rounded-br-[0.416666875rem] rounded-tr-[0.416666875rem] border-t-[1.25px] border-r-[1.25px] border-b-[1.25px]" style={{"backgroundImage":`url("${upcomingRace.locationImage}")`,"borderTopColor":"rgb(59, 60, 56)","borderRightColor":"rgb(59, 60, 56)","borderBottomColor":"rgb(59, 60, 56)"}}></div>
                  )}
                </div>
              </div>
            </div>
            <div className="absolute w-[1378.89px] h-[1173.33px] left-[-515.556px] top-[-248.889px]" style={{"gridArea":"1 / 1 / 2 / 3"}}></div>
          </div>
        </div>
      </div>
        </div>
      </div>
    </div>
  );
}
