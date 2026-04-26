import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HERO_RUNNING_TOP_TEXT = 'DID IT AT HOME WE DID IT AT HOME WE DID IT AT HOME';
const HERO_RUNNING_BOTTOM_TEXT = 'BRITISH BRITISH BRITISH BRITISH BRITISH';
const HERO_ABSTRACT_ORBS = [
  { left: '8%', top: '18%', size: 14, speed: 0.9, alpha: 0.22 },
  { left: '16%', top: '62%', size: 10, speed: 1.25, alpha: 0.2 },
  { left: '26%', top: '34%', size: 18, speed: 0.8, alpha: 0.24 },
  { left: '37%', top: '74%', size: 12, speed: 1.1, alpha: 0.2 },
  { left: '49%', top: '21%', size: 16, speed: 1.4, alpha: 0.24 },
  { left: '59%', top: '66%', size: 9, speed: 1.7, alpha: 0.18 },
  { left: '69%', top: '42%', size: 15, speed: 1.35, alpha: 0.22 },
  { left: '78%', top: '28%', size: 11, speed: 1.05, alpha: 0.2 },
  { left: '88%', top: '56%', size: 17, speed: 0.95, alpha: 0.22 },
  { left: '93%', top: '18%', size: 8, speed: 1.6, alpha: 0.16 },
];

const ORANGE_SIGNATURE_SVG = `
<svg viewBox="0 0 1020 300" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <mask id="signature-mask">
      <path 
        id="mask-path"
        d="M220,160 L850,160" 
        fill="none" 
        stroke="white" 
        stroke-width="400" 
        stroke-linecap="round" 
        stroke-linejoin="round"
      />
    </mask>
  </defs>
  <text 
    x="58.5%" 
    y="48%" 
    text-anchor="middle" 
    dominant-baseline="middle" 
    font-family="'Yellowtail', cursive" 
    font-size="240" 
    fill="#FFB7C5"
    stroke="#FFB7C5"
    stroke-width="0"
    mask="url(#signature-mask)"
  >
    orange
  </text>
</svg>
`;

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const abstractOrbsRef = useRef<HTMLDivElement>(null);
  const mediaFrameRef = useRef<HTMLDivElement>(null);
  const darkToneRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const signatureRef = useRef<HTMLDivElement>(null);
  const liquidCoreRef = useRef<HTMLDivElement>(null);
  const liquidTailRef = useRef<HTMLDivElement>(null);
  const runningTextTopRef = useRef<HTMLDivElement>(null);
  const runningTextBottomRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    let cleanup = () => {};
    const runningTextTweens: gsap.core.Tween[] = [];
    const ctx = gsap.context(() => {
      // Letter animation
      gsap.from('.letter', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: 'power3.out',
      });

      // Scroll animation logic
      if (
        videoRef.current &&
        containerRef.current &&
        mediaFrameRef.current &&
        darkToneRef.current &&
        imageRef.current &&
        signatureRef.current
      ) {
        const container = containerRef.current;
        const media = mediaFrameRef.current;
        const darkTone = darkToneRef.current;
        const video = videoRef.current;
        const image = imageRef.current;
        const signature = signatureRef.current;
        const signatureSvg = signature.querySelector('svg');
        const signatureElements = Array.from(signature.querySelectorAll('path, text')) as (SVGPathElement | SVGTextElement)[];
        const maskPath = signature.querySelector('#mask-path') as SVGPathElement | null;
        const refreshTrigger = () => ScrollTrigger.refresh();
        const signatureColor = '#FFB7C5'; // Cherry Blossom Pink (Hồng Phấn)
        const orderedSignatureElements = maskPath ? [maskPath] : [...signatureElements].sort((a, b) => {
          const boxA = (a as SVGGraphicsElement).getBBox();
          const boxB = (b as SVGGraphicsElement).getBBox();
          if (boxA.x !== boxB.x) return boxA.x - boxB.x;
          return boxA.y - boxB.y;
        });

        gsap.set(media, {
          xPercent: -50,
          yPercent: -50,
          scale: 1,
          borderRadius: 0,
          transformOrigin: 'center center',
          force3D: true,
        });
        gsap.set(darkTone, { opacity: 0 });
        gsap.set(video, { opacity: 1 });
        gsap.set(image, { opacity: 0 });
        gsap.set(signature, { opacity: 1, y: 10, transformOrigin: 'center center' });

        if (signatureSvg) {
          signatureSvg.setAttribute('width', '100%');
          signatureSvg.setAttribute('height', '100%');
          signatureSvg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
          signatureSvg.style.overflow = 'visible';
          signatureSvg.style.display = 'block';
        }

        signature.style.filter = 'none';
        const elementLengths = orderedSignatureElements.map((el) => {
          if (el instanceof SVGPathElement) {
            const length = el.getTotalLength();
            // If it's the mask path, we don't want the vector-effect or visibility properties of a normal signature path
            if (el.id === 'mask-path') {
              gsap.set(el, {
                strokeDasharray: length,
                strokeDashoffset: length,
              });
              return length;
            }
            
            el.setAttribute('vector-effect', 'non-scaling-stroke');
            gsap.set(el, {
              fill: 'none',
              fillOpacity: 0,
              stroke: signatureColor,
              strokeOpacity: 0,
              strokeWidth: 3.2,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              strokeDasharray: length,
              strokeDashoffset: length,
              opacity: 1,
            });
            return length;
          } else {
            // Text element should be visible (but it's masked)
            gsap.set(el, {
              fill: signatureColor,
              stroke: signatureColor,
              opacity: 1,
              strokeOpacity: 1,
            });
            return 500;
          }
        });
        const totalElementsLength = elementLengths.reduce((sum, len) => sum + len, 0);

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: '+=220%',
            scrub: 1,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // 0 -> 60%: shrink video to center while hero is sticky.
        tl.to(media, {
          scale: 0.35,
          borderRadius: '28px',
          duration: 0.6,
          ease: 'power2.out',
        });
        tl.to(darkTone, {
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
        }, 0);

        // 60 -> 80%: cross-fade to hero image, still in hero.
        tl.to(video, {
          opacity: 0,
          duration: 0.2,
        }, 0.6);
        tl.to(image, {
          opacity: 1,
          duration: 0.2,
        }, 0.6);

        // 62 -> 100%: hand-write signature progressively.
        const writeStart = 0.62;
        const writeDuration = 0.26;

        tl.to(signature, {
          y: 0,
          duration: 0.05,
          ease: 'none',
        }, writeStart);

        if (orderedSignatureElements.length) {
          let currentStart = writeStart;
          orderedSignatureElements.forEach((el, index) => {
            const segDuration = totalElementsLength > 0
              ? writeDuration * (elementLengths[index] / totalElementsLength)
              : writeDuration / orderedSignatureElements.length;

            if (el instanceof SVGPathElement) {
              tl.to(el, {
                strokeDashoffset: 0,
                strokeOpacity: 1,
                duration: segDuration,
                ease: 'none',
              }, currentStart);
            } else {
              tl.to(el, {
                strokeOpacity: 1,
                fillOpacity: 1, // Solid fill
                duration: segDuration,
                ease: 'power2.inOut',
              }, currentStart);
            }

            currentStart += segDuration;
          });
        }

        video.addEventListener('loadedmetadata', refreshTrigger);
        image.addEventListener('load', refreshTrigger);
        window.addEventListener('load', refreshTrigger);

        cleanup = () => {
          video.removeEventListener('loadedmetadata', refreshTrigger);
          image.removeEventListener('load', refreshTrigger);
          window.removeEventListener('load', refreshTrigger);
        };
      }

      // Running background text behind media.
      if (runningTextTopRef.current && runningTextBottomRef.current) {
        const topTrack = runningTextTopRef.current;
        const bottomTrack = runningTextBottomRef.current;
        const topWidth = topTrack.scrollWidth / 2;
        const bottomWidth = bottomTrack.scrollWidth / 2;

        if (topWidth > 0) {
          runningTextTweens.push(
            gsap.fromTo(
              topTrack,
              { x: 0 },
              {
                x: -topWidth,
                duration: 18,
                ease: 'none',
                repeat: -1,
              },
            ),
          );
        }

        if (bottomWidth > 0) {
          runningTextTweens.push(
            gsap.fromTo(
              bottomTrack,
              { x: -bottomWidth },
              {
                x: 0,
                duration: 20,
                ease: 'none',
                repeat: -1,
              },
            ),
          );
        }
      }

      // Liquid cursor effect (desktop pointer only) in hero section.
      if (
        containerRef.current &&
        liquidCoreRef.current &&
        liquidTailRef.current &&
        window.matchMedia('(any-pointer: fine)').matches
      ) {
        const hero = containerRef.current;
        const liquidCore = liquidCoreRef.current;
        const liquidTail = liquidTailRef.current;

        gsap.set([liquidCore, liquidTail], {
          xPercent: -50,
          yPercent: -50,
          opacity: 0,
        });

        const coreX = gsap.quickTo(liquidCore, 'x', { duration: 0.14, ease: 'power3.out' });
        const coreY = gsap.quickTo(liquidCore, 'y', { duration: 0.14, ease: 'power3.out' });
        const tailX = gsap.quickTo(liquidTail, 'x', { duration: 0.32, ease: 'power3.out' });
        const tailY = gsap.quickTo(liquidTail, 'y', { duration: 0.32, ease: 'power3.out' });

        let isVisible = false;

        const showLiquid = () => {
          if (isVisible) return;
          isVisible = true;
          gsap.to([liquidCore, liquidTail], {
            opacity: 1,
            duration: 0.2,
            overwrite: true,
          });
        };
        const hideLiquid = () => {
          isVisible = false;
          gsap.to([liquidCore, liquidTail], {
            opacity: 0,
            duration: 0.24,
            overwrite: true,
          });
        };

        const onMove = (event: PointerEvent) => {
          showLiquid();
          const rect = hero.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          coreX(x);
          coreY(y);
          tailX(x);
          tailY(y);
        };

        hero.addEventListener('pointerenter', showLiquid);
        hero.addEventListener('pointermove', onMove);
        hero.addEventListener('pointerleave', hideLiquid);
        hero.addEventListener('pointercancel', hideLiquid);
        window.addEventListener('blur', hideLiquid);

        const previousCleanup = cleanup;
        cleanup = () => {
          previousCleanup();
          hero.removeEventListener('pointerenter', showLiquid);
          hero.removeEventListener('pointermove', onMove);
          hero.removeEventListener('pointerleave', hideLiquid);
          hero.removeEventListener('pointercancel', hideLiquid);
          window.removeEventListener('blur', hideLiquid);
        };
      }

      // Abstract minimal orbs that react to pointer movement.
      if (containerRef.current && abstractOrbsRef.current) {
        const hero = containerRef.current;
        const orbLayer = abstractOrbsRef.current;
        const orbs = Array.from(orbLayer.querySelectorAll<HTMLElement>('[data-orb-speed]'));

        if (orbs.length) {
          gsap.set(orbs, { x: 0, y: 0 });

          const onMove = (event: PointerEvent) => {
            const rect = hero.getBoundingClientRect();
            if (!rect.width || !rect.height) return;

            const progressX = (event.clientX - rect.left) / rect.width - 0.5;
            const progressY = (event.clientY - rect.top) / rect.height - 0.5;

            orbs.forEach((orb) => {
              const speed = Number(orb.dataset.orbSpeed || 1);
              gsap.to(orb, {
                x: progressX * speed * 44,
                y: progressY * speed * 34,
                duration: 0.55,
                ease: 'power3.out',
                overwrite: true,
              });
            });
          };

          const resetOrbs = () => {
            gsap.to(orbs, {
              x: 0,
              y: 0,
              duration: 0.9,
              ease: 'power3.out',
              overwrite: true,
            });
          };

          hero.addEventListener('pointermove', onMove);
          hero.addEventListener('pointerleave', resetOrbs);
          hero.addEventListener('pointercancel', resetOrbs);

          const previousCleanup = cleanup;
          cleanup = () => {
            previousCleanup();
            hero.removeEventListener('pointermove', onMove);
            hero.removeEventListener('pointerleave', resetOrbs);
            hero.removeEventListener('pointercancel', resetOrbs);
          };
        }
      }
    }, containerRef);

    return () => {
      cleanup();
      runningTextTweens.forEach((tween) => tween.kill());
      ctx.revert();
    };
  }, []);

  return (
    <div className="relative h-screen w-full" ref={containerRef}>
      <div className="h-screen w-full flex items-center justify-center relative overflow-hidden">
        {/* Abstract minimal background orbs */}
        <div ref={abstractOrbsRef} className="absolute inset-0 z-0 pointer-events-none">
          {HERO_ABSTRACT_ORBS.map((orb, index) => (
            <span
              key={`${orb.left}-${orb.top}-${index}`}
              data-orb-speed={orb.speed}
              className="absolute rounded-full border border-[rgba(26,40,31,0.26)] bg-transparent will-change-transform"
              style={{
                left: orb.left,
                top: orb.top,
                width: `${orb.size}px`,
                height: `${orb.size}px`,
                opacity: orb.alpha,
              }}
            />
          ))}
        </div>

        {/* Running text layer (behind media/video/image) */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
          <div
            ref={runningTextTopRef}
            className="absolute top-[34%] left-0 flex w-max whitespace-nowrap will-change-transform"
          >
            <span className="inline-block pr-24 uppercase text-[clamp(28px,3.8vw,84px)] leading-none tracking-[-0.03em] text-transparent" style={{ WebkitTextStroke: '1px #FFB7C5' }}>
              {HERO_RUNNING_TOP_TEXT}
            </span>
            <span className="inline-block pr-24 uppercase text-[clamp(28px,3.8vw,84px)] leading-none tracking-[-0.03em] text-transparent" style={{ WebkitTextStroke: '1px #FFB7C5' }}>
              {HERO_RUNNING_TOP_TEXT}
            </span>
          </div>
          <div
            ref={runningTextBottomRef}
            className="absolute top-[48%] left-0 flex w-max whitespace-nowrap will-change-transform"
          >
            <span className="inline-block pr-24 uppercase text-[clamp(34px,4.8vw,100px)] leading-none tracking-[-0.03em] text-[rgba(255,255,255,0.92)]">
              {HERO_RUNNING_BOTTOM_TEXT}
            </span>
            <span className="inline-block pr-24 uppercase text-[clamp(34px,4.8vw,100px)] leading-none tracking-[-0.03em] text-[rgba(255,255,255,0.92)]">
              {HERO_RUNNING_BOTTOM_TEXT}
            </span>
          </div>
        </div>

        {/* Dark tone background while media shrinks */}
        <div
          ref={darkToneRef}
          className="absolute inset-x-0 top-0 -bottom-[1px] z-[5] pointer-events-none bg-[rgba(0,0,0,0.75)] opacity-0"
        />
        
        {/* Media Wrapper */}
        <div className="absolute inset-0 z-30 pointer-events-none">
          <div
            ref={mediaFrameRef}
            className="absolute left-1/2 top-[47%] h-full w-full overflow-hidden will-change-transform pointer-events-none"
          >
            {/* Hero Video - Starts Full Screen */}
            <video 
              ref={videoRef}
              autoPlay 
              loop 
              muted 
              playsInline 
              preload="metadata"
              className="absolute inset-0 w-full h-full object-cover z-20 pointer-events-none"
            >
              <source src="/hero-video.mp4" type="video/mp4" />
            </video>

            {/* Hero image appears before leaving hero section */}
            <img
              ref={imageRef}
              src="/hero-image.jpg"
              alt="Hero Visual"
              className="absolute inset-0 z-10 w-full h-full object-cover object-[50%_12%] md:object-[50%_18%] opacity-0 pointer-events-none"
            />
          </div>
        </div>

        {/* Signature writing overlay - outside media frame so it can cross over text */}
        <div className="absolute inset-0 z-50 pointer-events-none overflow-visible">
          <div className="absolute left-[46%] top-[66%] w-[78vw] max-w-[980px] -translate-x-1/2 -translate-y-1/2 -rotate-[14deg]">
            <div
              ref={signatureRef}
              className="w-full opacity-0"
              dangerouslySetInnerHTML={{ __html: ORANGE_SIGNATURE_SVG }}
            />
          </div>
        </div>

        {/* Liquid Cursor */}
        <div className="absolute inset-0 z-[60] pointer-events-none overflow-hidden">
          <svg className="absolute h-0 w-0">
            <defs>
              <filter id="hero-liquid-goo">
                <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
                <feColorMatrix
                  in="blur"
                  mode="matrix"
                  values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"
                  result="goo"
                />
                <feBlend in="SourceGraphic" in2="goo" />
              </filter>
            </defs>
          </svg>
          <div className="absolute inset-0" style={{ filter: 'url(#hero-liquid-goo)' }}>
            <div
              ref={liquidTailRef}
              className="absolute h-14 w-14 rounded-full bg-[#caff00]/75"
            />
            <div
              ref={liquidCoreRef}
              className="absolute h-5 w-5 rounded-full bg-[#caff00]"
            />
          </div>
        </div>

        {/* Content Overlay */}
        <section className="absolute inset-0 z-30 w-full h-full flex items-end justify-center py-20 pointer-events-none">
          <div className="flex overflow-clip text-center gap-[11.1111px]">
            <div
              className="text-center uppercase text-[11.1111px] leading-[11.1111px] text-white"
              style={{ fontVariationSettings: '"wdth" 100, "wght" 700' }}
            >
              {'Message from lando'.split('').map((letter, i) => (
                <span
                  key={i}
                  className="letter inline-block"
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
