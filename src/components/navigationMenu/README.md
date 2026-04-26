# Lando Norris Component Package

A collection of React components extracted from the Lando Norris website.

## Components

### NavigationMenu
Full-screen navigation overlay menu with animated background images and navigation links.

### Header
Top navigation header with logo, store button, and menu toggle.

### Footer
Dark footer with navigation links, social media links, and marquee animation.

### HeroSection
Hero section with background and NextRaceCard component.

### NextRaceCard
Card displaying next F1 race information and McLaren team details.

### AboutSection
McLaren F1 partnership section with highlighted text.

### PhotoGallery
Horizontal scrolling photo gallery with quote cards.

### OnOffTrackSection
Split section showing "ON TRACK" and "OFF TRACK" content.

### HelmetSection
Grid display of Lando's helmet designs through the years (2023-2025).

### SocialMediaSection
Fan-style layout of social media images with rotation and scaling effects.

### WorldDriversChampion
Championship merchandise promotion section with product images.

### PartnersMarquee
Scrolling marquee of partner logos in 4 rows.

### SocialMediaMarquee
Animated social media icons marquee for footer.

**Usage:**
```tsx
import {
  Header,
  Footer,
  HeroSection,
  AboutSection,
  PhotoGallery,
  OnOffTrackSection,
  HelmetSection,
  SocialMediaSection,
  WorldDriversChampion,
  PartnersMarquee,
  NavigationMenu,
} from './components/lando-norris-package';

function App() {
  return (
    <div>
      <Header />
      <HeroSection />
      <AboutSection />
      <PhotoGallery />
      <OnOffTrackSection />
      <HelmetSection />
      <SocialMediaSection />
      <WorldDriversChampion />
      <PartnersMarquee />
      <Footer />
    </div>
  );
}
```

## Installation

This is a local component package. Import components directly from the package folder.

## Features

- React + TypeScript components
- Tailwind CSS v4 styling
- Custom font variations
- Letter-by-letter text animations
- Responsive layouts
