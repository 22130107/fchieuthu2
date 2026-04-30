import React, { useEffect, useRef, useState } from 'react';

interface SeasonData {
  year: string;
  finish: string;
  suffix: string;
  podiums: number;
}

interface F1DriverProfileProps {
  title?: string;
  careerSince?: string;
  wins?: number;
  polePositions?: number;
  averageFinish?: string;
  fastestLaps?: number;
  seasons?: SeasonData[];
  driverImage?: string;
  driverImageAlt?: string;
  scheduleUrl?: string;
}

export function F1DriverProfile({
  title = "44 podiums",
  careerSince = "since 2019",
  wins = 11,
  polePositions = 16,
  averageFinish = "6.28",
  fastestLaps = 18,
  driverImage = "https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F35c3032fa2006bd16a7ae2f3c2d0d1a1e1e7a963.webp?generation=1777460109004462&alt=media",
  driverImageAlt = "Lando in F1 car",
  scheduleUrl = "https://landonorris.com/calendar",
  seasons = [
    { year: "2024", finish: "2", suffix: "nd", podiums: 13 },
    { year: "2023", finish: "6", suffix: "th", podiums: 7 },
    { year: "2022", finish: "7", suffix: "th", podiums: 1 },
    { year: "2021", finish: "6", suffix: "th", podiums: 4 },
    { year: "2020", finish: "9", suffix: "th", podiums: 1 },
    { year: "2019", finish: "11", suffix: "th", podiums: 0 },
  ]
}: F1DriverProfileProps) {
  const DESIGN_WIDTH = 2400;
  // Chiều cao thiết kế tính từ các phần tử:
  // spacer đầu (213.333) + big number (1722.67) + spacer giữa (142.222)
  // + grid dưới: cột phải cao nhất ~1247px (stats + seasons + button)
  // + padding dưới (88.889)
  const DESIGN_HEIGHT = 3414;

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

  const scaledHeight = DESIGN_HEIGHT * scale;

  const [mainNumber, secondNumber] = title.split(' ')[0].split('');
  const averageParts = averageFinish.split('.');

  return (
    <div ref={wrapperRef} style={{ width: '100%', height: `${scaledHeight}px`, overflow: 'hidden', position: 'relative' }}>
      <div style={{ width: `${DESIGN_WIDTH}px`, transformOrigin: 'top left', transform: `scale(${scale})`, position: 'absolute', top: 0, left: 0 }}>
        <section className="h-fit text-[rgb(244,_244,_237)] text-[14px] leading-[20px]" style={{"fontFamily":"\"Mona Sans Variable\", Arial, sans-serif","textDecoration":"none"}}>
          <div className="ml-auto mr-auto w-full max-w-[1920px] pt-0 pr-[22.2222px] pb-[88.8889px] pl-[22.2222px]">
        <div className="h-[213.333px]"></div>
        <div className="grid-cols-2 items-end grid justify-start relative grid-rows-[auto] gap-[0px] auto-cols-[1fr]">
          <div style={{"gridArea":"1 / 1 / 2 / 2"}}>
            <div role="list">
              <div role="listitem">
                <div aria-label={title.split(' ')[0]} className="flex pointer-events-none uppercase whitespace-pre-line text-[2026.67px] leading-[1722.67px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}}>
                  <span className="block pointer-events-none uppercase" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}}>{mainNumber}</span>
                  <span className="block pointer-events-none uppercase" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700","transform":"translate3d(0px, -137.415px, 0px)"}}>{secondNumber}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col absolute right-[0%] pt-0 pr-0 pb-20 pl-0" style={{"transform":"translate3d(0px, 173.718px, 0px)","gridArea":"1 / 1 / 2 / 2"}}>
            <div className="uppercase text-[311.111px] tracking-[-4px] leading-[248.889px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 693"}}>{title.split(' ')[1]}</div>
          </div>
          <div className="overflow-hidden pointer-events-none absolute w-[366.222px] h-[437.333px] left-[0%] top-[0%] translate-x-[1887.79px] translate-y-[1367.17px] z-[10]" style={{"clipPath":"ellipse(120% 0% at 50% 0%)","gridArea":"1 / 1 / 2 / 2"}}>
            <div className="size-full pointer-events-none absolute left-0 top-0 right-[0%] bottom-[0%] bg-[rgb(210,_255,_0)] z-[5] opacity-[0]" style={{"clipPath":"ellipse(120% 120% at 50% 100%)"}}></div>
            <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F41d538b0cd19ed55bef922b8788d44afbd156e57.webp?generation=1777460108984638&amp;alt=media" className="inline-block size-full max-w-full object-cover overflow-clip pointer-events-none align-middle" style={{"textDecoration":"none"}} />
          </div>
        </div>
        <div className="h-[142.222px]"></div>
        <div className="grid w-full grid-rows-[auto] gap-[normal_22.2222px] auto-cols-[1fr]" style={{"gridTemplateColumns":"23.55% 23.55% 23.55% 23.55%"}}>
          <div className="items-start flex flex-col justify-start gap-[88.8889px]" style={{"gridArea":"1 / 1 / 2 / 3"}}>
            <h2 aria-label={`f1 career ${careerSince}`} className="font-bold uppercase whitespace-pre-line text-[80px] tracking-[-2.22222px] leading-[70.88px] max-w-[444.444px]" style={{"fontVariationSettings":"\"wdth\" 93, \"wght\" 750"}}>
              <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 93, \"wght\" 750","textDecoration":"none"}}>f1 career</span>
              <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 93, \"wght\" 750","textDecoration":"none"}}></span>
              <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 93, \"wght\" 750","textDecoration":"none"}}>
                <span className="uppercase text-[rgb(185,_187,_173)] text-[83.3333px] leading-[73.8333px]" style={{"fontFamily":"Brier, Arial, sans-serif","fontVariationSettings":"\"wdth\" 93, \"wght\" 750"}}>{careerSince}</span>
              </span>
            </h2>
            <div className="overflow-clip h-[507.778px] aspect-[407_/_457]">
              <div className="size-full overflow-hidden relative" style={{"clipPath":"ellipse(120% 120% at 50% 0%)"}}>
                <img alt={driverImageAlt} src={driverImage} className="block size-full object-cover overflow-clip align-middle mt-[-1%] ml-[-1%] max-w-[102%]" />
                <div className="size-full absolute left-0 top-0 bg-[rgb(210,_255,_0)] z-[5]" style={{"clipPath":"ellipse(120% 0% at 50% 100%)"}}></div>
              </div>
            </div>
          </div>
          <div className="grid-cols-2 grid grid-rows-[auto_auto] gap-[133.333px_22.2222px] auto-cols-[1fr]" style={{"gridArea":"1 / 3 / 2 / 5"}}>
            <div className="flex flex-col justify-self-start gap-[22.2222px]" style={{"gridArea":"1 / 1 / 2 / 2"}}>
              <div className="flex overflow-clip relative gap-[11.1111px] max-w-[121.111px] z-[5]">
                <h3 aria-label="formula 1  wins" className="uppercase whitespace-pre-line text-[17.7778px] leading-[17.2444px]" style={{"fontVariationSettings":"\"wdth\" 87.5, \"wght\" 800"}}>
                  <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 87.5, \"wght\" 800","textDecoration":"none"}}>formula 1</span>
                  <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 87.5, \"wght\" 800","textDecoration":"none"}}>wins</span>
                </h3>
              </div>
              <div className="items-center flex justify-center relative">
                <div className="aspect-square flex pointer-events-none absolute w-[241.111px]">
                  <div className="table pointer-events-none content-[&quot;&quot;]" style={{"gridArea":"1 / 1 / 2 / 2"}}></div>
                  <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F4e15f38cddfae8a451fdf6a89e5dbd7d56110cbc.png?generation=1777460108982949&amp;alt=media" className="size-full overflow-clip pointer-events-none aspect-[auto_192_/_192]" />
                  <div className="table pointer-events-none content-[&quot;&quot;]" style={{"gridArea":"1 / 1 / 2 / 2"}}></div>
                </div>
                <div>
                  <div role="list">
                    <div role="listitem">
                      <div className="uppercase text-[311.111px] tracking-[-1.77778px] leading-[248.889px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}}>{wins}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-self-start gap-[22.2222px]" style={{"gridArea":"1 / 2 / 2 / 3"}}>
              <div className="flex overflow-clip relative gap-[11.1111px] max-w-[121.111px] z-[5]">
                <h3 aria-label="pole positions" className="uppercase whitespace-pre-line text-[17.7778px] leading-[17.2444px]" style={{"fontVariationSettings":"\"wdth\" 87.5, \"wght\" 800"}}>
                  <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 87.5, \"wght\" 800","textDecoration":"none"}}>pole</span>
                  <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 87.5, \"wght\" 800","textDecoration":"none"}}>positions</span>
                </h3>
              </div>
              <div className="items-start flex justify-start relative gap-[5.55556px]">
                <div>
                  <div role="list">
                    <div role="listitem">
                      <div className="uppercase text-[311.111px] tracking-[-1.77778px] leading-[248.889px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}}>{polePositions}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-self-start gap-[22.2222px]" style={{"gridArea":"2 / 1 / 3 / 2"}}>
              <div className="flex overflow-clip relative gap-[11.1111px] max-w-[121.111px] z-[5]">
                <h3 aria-label="average finish" className="uppercase whitespace-pre-line text-[17.7778px] leading-[17.2444px]" style={{"fontVariationSettings":"\"wdth\" 87.5, \"wght\" 800"}}>
                  <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 87.5, \"wght\" 800","textDecoration":"none"}}>average</span>
                  <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 87.5, \"wght\" 800","textDecoration":"none"}}>finish</span>
                </h3>
              </div>
              <div className="items-start flex justify-start relative gap-[5.55556px]">
                <div className="uppercase w-36 text-[311.111px] tracking-[-1.77778px] leading-[248.889px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}}>{averageParts[0]}</div>
                <div className="flex relative top-[14.2222px]">
                  <div className="uppercase text-[rgb(185,_187,_173)] text-[48.8889px] leading-[47.4222px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}}>.</div>
                  <div className="uppercase text-[rgb(185,_187,_173)] text-[48.8889px] leading-[47.4222px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}}>{averageParts[1]}</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-self-start gap-[22.2222px]" style={{"gridArea":"2 / 2 / 3 / 3"}}>
              <div className="flex overflow-clip relative gap-[11.1111px] max-w-[121.111px] z-[5]">
                <h3 aria-label="fastest laps" className="uppercase whitespace-pre-line text-[17.7778px] leading-[17.2444px]" style={{"fontVariationSettings":"\"wdth\" 87.5, \"wght\" 800"}}>
                  <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 87.5, \"wght\" 800","textDecoration":"none"}}>fastest laps</span>
                </h3>
              </div>
              <div className="items-center flex justify-center relative">
                <div>
                  <div role="list">
                    <div role="listitem">
                      <div className="uppercase text-[311.111px] tracking-[-1.77778px] leading-[248.889px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}}>{fastestLaps}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid-cols-4 items-start flex flex-col justify-start grid-rows-[auto] auto-cols-[1fr]" style={{"gridArea":"3 / 1 / 4 / 3"}}>
              <div className="flex overflow-clip gap-[11.1111px]">
                <h3 aria-label="F1 Seasons" className="uppercase whitespace-pre-line text-[17.7778px] leading-[17.2444px]" style={{"fontVariationSettings":"\"wdth\" 87.5, \"wght\" 800"}}>
                  <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 87.5, \"wght\" 800","textDecoration":"none"}}>F1 Seasons</span>
                </h3>
              </div>
              <div className="grid-cols-4 grid w-full grid-rows-[auto] gap-[22.2222px] auto-cols-[1fr] pt-[33.3333px] pr-0 pb-[33.3333px] pl-0 border-b-[1.25px]" style={{"borderBottomColor":"rgb(40, 44, 32)"}}>
                <div className="flex" style={{"gridArea":"1 / 1 / 2 / 3"}}>
                  <div className="flex overflow-clip text-[rgb(185,_187,_173)] gap-[11.1111px]">
                    <div aria-label="Year" className="uppercase whitespace-pre-line text-[11.1111px] leading-[11.1111px]" style={{"fontVariationSettings":"\"wdth\" 100, \"wght\" 700"}}>
                      <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 100, \"wght\" 700","textDecoration":"none"}}>Year</span>
                    </div>
                  </div>
                </div>
                <div className="flex" style={{"gridArea":"1 / 3 / 2 / 4"}}>
                  <div className="flex overflow-clip text-[rgb(185,_187,_173)] gap-[11.1111px]">
                    <div aria-label="Finish" className="uppercase whitespace-pre-line text-[11.1111px] leading-[11.1111px]" style={{"fontVariationSettings":"\"wdth\" 100, \"wght\" 700"}}>
                      <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 100, \"wght\" 700","textDecoration":"none"}}>Finish</span>
                    </div>
                  </div>
                </div>
                <div className="flex" style={{"gridArea":"1 / 4 / 2 / 5"}}>
                  <div className="flex overflow-clip text-[rgb(185,_187,_173)] gap-[11.1111px]">
                    <div aria-label="Podiums" className="uppercase whitespace-pre-line text-[11.1111px] leading-[11.1111px]" style={{"fontVariationSettings":"\"wdth\" 100, \"wght\" 700"}}>
                      <span className="inline-block relative uppercase" style={{"clipPath":"inset(0px 0% 0px 0px)","fontVariationSettings":"\"wdth\" 100, \"wght\" 700","textDecoration":"none"}}>Podiums</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full mb-[44.4444px]">
                {seasons.map((season, index) => (
                  <div key={season.year} className="grid-cols-4 grid overflow-hidden relative w-full grid-rows-[auto] gap-[22.2222px] auto-cols-[1fr] pt-[11.1111px] pr-0 pb-[11.1111px] pl-0 border-b-[1.25px]" style={{"clipPath":"inset(0px 0% 0px 0px)","borderBottomColor":"rgb(40, 44, 32)"}}>
                    <div className="flex" style={{"gridArea":"1 / 1 / 2 / 3"}}>
                      <h3 className="font-bold uppercase text-[36.6667px] tracking-[-0.111111px] leading-[35.5667px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}}>{season.year}</h3>
                    </div>
                    <div className="flex" style={{"gridArea":"1 / 3 / 2 / 4"}}>
                      <div className="uppercase text-[36.6667px] tracking-[-0.111111px] leading-[35.5667px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}}>{season.finish}</div>
                      <h3 className="relative uppercase left-[1.77778px] top-[1.77778px] text-[rgb(185,_187,_173)] text-[17.7778px] leading-[17.2444px]" style={{"fontVariationSettings":"\"wdth\" 87.5, \"wght\" 800"}}>{season.suffix}</h3>
                    </div>
                    <div className="flex" style={{"gridArea":"1 / 4 / 2 / 5"}}>
                      <div className="uppercase text-[36.6667px] tracking-[-0.111111px] leading-[35.5667px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}}>{season.podiums}</div>
                    </div>
                  </div>
                ))}
              </div>
              <a href={scheduleUrl} className="items-center flex justify-center max-w-full h-[53.3333px] bg-[rgb(210,_255,_0)] border-[rgb(210,_255,_0)] border-[1.25px] text-[rgb(40,_44,_32)] pt-0 pr-[17.7778px] pb-0 pl-[17.7778px] shrink-[0] rounded-[0.6rem]">
                <div className="items-center flex justify-center gap-[11.1111px]">
                  <div className="overflow-clip">
                    <div aria-label="full schedule &amp; results" className="font-extrabold uppercase whitespace-pre-line text-[17.7778px] leading-[17.7778px]" style={{"fontVariationSettings":"\"wdth\" 86","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}><span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>f</span><span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>u</span><span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>l</span><span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>l</span> <span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>s</span><span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>c</span><span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>h</span><span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>e</span><span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>d</span><span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>u</span><span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>l</span><span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>e</span> <span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>&amp;</span> <span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>r</span><span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>e</span><span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>s</span><span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>u</span><span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>l</span><span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>t</span><span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 86","textDecoration":"none","textShadow":"rgb(40, 44, 32) 0px 17.7778px 0px"}}>s</span></div>
                  </div>
                  <div className="items-center aspect-square flex justify-center relative w-[21.3333px]">
                    <div className="aspect-square flex h-[13.8889px]">
                      <div className="table content-[&quot;&quot;]" style={{"gridArea":"1 / 1 / 2 / 2"}}></div>
                      <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F4c1f78ad3f0b704a5115e82dacfd71bba0c382f8.png?generation=1777460109014912&amp;alt=media" className="size-full overflow-clip aspect-[auto_11_/_11]" />
                      <div className="table content-[&quot;&quot;]" style={{"gridArea":"1 / 1 / 2 / 2"}}></div>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
          </div>
        </section>
      </div>
    </div>
  );
}
