import React, { useState } from 'react';

interface ImageWithHoverProps {
  src: string;
  hoverSrc: string;
  alt: string;
  className?: string;
}

export default function ImageWithHover({ src, hoverSrc, alt, className = '' }: ImageWithHoverProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="relative w-full h-full overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img 
        src={src} 
        alt={alt} 
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovered ? 'opacity-0' : 'opacity-100'} ${className}`}
      />
      <img 
        src={hoverSrc} 
        alt={alt} 
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'} ${className}`}
      />
    </div>
  );
}
