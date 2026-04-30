import React, { useEffect, useRef, useState, useCallback, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrambleNumber } from './ScrambleNumber';

gsap.registerPlugin(ScrollTrigger);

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

  // Hover image effect
  const HOVER_IMAGES = [
    '/11.jpg', '/12.jpg', '/13.jpg', '/14.jpg',
    '/15.jpg', '/16.jpg', '/17.jpg', '/18.jpg',
  ];

  const hoverZoneRef = useRef<HTMLDivElement>(null);
  const imgContainerRef = useRef<HTMLDivElement>(null);
  const imgElemsRef = useRef<(HTMLImageElement | null)[]>([]);
  const activeIndexRef = useRef(0);
  const lastXRef = useRef(0);
  const lastYRef = useRef(0);
  const distAccRef = useRef(0);
  const SWITCH_DIST = 120; // px di chuyển thì đổi ảnh

  const showImage = useCallback((index: number) => {
    imgElemsRef.current.forEach((img, i) => {
      if (!img) return;
      img.style.opacity = i === index ? '1' : '0';
    });
    activeIndexRef.current = index;
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = hoverZoneRef.current?.getBoundingClientRect();
    const container = imgContainerRef.current;
    if (!rect || !container) return;

    // Cập nhật vị trí container theo chuột (dùng transform trực tiếp, không setState)
    const x = (e.clientX - rect.left) / scale;
    const y = (e.clientY - rect.top) / scale;
    container.style.left = `${x}px`;
    container.style.top = `${y}px`;
    container.style.opacity = '1';

    // Tính khoảng cách di chuyển để đổi ảnh
    const dx = e.clientX - lastXRef.current;
    const dy = e.clientY - lastYRef.current;
    distAccRef.current += Math.sqrt(dx * dx + dy * dy);
    lastXRef.current = e.clientX;
    lastYRef.current = e.clientY;

    if (distAccRef.current >= SWITCH_DIST) {
      distAccRef.current = 0;
      const next = (activeIndexRef.current + 1) % HOVER_IMAGES.length;
      showImage(next);
    }
  }, [scale, showImage]);

  const handleMouseEnter = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    lastXRef.current = e.clientX;
    lastYRef.current = e.clientY;
    distAccRef.current = 0;
    const container = imgContainerRef.current;
    if (container) container.style.opacity = '1';
  }, []);

  const handleMouseLeave = useCallback(() => {
    const container = imgContainerRef.current;
    if (container) container.style.opacity = '0';
  }, []);

  // Sweep animation (giống AboutSection)
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>('.f1-sweep-line', sectionRef.current);
      lines.forEach((line) => {
        const block = line.querySelector<HTMLElement>('.f1-sweep-block');
        const text = line.querySelector<HTMLElement>('.f1-sweep-text');
        if (!block || !text) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: line,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        });
        tl.fromTo(block,
          { scaleX: 0, transformOrigin: 'left' },
          { scaleX: 1, duration: 0.35, ease: 'power2.inOut' }
        )
        .set(text, { opacity: 1 }, '>-0.15')
        .to(block,
          { scaleX: 0, transformOrigin: 'right', duration: 0.35, ease: 'power2.inOut' },
          '>'
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Helper render sweep
  const renderSweep = (children: React.ReactNode, className = '') => (
    <span className={`f1-sweep-line inline-block relative overflow-hidden ${className}`}>
      <span className="f1-sweep-text inline-block opacity-0">{children}</span>
      <span className="f1-sweep-block absolute inset-0 bg-[rgb(210,255,0)] scale-x-0 z-10" />
    </span>
  );

  return (
    <div ref={wrapperRef} style={{ width: '100%', height: `${scaledHeight}px`, overflow: 'hidden', position: 'relative' }}>
      <div ref={sectionRef} style={{ width: `${DESIGN_WIDTH}px`, transformOrigin: 'top left', transform: `scale(${scale})`, position: 'absolute', top: 0, left: 0 }}>
        <section className="h-fit text-[rgb(244,_244,_237)] text-[14px] leading-[20px]" style={{"fontFamily":"\"Mona Sans Variable\", Arial, sans-serif","textDecoration":"none"}}>
          <div className="ml-auto mr-auto w-full max-w-[1920px] pt-0 pr-[22.2222px] pb-[88.8889px] pl-[22.2222px]">
        <div className="h-[213.333px]"></div>
        <div
          ref={hoverZoneRef}
          className="grid-cols-2 items-end grid justify-start relative grid-rows-[auto] gap-[0px] auto-cols-[1fr] cursor-none"
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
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

          {/* Hover follow image — stack tất cả ảnh, đổi opacity */}
          <div
            ref={imgContainerRef}
            className="pointer-events-none absolute z-[50]"
            style={{
              left: 0,
              top: 0,
              transform: 'translate(-50%, -50%)',
              opacity: 0,
              transition: 'opacity 0.2s ease',
              width: '366px',
              height: '280px',
            }}
          >
            {HOVER_IMAGES.map((src, i) => (
              <img
                key={src}
                ref={el => { imgElemsRef.current[i] = el; }}
                src={src}
                alt={`hover ${i}`}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: i === 0 ? 1 : 0,
                  transition: 'opacity 0.15s ease',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
                }}
              />
            ))}
          </div>
        </div>
        <div className="h-[142.222px]"></div>
        <div className="grid w-full grid-rows-[auto] gap-[normal_22.2222px] auto-cols-[1fr]" style={{"gridTemplateColumns":"23.55% 23.55% 23.55% 23.55%"}}>
          <div className="items-start flex flex-col justify-start gap-[88.8889px]" style={{"gridArea":"1 / 1 / 2 / 3"}}>
            <h2 aria-label={`f1 career ${careerSince}`} className="font-bold uppercase whitespace-pre-line text-[80px] tracking-[-2.22222px] leading-[70.88px] max-w-[444.444px]" style={{"fontVariationSettings":"\"wdth\" 93, \"wght\" 750"}}>
              {renderSweep(<span className="inline-block uppercase" style={{"fontVariationSettings":"\"wdth\" 93, \"wght\" 750"}}>f1 career</span>, 'leading-[1.1]')}
              {renderSweep(
                <span className="uppercase text-[rgb(185,_187,_173)] text-[83.3333px] leading-[73.8333px]" style={{"fontFamily":"Brier, Arial, sans-serif","fontVariationSettings":"\"wdth\" 93, \"wght\" 750"}}>{careerSince}</span>,
                'leading-[1.1]'
              )}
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
                  {renderSweep('formula 1', 'leading-[1.2]')}
                  {renderSweep('wins', 'leading-[1.2]')}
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
                      {renderSweep(<ScrambleNumber value={wins} className="uppercase text-[311.111px] tracking-[-1.77778px] leading-[248.889px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}} />, 'leading-[1]')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-self-start gap-[22.2222px]" style={{"gridArea":"1 / 2 / 2 / 3"}}>
              <div className="flex overflow-clip relative gap-[11.1111px] max-w-[121.111px] z-[5]">
                <h3 aria-label="pole positions" className="uppercase whitespace-pre-line text-[17.7778px] leading-[17.2444px]" style={{"fontVariationSettings":"\"wdth\" 87.5, \"wght\" 800"}}>
                  {renderSweep('pole', 'leading-[1.2]')}
                  {renderSweep('positions', 'leading-[1.2]')}
                </h3>
              </div>
              <div className="items-start flex justify-start relative gap-[5.55556px]">
                <div>
                  <div role="list">
                    <div role="listitem">
                      {renderSweep(<ScrambleNumber value={polePositions} className="uppercase text-[311.111px] tracking-[-1.77778px] leading-[248.889px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}} />, 'leading-[1]')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-self-start gap-[22.2222px]" style={{"gridArea":"2 / 1 / 3 / 2"}}>
              <div className="flex overflow-clip relative gap-[11.1111px] max-w-[121.111px] z-[5]">
                <h3 aria-label="average finish" className="uppercase whitespace-pre-line text-[17.7778px] leading-[17.2444px]" style={{"fontVariationSettings":"\"wdth\" 87.5, \"wght\" 800"}}>
                  {renderSweep('average', 'leading-[1.2]')}
                  {renderSweep('finish', 'leading-[1.2]')}
                </h3>
              </div>
              <div className="items-start flex justify-start relative gap-[5.55556px]">
                {renderSweep(<ScrambleNumber value={averageParts[0]} className="uppercase w-36 text-[311.111px] tracking-[-1.77778px] leading-[248.889px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}} />, 'leading-[1]')}
                <div className="flex relative top-[14.2222px]">
                  <div className="uppercase text-[rgb(185,_187,_173)] text-[48.8889px] leading-[47.4222px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}}>.</div>
                  <div className="uppercase text-[rgb(185,_187,_173)] text-[48.8889px] leading-[47.4222px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}}>{averageParts[1]}</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-self-start gap-[22.2222px]" style={{"gridArea":"2 / 2 / 3 / 3"}}>
              <div className="flex overflow-clip relative gap-[11.1111px] max-w-[121.111px] z-[5]">
                <h3 aria-label="fastest laps" className="uppercase whitespace-pre-line text-[17.7778px] leading-[17.2444px]" style={{"fontVariationSettings":"\"wdth\" 87.5, \"wght\" 800"}}>
                  {renderSweep('fastest laps', 'leading-[1.2]')}
                </h3>
              </div>
              <div className="items-center flex justify-center relative">
                <div>
                  <div role="list">
                    <div role="listitem">
                      {renderSweep(<ScrambleNumber value={fastestLaps} className="uppercase text-[311.111px] tracking-[-1.77778px] leading-[248.889px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}} />, 'leading-[1]')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid-cols-4 items-start flex flex-col justify-start grid-rows-[auto] auto-cols-[1fr]" style={{"gridArea":"3 / 1 / 4 / 3"}}>
              <div className="flex overflow-clip gap-[11.1111px]">
                <h3 aria-label="F1 Seasons" className="uppercase whitespace-pre-line text-[17.7778px] leading-[17.2444px]" style={{"fontVariationSettings":"\"wdth\" 87.5, \"wght\" 800"}}>
                  {renderSweep('F1 Seasons', 'leading-[1.2]')}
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
                {seasons.map((season) => (
                  <div key={season.year} className="grid-cols-4 grid overflow-hidden relative w-full grid-rows-[auto] gap-[22.2222px] auto-cols-[1fr] pt-[11.1111px] pr-0 pb-[11.1111px] pl-0 border-b-[1.25px]" style={{"borderBottomColor":"rgb(40, 44, 32)"}}>
                    <div className="flex" style={{"gridArea":"1 / 1 / 2 / 3"}}>
                      {renderSweep(
                        <ScrambleNumber value={season.year} duration={700} className="font-bold uppercase text-[36.6667px] tracking-[-0.111111px] leading-[35.5667px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}} />,
                        'leading-[1.1]'
                      )}
                    </div>
                    <div className="flex" style={{"gridArea":"1 / 3 / 2 / 4"}}>
                      {renderSweep(
                        <span className="flex items-baseline">
                          <ScrambleNumber value={season.finish} duration={700} className="uppercase text-[36.6667px] tracking-[-0.111111px] leading-[35.5667px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}} />
                          <span className="relative uppercase left-[1.77778px] top-[1.77778px] text-[rgb(185,_187,_173)] text-[17.7778px] leading-[17.2444px]" style={{"fontVariationSettings":"\"wdth\" 87.5, \"wght\" 800"}}>{season.suffix}</span>
                        </span>,
                        'leading-[1.1]'
                      )}
                    </div>
                    <div className="flex" style={{"gridArea":"1 / 4 / 2 / 5"}}>
                      {renderSweep(
                        <ScrambleNumber value={season.podiums} duration={700} className="uppercase text-[36.6667px] tracking-[-0.111111px] leading-[35.5667px]" style={{"fontVariationSettings":"\"wdth\" 75, \"wght\" 700"}} />,
                        'leading-[1.1]'
                      )}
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
