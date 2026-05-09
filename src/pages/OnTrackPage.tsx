import React, { useState } from 'react';
import Header from '../components/home/Header.tsx';
import Footer from '../components/home/Footer.tsx';
import NavigationMenu from '../components/home/NavigationMenu.tsx';
import PhotoGallery from '../components/home/PhotoGallery.tsx';
import SocialMediaSection from '../components/home/SocialMediaSection.tsx';
import SmoothScroll from '../components/home/SmoothScroll.tsx';
import { DriverProfile } from '../components/ontrack/DriverProfile';
import { F1DriverProfile } from '../components/ontrack/F1DriverProfile';
import AboutSection from '../components/home/AboutSection.tsx';

export default function OnTrackPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);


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

              {/* About Section */}
              <AboutSection darkBg />

              {/* F1 Career Stats Section */}
              <div className="bg-black overflow-hidden">
                <F1DriverProfile />
              </div>

              <PhotoGallery darkBg />

              {/* Social Media Section */}
              <SocialMediaSection darkBg />
            </main>
          </div>

          <Footer darkBg />
        </div>
      </div>
    </SmoothScroll>
  );
}
