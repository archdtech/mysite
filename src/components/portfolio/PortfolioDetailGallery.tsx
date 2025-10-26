// @ts-nocheck
import React from 'react';
import { useState } from 'react';
import ImageLightbox from './ImageLightbox';
import { PortfolioImage } from './PortfolioDetail';
import { fixImageUrlWithFallback } from '../../utils/image-utils';

interface PortfolioDetailGalleryProps {
  images: PortfolioImage[];
  title?: string;
}

const PortfolioDetailGallery = ({ 
  images, 
  title = 'Portfolio Gallery'
}: PortfolioDetailGalleryProps) => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});

  if (!images || images.length === 0) {
    return <div className="text-center p-8">No images available</div>;
  }

  console.log('Rendering gallery with images:', images.map(img => img.url));

  const openLightbox = (index: number) => {
    if (index >= 0 && index < images.length) {
      setCurrentIndex(index);
      setIsLightboxOpen(true);
    } else {
      console.error(`Invalid image index: ${index}. Max index is ${images.length - 1}`);
    }
  };

  const handlePrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex > 0 ? prevIndex - 1 : images.length - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex < images.length - 1 ? prevIndex + 1 : 0
    );
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
    document.body.classList.remove('lightbox-open');
    console.log("Closing lightbox");
  };

  const handleImageError = (index: number, url: string, e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    console.error(`Failed to load image at index ${index}: ${url}`, e);
    
    setImageErrors(prev => ({
      ...prev,
      [index]: true
    }));
    
    e.currentTarget.src = fixImageUrlWithFallback('/placeholder.svg');
    
    const fullUrl = new URL(url, window.location.origin).href;
    console.log(`Full image URL that failed: ${fullUrl}`);
    
    fetch(url, { method: 'HEAD' })
      .then(response => {
        console.log(`Image ${url} HEAD request status: ${response.status}`);
      })
      .catch(err => {
        console.error(`Failed to check image existence: ${url}`, err);
      });
  };

  return (
    <div className="container mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6 text-center">{title}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image, index) => {
          // Fix image URL before rendering
          const processedImageUrl = fixImageUrlWithFallback(image.url);
          
          return (
            <div 
              key={`${processedImageUrl}-${index}`} 
              className="cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow relative z-10"
              onClick={() => openLightbox(index)}
            >
              {imageErrors[index] ? (
                <div className="flex items-center justify-center h-64 bg-gray-100 text-gray-500">
                  Image failed to load
                </div>
              ) : (
                <img 
                  src={processedImageUrl} 
                  alt={image.caption || `${title} image ${index + 1}`}
                  className="w-full h-64 object-cover transition-transform hover:scale-105"
                  loading="lazy"
                  onError={(e) => handleImageError(index, processedImageUrl, e)} 
                />
              )}
              {image.caption && (
                <div className="p-2 text-center text-sm">{image.caption}</div>
              )}
            </div>
          );
        })}
      </div>

      {Object.keys(imageErrors).length > 0 && (
        <div className="mt-4 p-4 bg-yellow-100 rounded-md">
          <p className="text-yellow-700">
            {Object.keys(imageErrors).length} images failed to load. Check console for details.
          </p>
        </div>
      )}

      {isLightboxOpen && currentIndex >= 0 && currentIndex < images.length && (
        <ImageLightbox 
          images={images.map(img => ({
            ...img,
            url: fixImageUrlWithFallback(img.url) // Fix URLs in lightbox images too
          }))}
          currentImage={{
            ...images[currentIndex],
            url: fixImageUrlWithFallback(images[currentIndex].url)
          }}
          currentIndex={currentIndex}
          isOpen={isLightboxOpen}
          onClose={closeLightbox}
          onNext={handleNext}
          onPrevious={handlePrevious}
        />
      )}
    </div>
  );
};

export default PortfolioDetailGallery;