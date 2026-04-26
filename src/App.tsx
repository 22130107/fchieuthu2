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
import { useState } from 'react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="text-black text-[17.7778px] leading-[normal] w-full" style={{ fontFamily: 'sans-serif', textDecoration: 'none' }}>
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
  );
}
