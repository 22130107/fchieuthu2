import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router';
import gsap from 'gsap';
import MovingBackground from './MovingBackground';

interface NavigationMenuProps {
  onClose?: () => void;
}

export default function NavigationMenu({ onClose }: NavigationMenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const menuImages = [
    { src: '/1.jpg', opacity: '1' },
    { src: '/2.jpg', opacity: '1' },
    { src: '/3.jpg', opacity: '1' },
    { src: '/4.jpg', opacity: '1' },
    { src: '/5.jpg', opacity: '1' },
    { src: '/6.jpg', opacity: '1' },
    { src: '/7.jpg', opacity: '1' },
    { src: '/8.jpg', opacity: '1' },
    { src: '/9.jpg', opacity: '1' },
    { src: '/10.jpg', opacity: '1' },
    { src: '/11.jpg', opacity: '1' },
  ];

  const navLinks = [
    { label: 'Home', href: '/', highlight: true },
    { label: 'On Track', href: '/on-track' },
    { label: 'Off Track', href: '/off-track' },
    { label: 'Calendar', href: '/calendar' },
  ];

  const socialLinks = [
    { label: 'tiktok', href: 'https://www.tiktok.com/@orange97_' },
    { label: 'instagram', href: 'https://www.instagram.com/orange.97_/?hl=vi' },
    { label: 'youtube', href: 'https://www.youtube.com/watch?v=EmLfHg1SbnI&list=RDEmLfHg1SbnI&start_radio=1' },
    { label: 'facebook', href: 'https://www.facebook.com/orangeofficial97?locale=vi_VN' },
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Entrance animation
      tl.fromTo(containerRef.current,
        { clipPath: 'ellipse(0% 0% at 50% 0%)' },
        { 
          clipPath: 'ellipse(150% 150% at 50% 0%)', 
          duration: 1.2, 
          ease: 'power4.inOut' 
        }
      );

      tl.fromTo('.nav-link-item',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' },
        "-=0.6"
      );

      const leftCol = containerRef.current?.querySelector('.left-col-images');
      const rightCol = containerRef.current?.querySelector('.right-col-images');

      if (leftCol && rightCol) {
        gsap.to(leftCol, {
          yPercent: -50,
          duration: 20,
          repeat: -1,
          ease: 'none'
        });

        gsap.to(rightCol, {
          yPercent: 0,
          from: { yPercent: -50 },
          duration: 20,
          repeat: -1,
          ease: 'none'
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const renderImageColumn = (images: typeof menuImages) => {
    const displayImages = [...images, ...images];
    return (
      <div className="flex flex-col gap-10">
        {displayImages.map((img, idx) => (
          <div
            key={idx}
            className="menu-image-container relative w-[280px] h-[320px] shrink-0"
            style={{ clipPath: 'ellipse(120% 100% at 50% 20%)' }}
          >
            <img
              src={img.src}
              alt=""
              className="block w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        ))}
      </div>
    );
  };

  return (
    <>
      <div className="fixed inset-0 z-[199]">
        <MovingBackground />
      </div>
      <div
        ref={containerRef}
        className="fixed inset-0 bg-[rgba(40,44,32,0.85)] backdrop-blur-sm z-[200] flex items-center justify-center overflow-hidden"
      >
      <button 
        onClick={onClose}
        className="fixed top-8 right-8 w-16 h-16 flex items-center justify-center z-[210] text-[rgb(244,_244,_237)] text-5xl hover:scale-110 transition-transform"
      >
        ×
      </button>

      <div className="flex w-full max-w-[1400px] items-center justify-between px-4 md:px-10 gap-8 md:gap-20">
        {/* Images Grid — ẩn trên mobile */}
        <div className="hidden md:grid grid-cols-2 gap-10 h-[80vh] overflow-hidden shrink-0">
          <div className="left-col-images">
            {renderImageColumn(menuImages.slice(0, 6))}
          </div>
          <div className="right-col-images" style={{ transform: 'translateY(-50%)' }}>
            {renderImageColumn(menuImages.slice(6))}
          </div>
        </div>

        {/* Links Section */}
        <div className="flex flex-col items-end justify-center flex-1 text-right gap-8 md:gap-12">
          <div className="flex flex-col gap-2 md:gap-4">
            {navLinks.map((link, idx) => (
              <Link
                key={idx}
                to={link.href}
                onClick={onClose}
                className="nav-link-item group relative block overflow-hidden"
              >
                <span 
                  className={`block text-[52px] md:text-[80px] leading-tight uppercase font-bold transition-colors ${
                    link.highlight ? 'text-[rgb(210,255,0)]' : 'text-[rgb(221,225,210)] hover:text-[#FFB7C5]'
                  }`}
                  style={{ fontVariationSettings: '"wdth" 93, "wght" 660' }}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </div>

          <div className="flex flex-col items-end gap-4 md:gap-6">
             <img
                src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F73b32b0c3eb86f4fc846d9ac6037f8303f1ef76a.png?generation=1776330603766812&alt=media"
                className="h-8 md:h-10 opacity-50"
                alt="McLaren"
              />
              <div className="flex flex-wrap justify-end gap-4 md:gap-6 uppercase text-[12px] md:text-[14px] font-bold tracking-widest text-[rgb(180,184,165)]">
                {socialLinks.map((link, idx) => (
                  <a key={idx} href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                ))}
              </div>
          </div>
        </div>
      </div>

      {/* Decorative Background Pattern */}
      <div
        className="absolute inset-0 z-[-1] opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'url("https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F4cb673c0b0b04b529f047762492912f05020a2cd.svg?generation=1777221171248447&alt=media")',
          backgroundSize: '800px',
        }}
      ></div>
      </div>
    </>
  );
}
