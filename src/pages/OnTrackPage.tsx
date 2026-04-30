import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import NavigationMenu from '../components/NavigationMenu';
import PhotoGallery from '../components/PhotoGallery';
import SocialMediaSection from '../components/SocialMediaSection';
import SmoothScroll from '../components/SmoothScroll';
import { DriverProfile } from '../components/ontrack/DriverProfile';
import { F1DriverProfile } from '../components/ontrack/F1DriverProfile';
import AboutSection from '../components/AboutSection';

export default function OnTrackPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const onTrackPhotos = [
    { label: 'Race Day',             src: '/11.jpg', alt: 'Race 1', width: '180px', height: '224px' },
    { label: 'Podium Finish',        src: '/12.jpg', alt: 'Race 2', width: '200px', height: '200px' },
    { label: 'Track Action',         src: '/13.jpg', alt: 'Race 3', width: '450px', height: '408px' },
    { label: 'Pit Stop',             src: '/14.jpg', alt: 'Race 4', width: '210px', height: '190px' },
    { label: 'Victory Lap',          src: '/15.jpg', alt: 'Race 5', width: '220px', height: '275px' },
    { label: 'Team Celebration',     src: '/16.jpg', alt: 'Race 6', width: '220px', height: '275px' },
    { label: 'Championship',         src: '/17.jpg', alt: 'Race 7', width: '330px', height: '267px' },
    { label: 'Final Race',           src: '/18.jpg', alt: 'Race 8', width: '190px', height: '238px' },
  ];

  const onTrackQuote1 = {
    text: 'Racing is in my blood, every lap is a new challenge.',
    lines: ['Racing is in my blood,', 'every lap is a new challenge.'],
    signatureSrc: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F58add8bc334bb1b925c18d2e90582238769278a5.svg?generation=1776330603981087&alt=media',
  };

  const onTrackQuote2 = {
    text: 'The track is where I feel most alive, pushing limits every single time.',
    lines: ['The track is where I feel most alive,', 'pushing limits every single time.'],
    signatureSrc: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F58add8bc334bb1b925c18d2e90582238769278a5.svg?generation=1776330603981087&alt=media',
  };

  const onTrackSocialImages = [
    { url: '/19.jpg', transform: 'translate-x-[-533.333px] translate-y-[129.778px] -rotate-21', scale: 'scale-[0.7756_0.7756]', zIndex: 'z-[1]' },
    { url: '/20.jpg', transform: 'translate-x-[-391.111px] translate-y-[71.1111px] -rotate-14',  scale: 'scale-[0.8498_0.8498]', zIndex: 'z-[2]' },
    { url: '/21.jpg', transform: 'translate-x-[-195.556px] translate-y-[23.1111px] -rotate-7',   scale: 'scale-[0.9346_0.9346]', zIndex: 'z-[3]' },
    { url: '/22.jpg', transform: '',                                                               scale: '',                      zIndex: 'z-[10]' },
    { url: '/23.jpg', transform: 'translate-x-[195.556px] translate-y-[23.1111px] rotate-7',     scale: 'scale-[0.9346_0.9346]', zIndex: 'z-[3]' },
    { url: '/24.jpg', transform: 'translate-x-[391.111px] translate-y-[71.1111px] rotate-14',    scale: 'scale-[0.8498_0.8498]', zIndex: 'z-[2]' },
    { url: '/1.jpg',  transform: 'translate-x-[533.333px] translate-y-[129.778px] rotate-21',    scale: 'scale-[0.7756_0.7756]', zIndex: 'z-[1]' },
  ];

  return (
    <SmoothScroll>
      <div className="text-black text-[17.7778px] leading-[normal] w-full" style={{ fontFamily: 'sans-serif', textDecoration: 'none' }}>
        <div className="bg-black text-[rgb(244,_244,_237)] text-[14px] leading-[20px] w-full relative" style={{ fontFamily: '"Mona Sans Variable", Arial, sans-serif' }}>
          <Header onMenuClick={() => setIsMenuOpen(true)} />
          {isMenuOpen && <NavigationMenu onClose={() => setIsMenuOpen(false)} />}

          <div className="overflow-clip relative w-full">
            <main>
              {/* Driver Profile Section */}
              <div className="bg-black overflow-hidden">
                <DriverProfile
                  driverName="ORANGE"
                  driverNickname="orange 97"
                  age={27}
                  location="Vietnam"
                  countryFlag="https://flagcdn.com/vn.svg"
                  tagline="on track moments"
                  description={`Following every race, every lap,
every moment on the track.
Bringing the passion and the
fight to every grand prix.`}
                  highlightText="fight to every grand prix"
                  previousRace={{
                    location: "Saudi Arabia",
                    flag: "https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fe34d68b42cf0f3d0b991cc805329d8ddb3a81890.png?generation=1777457489533009&alt=media",
                  }}
                  nextRace={{
                    round: 6,
                    location: "Miami",
                    flag: "https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F6028a4060bd5b0a2a9af0eab8b040d96fd01261d.svg?generation=1777457489540941&alt=media",
                    team: "mclaren f1\nsince 2019",
                    teamLogo: "https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F87d481920d23f65c4d4851bfc864ff7725306628.png?generation=1777457489551416&alt=media",
                    locationImage: "https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Ff9cd567cee35ab46047ac945fb0a7b023e879711.webp?generation=1777457489547999&alt=media",
                  }}
                  upcomingRace={{
                    location: "Miami",
                    date: "01-03 May",
                    track: "https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F21f57d31a220f16774c1adebcf0040437f04015c.png?generation=1777457489538964&alt=media",
                    flag: "https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F5912fc42b2110906d632fd3efa73b57e6ae7d4c0.png?generation=1777457489752005&alt=media",
                    locationImage: "https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Ff9cd567cee35ab46047ac945fb0a7b023e879711.webp?generation=1777457489547999&alt=media",
                  }}
                />
              </div>

              {/* F1 Career Stats Section */}
              <div className="bg-black overflow-hidden">
                <F1DriverProfile />
              </div>

              {/* Photo Gallery */}
              <AboutSection
                darkBg
                lines={[
                  { text: 'Every race,', highlight: 'Every' },
                  { text: 'every lap,', highlight: 'lap' },
                  { text: 'every moment' },
                  { text: 'on the track.' },
                  { text: 'Bringing the passion', highlight: 'passion' },
                  { text: 'and the fight.' },
                ]}
              />

              <PhotoGallery
                scale={0.8}
                photos={onTrackPhotos}
                quote1={onTrackQuote1}
                quote2={onTrackQuote2}
              />

              {/* Social Media Section */}
              <SocialMediaSection
                images={onTrackSocialImages}
                title={{ line1: 'Track', line2: 'Moments' }}
                followText="Follow our racing journey"
              />
            </main>
          </div>

          <Footer />
        </div>
      </div>
    </SmoothScroll>
  );
}
