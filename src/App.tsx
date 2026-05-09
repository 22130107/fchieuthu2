import React from 'react';
import Header from './components/home/Header.tsx';
import HeroSection from './components/home/HeroSection.tsx';
import AboutSection from './components/home/AboutSection.tsx';
import PhotoGallery from './components/home/PhotoGallery.tsx';
import OnOffTrackSection from './components/home/OnOffTrackSection.tsx';
import HelmetSection from './components/home/HelmetSection.tsx';
import SocialMediaSection from './components/home/SocialMediaSection.tsx';
import WorldDriversChampion from './components/home/WorldDriversChampion.tsx';
import PartnersMarquee from './components/home/PartnersMarquee.tsx';
import Footer from './components/home/Footer.tsx';
import NavigationMenu from './components/home/NavigationMenu.tsx';
import MovingBackground from './components/home/MovingBackground.tsx';
import LoadingScreen from './components/home/LoadingScreen.tsx';
import SmoothScroll from './components/home/SmoothScroll.tsx';
import { useState, useEffect, useRef } from 'react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element
    const audio = new Audio('/tusu.mp3');
    audio.loop = true;
    audio.volume = 0.05; // Very low volume (5%)
    audioRef.current = audio;

    console.log('Audio element created, will play in 3 seconds...');

    // Play after 3 seconds
    const timer = setTimeout(() => {
      console.log('Attempting to play audio...');
      audio.play()
        .then(() => {
          console.log('Audio playing successfully!');
        })
        .catch(error => {
          console.log('Audio autoplay prevented:', error);
          console.log('Click anywhere on the page to start music');
          
          // If autoplay is blocked, try to play on first user interaction
          const playOnInteraction = () => {
            console.log('User interaction detected, playing audio...');
            audio.play()
              .then(() => console.log('Audio started after user interaction'))
              .catch(e => console.log('Audio play failed:', e));
            document.removeEventListener('click', playOnInteraction);
            document.removeEventListener('touchstart', playOnInteraction);
            document.removeEventListener('keydown', playOnInteraction);
          };
          document.addEventListener('click', playOnInteraction);
          document.addEventListener('touchstart', playOnInteraction);
          document.addEventListener('keydown', playOnInteraction);
        });
    }, 3000);

    return () => {
      clearTimeout(timer);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  return (
    <SmoothScroll>
      <div className="text-black text-[17.7778px] leading-[normal] w-full" style={{ fontFamily: 'sans-serif', textDecoration: 'none' }}>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
        
        <MovingBackground />
        <div className="bg-transparent text-[rgb(244,_244,_237)] text-[14px] leading-[20px] w-full relative" style={{ fontFamily: '"Mona Sans Variable", Arial, sans-serif' }}>
          <Header onMenuClick={() => setIsMenuOpen(true)} />
          {isMenuOpen && <NavigationMenu onClose={() => setIsMenuOpen(false)} />}
          <div className="overflow-clip relative w-full">
            <main>
              <div>
                <div className="absolute left-[0%] top-[0%] text-[rgb(17,_17,_18)]"></div>

                <HeroSection />
                <AboutSection />
                <PhotoGallery />
                <OnOffTrackSection />
                <HelmetSection />
                <WorldDriversChampion />
                <PartnersMarquee />
                <SocialMediaSection />
              </div>
            </main>
          </div>

          <Footer />
        </div>
      </div>
    </SmoothScroll>
  );
}
