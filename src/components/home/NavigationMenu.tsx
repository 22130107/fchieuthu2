import { useLayoutEffect, useRef, useState, useEffect } from 'react';
import { Link } from 'react-router';
import gsap from 'gsap';
import MovingBackground from './MovingBackground.tsx';

interface NavigationMenuProps {
  onClose?: () => void;
}

export default function NavigationMenu({ onClose }: NavigationMenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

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
    { label: 'Home',  href: '/',    color: '#FFB7C5' },
    { label: 'About', href: null,   submenu: 'about' },
    { label: 'Menu',  href: '/hub', color: 'rgb(221,225,210)' },
  ];

  const submenus: Record<string, { label: string; href: string }[]> = {
    about: [
      { label: 'Achievements', href: '/on-track' },
      { label: 'Schedule',     href: '/#schedule' },
      { label: 'Gameshow',     href: '/#gameshow' },
      { label: 'Brand',        href: '/#brand' },
      { label: 'Fact',         href: '/#fact' },
    ],
    menu: [
      { label: 'Personality Test', href: '/#personality' },
      { label: 'Music',            href: '/#music' },
      { label: 'Projects',         href: '/projects' },
      { label: 'Spotify',          href: '/spotifly' },
      { label: 'Social',           href: '/social' },
      { label: 'English',          href: '/#english' },
      { label: 'Letter',           href: '/letter' },
    ],
  };

  const handleLinkClick = (link: typeof navLinks[0]) => {
    if (link.submenu) {
      // Animate out rồi đổi submenu
      if (linksRef.current) {
        gsap.to(linksRef.current, {
          x: -40, opacity: 0, duration: 0.2, ease: 'power2.in',
          onComplete: () => {
            setActiveSubmenu(link.submenu!);
            gsap.fromTo(linksRef.current,
              { x: 40, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.25, ease: 'power2.out' }
            );
          }
        });
      }
    }
  };

  const handleBack = () => {
    if (linksRef.current) {
      gsap.to(linksRef.current, {
        x: 40, opacity: 0, duration: 0.2, ease: 'power2.in',
        onComplete: () => {
          setActiveSubmenu(null);
          gsap.fromTo(linksRef.current,
            { x: -40, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.25, ease: 'power2.out' }
          );
        }
      });
    }
  };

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

  // Stop Lenis smooth scroll and lock body scroll when menu is open
  useEffect(() => {
    // Save current scroll position
    const scrollY = window.scrollY;
    
    // Lock body scroll at current position
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
    
    // Stop Lenis smooth scroll
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.stop();
    }
    
    return () => {
      // Resume Lenis when menu closes
      if (lenis) {
        lenis.start();
      }
      // Restore body scroll and position
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      // Restore scroll position
      window.scrollTo(0, scrollY);
    };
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
        className="fixed inset-0 bg-[rgba(40,44,32,0.85)] backdrop-blur-sm z-[200] overflow-hidden"
        style={{ 
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
      <button 
        onClick={onClose}
        className="fixed top-8 right-8 w-16 h-16 flex items-center justify-center z-[210] text-[rgb(244,_244,_237)] text-5xl hover:scale-110 transition-transform"
      >
        ×
      </button>

      <div className="flex w-full max-w-[1400px] items-center justify-between px-4 md:px-10 gap-8 md:gap-20">
        {/* Images Grid — ẩn trên mobile */}
        <div className="hidden md:grid grid-cols-2 gap-10 h-[70vh] overflow-hidden shrink-0">
          <div className="left-col-images">
            {renderImageColumn(menuImages.slice(0, 6))}
          </div>
          <div className="right-col-images" style={{ transform: 'translateY(-50%)' }}>
            {renderImageColumn(menuImages.slice(6))}
          </div>
        </div>

          {/* Links Section */}
          <div className="flex flex-col items-end justify-center flex-1 text-right gap-6 md:gap-8 max-h-[70vh]">
            <div ref={linksRef} className="flex flex-col gap-2 md:gap-4">
              {activeSubmenu ? (
                <>
                  {/* Back button */}
                  <button
                    onClick={handleBack}
                    className="nav-link-item text-right flex items-center justify-end gap-2 mb-2"
                  >
                    <span className="text-[rgb(180,184,165)] text-[18px] md:text-[24px] uppercase tracking-widest font-bold">
                      ← Back
                    </span>
                  </button>
                  {/* Submenu items */}
                  {submenus[activeSubmenu].map((item, idx) => (
                    <Link
                      key={idx}
                      to={item.href}
                      onClick={onClose}
                      className="nav-link-item group relative block overflow-hidden"
                    >
                      <span
                        className="block text-[32px] md:text-[48px] leading-tight uppercase font-bold transition-colors hover:opacity-80"
                        style={{ fontVariationSettings: '"wdth" 93, "wght" 660', color: 'rgb(221,225,210)' }}
                      >
                        {item.label}
                      </span>
                    </Link>
                  ))}
                </>
              ) : (
                navLinks.map((link, idx) => (
                  link.href ? (
                    <Link
                      key={idx}
                      to={link.href}
                      onClick={onClose}
                      className="nav-link-item group relative block overflow-hidden"
                    >
                      <span
                        className="block text-[52px] md:text-[80px] leading-tight uppercase font-bold transition-colors hover:opacity-80"
                        style={{ fontVariationSettings: '"wdth" 93, "wght" 660', color: link.color ?? 'rgb(221,225,210)' }}
                      >
                        {link.label}
                      </span>
                    </Link>
                  ) : (
                    <button
                      key={idx}
                      onClick={() => handleLinkClick(link)}
                      className="nav-link-item group relative block overflow-hidden text-right"
                    >
                      <span
                        className="block text-[52px] md:text-[80px] leading-tight uppercase font-bold transition-colors hover:opacity-80"
                        style={{ fontVariationSettings: '"wdth" 93, "wght" 660', color: link.color ?? 'rgb(221,225,210)' }}
                      >
                        {link.label}
                      </span>
                    </button>
                  )
                ))
              )}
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
