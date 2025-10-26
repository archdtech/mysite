
import React, { useState } from 'react';
import { fixImageUrl } from '@/utils/image-utils';

interface ImageProps {
  src: string;
  alt: string;
  fallbackSrc?: string;
  className?: string;
  width?: number | string;
  height?: number | string;
  onLoad?: () => void;
  onError?: () => void;
}

export const Image: React.FC<ImageProps> = ({
  src,
  alt,
  fallbackSrc = '/placeholder.svg',
  className,
  width,
  height,
  onLoad,
  onError,
}) => {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  
  const handleError = () => {
    console.log(`Failed to load image: ${src}`);
    setError(true);
    onError?.();
  };
  
  const handleLoad = () => {
    setLoaded(true);
    onLoad?.();
  };
  
  // Fix the src and fallbackSrc
  const fixedSrc = fixImageUrl(src);
  const fixedFallbackSrc = fixImageUrl(fallbackSrc);
  
  return (
    <>
      {!loaded && !error && (
        <div 
          className={`bg-gray-200 animate-pulse ${className}`}
          style={{ width, height }}
        />
      )}
      <img
        src={error ? fixedFallbackSrc : fixedSrc}
        alt={error ? `${alt} (unavailable)` : alt}
        className={`${className} ${!loaded ? 'invisible absolute' : ''}`}
        width={width}
        height={height}
        onError={handleError}
        onLoad={handleLoad}
        loading="lazy"
      />
    </>
  );
};

export default Image;
