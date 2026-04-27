import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import PhotoGallery from './components/PhotoGallery';
import OnOffTrackSection from './components/OnOffTrackSection';
import HelmetSection from './components/HelmetSection';
import SocialMediaSection from './components/SocialMediaSection';
import WorldDriversChampion from './components/WorldDriversChampion';
import PartnersMarquee from './components/PartnersMarquee';
import Footer from './components/Footer';
import NavigationMenu from './components/NavigationMenu';
import MovingBackground from './components/MovingBackground';
import LoadingScreen from './components/LoadingScreen';
import SmoothScroll from './components/SmoothScroll';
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
