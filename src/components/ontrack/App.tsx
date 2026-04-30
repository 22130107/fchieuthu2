import React from 'react';
import { DriverProfile } from './DriverProfile';

export default function App() {
  return (
    <DriverProfile
      driverName="TRACK"
      driverNickname="last lap lando"
      age={26}
      location="Bristol, UK"
      countryFlag="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F15f33c368d0a692df94375a29186aa37162ad665.svg?generation=1777457489505145&alt=media"
      tagline="bringing the fight"
      description={`Since his F1 debut with McLaren in 2019,
Lando Norris has been all in – pushing
limits, chasing wins, and bringing the
fight to every race.`}
      highlightText="fight to every race"
      previousRace={{
        location: "Saudi Arabia",
        flag: "https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fe34d68b42cf0f3d0b991cc805329d8ddb3a81890.png?generation=1777457489533009&alt=media"
      }}
      nextRace={{
        round: 6,
        location: "Miami",
        flag: "https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F6028a4060bd5b0a2a9af0eab8b040d96fd01261d.svg?generation=1777457489540941&alt=media",
        team: "mclaren f1\nsince 2019",
        teamLogo: "https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F87d481920d23f65c4d4851bfc864ff7725306628.png?generation=1777457489551416&alt=media",
        locationImage: "https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Ff9cd567cee35ab46047ac945fb0a7b023e879711.webp?generation=1777457489547999&alt=media"
      }}
      upcomingRace={{
        location: "Miami",
        date: "01-03 May",
        track: "https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F21f57d31a220f16774c1adebcf0040437f04015c.png?generation=1777457489538964&alt=media",
        flag: "https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F5912fc42b2110906d632fd3efa73b57e6ae7d4c0.png?generation=1777457489752005&alt=media",
        locationImage: "https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Ff9cd567cee35ab46047ac945fb0a7b023e879711.webp?generation=1777457489547999&alt=media"
      }}
    />
  );
}
