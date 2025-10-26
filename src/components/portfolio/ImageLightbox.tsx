import React, { useEffect, useRef, KeyboardEvent, WheelEvent } from 'react';
import { PortfolioImage } from './PortfolioDetail';
import { ImageWithFallback } from '../shared/ImageWithFallback';

interface ImageLightboxProps {
  images: PortfolioImage[];
  currentImage: PortfolioImage | null;
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

const ImageLightbox: React.FC<ImageLightboxProps> = ({
  images,
  currentImage,
  currentIndex,
  isOpen,
  onClose,
  onNext,
  onPrevious
}) => {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Lock body scroll when lightbox is open
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    // Cleanup function
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onNext();
      } else if (e.key === 'ArrowLeft') {
        onPrevious();
      }
    };

    // Add event listener
    document.addEventListener('keydown', handleKeyDown as any);

    // Cleanup
    return () => {
      document.removeEventListener('keydown', handleKeyDown as any);
    };
  }, [isOpen, onClose, onNext, onPrevious]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    // Only close if clicking directly on the overlay background, not on the image
    if (e.target === overlayRef.current) {
      onClose();
    }
  };

  // Handle mouse wheel scrolling
  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    if (!isOpen) return;
    
    // Prevent default to avoid page scrolling
    e.preventDefault();
    
    // Scroll down or right = next image
    if (e.deltaY > 0 || e.deltaX > 0) {
      onNext();
    } 
    // Scroll up or left = previous image
    else if (e.deltaY < 0 || e.deltaX < 0) {
      onPrevious();
    }
  };

  if (!isOpen || !currentImage) return null;

  return (
    <div 
      ref={overlayRef}
      className="lightbox-overlay fixed inset-0 bg-black bg-opacity-90 z-[100] flex flex-col justify-center items-center pointer-events-auto"
      onClick={(e) => {
        // Only close if clicking directly on the overlay, not children
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      onWheel={handleWheel}
      data-testid="lightbox-overlay"
    >
      <div className="max-w-4xl max-h-[90vh] relative">
        <ImageWithFallback
          src={currentImage.url} 
          alt={currentImage.caption || 'Portfolio image'} 
          className="max-h-[85vh] max-w-full object-contain"
          fallbackSrc="/images/project-placeholder.svg"
        />

        <div className="absolute top-4 right-4">
          <button 
            onClick={onClose}
            className="bg-black bg-opacity-50 p-2 rounded-full z-[60] text-white hover:text-gray-300 focus:outline-none"
            aria-label="Close lightbox"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="absolute inset-y-0 left-4 flex items-center">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onPrevious();
            }}
            className="bg-black bg-opacity-50 p-2 rounded-full z-[60] text-white hover:text-gray-300 focus:outline-none"
            aria-label="Previous image"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
        </div>

        <div className="absolute inset-y-0 right-4 flex items-center">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="bg-black bg-opacity-50 p-2 rounded-full z-[60] text-white hover:text-gray-300 focus:outline-none"
            aria-label="Next image"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>
      </div>

      {currentImage.caption && (
        <div className="mt-4 text-white text-center max-w-xl">
          {currentImage.caption}
        </div>
      )}

      <div className="absolute bottom-4 text-white text-sm">
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
};

export default ImageLightbox;