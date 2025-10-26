// @ts-nocheck
import React, { useState, useEffect, useRef, TouchEvent } from 'react';
import { motion } from 'framer-motion';
import { getPortfolioFolders, getPortfolioImages, getPortfolioThumbnails, getFolderDisplayName } from '../../utils/portfolio-utils';
import ImageWithFallback from '../shared/ImageWithFallback';
import { FaFolder, FaImage, FaExclamationTriangle } from 'react-icons/fa';
import ImageLightbox from './ImageLightbox';
import { useNavigate } from 'react-router-dom';

// Style constants for consistent thumbnail sizing
const THUMBNAIL_HEIGHT = 300; // Fixed height for all thumbnails
const THUMBNAIL_WIDTH = 'auto'; // Width will adjust based on aspect ratio

interface PortfolioGalleryProps {
  selectedFolder?: string;
  onSelectFolder?: (folder: string) => void;
  showFolders?: boolean;
  navigateToDetailPage?: boolean;
}

const PortfolioGallery: React.FC<PortfolioGalleryProps> = ({
  selectedFolder,
  onSelectFolder,
  showFolders = true,
  navigateToDetailPage = true
}) => {
  const navigate = useNavigate();
  const [folders, setFolders] = useState<string[]>([]);
  const [images, setImages] = useState<any[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>(selectedFolder || '');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
  const [currentImage, setCurrentImage] = useState<any>(null);

  // Touch scrolling state
  const containerRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  
  // Minimum distance for swipe
  const minSwipeDistance = 50;
  
  // Handle touch start
  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setTouchStart(e.targetTouches[0].clientY);
    setTouchEnd(null);
  };
  
  // Handle touch move
  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    setTouchEnd(e.targetTouches[0].clientY);
  };
  
  // Handle touch end
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isUpSwipe = distance > minSwipeDistance;
    const isDownSwipe = distance < -minSwipeDistance;
    
    // Only on mobile devices
    if (window.innerWidth <= 768) {
      if (isUpSwipe) {
        // Scroll down
        window.scrollBy({ top: window.innerHeight * 0.7, behavior: 'smooth' });
      } else if (isDownSwipe) {
        // Scroll up
        window.scrollBy({ top: -window.innerHeight * 0.7, behavior: 'smooth' });
      }
    }
    
    // Reset touch values
    setTouchStart(null);
    setTouchEnd(null);
  };

  // Load folders on component mount
  useEffect(() => {
    try {
      const availableFolders = getPortfolioFolders();
      setFolders(availableFolders);
      console.log('Available folders:', availableFolders);
      
      // If a folder is selected, load its images
      if (selectedFolder) {
        loadImagesForFolder(selectedFolder);
      } else if (availableFolders.length > 0 && !navigateToDetailPage) {
        // Only auto-load the first folder's images if we're not navigating to detail pages
        loadImagesForFolder(availableFolders[0]);
        setActiveFilter(availableFolders[0]);
      }
    } catch (err) {
      console.error('Error loading portfolio folders:', err);
      setError('Failed to load portfolio folders. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedFolder, navigateToDetailPage]);

  // Load images for a specific folder
  const loadImagesForFolder = (folder: string) => {
    try {
      console.log(`Loading images for folder: ${folder}`);
      const folderImages = getPortfolioImages(folder);
      setImages(folderImages);
      setActiveFilter(folder);
      setError(null);
    } catch (err) {
      console.error(`Error loading images for folder ${folder}:`, err);
      setError(`Failed to load images for ${getFolderDisplayName(folder)}. Please try again later.`);
      setImages([]);
    }
  };

  // Handle folder click
  const handleFolderClick = (folder: string) => {
    if (navigateToDetailPage) {
      // Navigate to the portfolio detail page for this folder
      console.log(`Navigating to portfolio detail page for folder: ${folder}`);
      navigate(`/portfolio/${folder}`);
    } else if (onSelectFolder) {
      onSelectFolder(folder);
    } else {
      loadImagesForFolder(folder);
    }
  };

  // Handle image click
  const handleImageClick = (image: any, index: number) => {
    // Open lightbox instead of navigating
    setCurrentImageIndex(index);
    setCurrentImage(image);
    setLightboxOpen(true);
  };
  
  // Lightbox navigation handlers
  const handleNextImage = () => {
    if (images.length === 0) return;
    const nextIndex = (currentImageIndex + 1) % images.length;
    setCurrentImageIndex(nextIndex);
    setCurrentImage(images[nextIndex]);
  };
  
  const handlePreviousImage = () => {
    if (images.length === 0) return;
    const prevIndex = (currentImageIndex - 1 + images.length) % images.length;
    setCurrentImageIndex(prevIndex);
    setCurrentImage(images[prevIndex]);
  };
  
  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  // Filter buttons for folder selection
  const renderFilterButtons = () => {
    return (
      <div className="flex flex-wrap gap-4 mb-10 justify-center">
        {folders.map((folder) => (
          <button
            key={folder}
            className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 
              ${activeFilter === folder 
                ? 'bg-primary text-white shadow-lg shadow-primary/30 transform scale-105' 
                : 'bg-card text-foreground/90 hover:bg-primary/10 hover:text-primary border border-border/30'}`}
            onClick={() => handleFolderClick(folder)}
          >
            {getFolderDisplayName(folder)}
          </button>
        ))}
      </div>
    );
  };

  // Render folder thumbnails
  const renderFolders = () => {
    if (!showFolders) return null;
    
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {folders.map((folder, index) => {
          // Get thumbnails for this folder
          const thumbnails = getPortfolioThumbnails(folder);
          const thumbnail = thumbnails.length > 0 ? thumbnails[0] : null;
          
          return (
            <motion.div 
              key={folder}
              className="group relative bg-card rounded-xl shadow-xl overflow-hidden cursor-pointer transform transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20"
              onClick={() => handleFolderClick(folder)}
              whileHover={{ scale: 1.02, y: -5 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="relative h-64 overflow-hidden">
                {thumbnail ? (
                  <div className="w-full h-full overflow-hidden">
                    <ImageWithFallback
                      src={thumbnail}
                      fallbackSrc="/images/placeholder.jpg"
                      alt={getFolderDisplayName(folder)}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300"></div>
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary/10">
                    <FaFolder className="text-6xl text-primary/50" />
                  </div>
                )}
                
                {/* Folder name overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <h3 className="text-2xl font-bold text-white text-shadow-lg">{getFolderDisplayName(folder)}</h3>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    );
  };

  // Render gallery images with unified dimensions
  const renderGallery = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center items-center py-20">
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-14 w-14 border-t-2 border-b-2 border-primary mb-4"></div>
            <p className="text-foreground/70">Loading gallery...</p>
          </div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center py-16 px-6 bg-card/30 rounded-xl border border-red-500/20">
          <div className="w-16 h-16 mx-auto rounded-full bg-red-500/10 flex items-center justify-center mb-4">
            <FaExclamationTriangle className="text-4xl text-red-500/80" />
          </div>
          <p className="text-lg text-red-500/90 mb-2">{error}</p>
          <p className="text-sm text-foreground/60 mb-6 max-w-md mx-auto">There was a problem loading images from this folder. Please try again or select a different folder.</p>
          <button 
            onClick={() => loadImagesForFolder(activeFilter)}
            className="px-6 py-3 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition-colors font-medium"
          >
            Try Again
          </button>
        </div>
      );
    }

    if (images.length === 0) {
      return (
        <div className="text-center py-20 px-6 bg-card/30 rounded-xl border border-border/20">
          <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <FaImage className="text-5xl text-primary/40" />
          </div>
          <h3 className="text-xl font-medium text-foreground mb-2">No images found</h3>
          <p className="text-sm text-foreground/60 max-w-md mx-auto">
            This folder doesn't contain any images yet. Please select a different folder from the gallery.
          </p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {images.map((image, index) => (
          <motion.div
            key={`${activeFilter}-${index}`}
            className="group relative bg-card rounded-xl shadow-xl overflow-hidden cursor-pointer"
            onClick={() => handleImageClick(image, index)}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            whileHover={{ y: -5, scale: 1.02 }}
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <ImageWithFallback
                src={image.url}
                fallbackSrc="/images/placeholder.jpg"
                alt={image.caption || `Image ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300"></div>
              
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                {image.caption && (
                  <p className="text-lg font-medium text-white text-shadow-lg">{image.caption}</p>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    );
  };

  return (
    <div 
      ref={containerRef} 
      onTouchStart={handleTouchStart} 
      onTouchMove={handleTouchMove} 
      onTouchEnd={handleTouchEnd} 
      className="portfolio-gallery"
    >
      {/* Folder filter buttons - only show if we have a selected folder or not navigating to detail pages */}
      {(selectedFolder || !navigateToDetailPage) && renderFilterButtons()}
      
      {/* Show folders if no folder is selected or if explicitly showing folders */}
      {(!selectedFolder && showFolders) && renderFolders()}
      
      {/* Show gallery if a folder is selected and we're not navigating to detail pages */}
      {(selectedFolder || !navigateToDetailPage) && activeFilter && renderGallery()}
      
      {/* Lightbox */}
      {lightboxOpen && currentImage && (
        <ImageLightbox
          isOpen={lightboxOpen}
          onClose={closeLightbox}
          images={images.map(img => ({ src: img.url, alt: img.caption || 'Portfolio image' }))}
          currentIndex={currentImageIndex}
          onNext={handleNextImage}
          onPrevious={handlePreviousImage}
        />
      )}
    </div>
  );
};

export default PortfolioGallery;

// Export PortfolioGalleryMain for backward compatibility
export const PortfolioGalleryMain = PortfolioGallery;