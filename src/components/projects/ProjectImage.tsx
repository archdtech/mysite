import React, { useState, useEffect } from 'react';
import { cn } from "@/lib/utils";
import { 
  getImageMetadata, 
  getThumbnailUrl, 
  fixImageUrlWithFallback, 
  checkImageExists, 
  getReliableImageUrl,
  type ImageMetadata 
} from '@/utils/image-utils';

interface ProjectImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  preload?: boolean;
  useThumbnail?: boolean;
  fallback?: string;
  onLoad?: (metadata: ImageMetadata) => void;
}

export function ProjectImage({
  src,
  alt,
  className,
  preload = false,
  useThumbnail = false,
  fallback = '/placeholder.svg',
  onLoad,
  ...props
}: ProjectImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [metadata, setMetadata] = useState<ImageMetadata | null>(null);
  const [imageUrl, setImageUrl] = useState<string>(useThumbnail ? getThumbnailUrl(src) : src);

  // Apply consistent image URL fixing on mount
  useEffect(() => {
    const initializeImage = async () => {
      setIsLoading(true);
      setError(null);

      // Fix the image URL to ensure proper path resolution
      let processedUrl = useThumbnail ? getThumbnailUrl(src) : src;
      processedUrl = fixImageUrlWithFallback(processedUrl, fallback);

      try {
        // For more critical images, use the reliable image loading with fallbacks
        if (preload) {
          // Try thumbnail fallback if using original image
          const fallbacks = useThumbnail ? [] : [getThumbnailUrl(src)];
          const reliableUrl = await getReliableImageUrl(processedUrl, fallbacks, fallback);
          setImageUrl(reliableUrl);
        } else {
          setImageUrl(processedUrl);
        }
        
        // If preload is enabled, get image metadata
        if (preload) {
          const meta = await getImageMetadata(imageUrl);
          setMetadata(meta);
          onLoad?.(meta);
        }
        
        setIsLoading(false);
      } catch (err) {
        console.error('Failed to load image:', err);
        setError('Failed to load image');
        setImageUrl(fixImageUrlWithFallback(fallback));
        setIsLoading(false);
      }
    };

    initializeImage();
  }, [src, useThumbnail, preload, fallback, onLoad, imageUrl]);

  return (
    <div className={cn("relative overflow-hidden", className)}>
      {isLoading && (
        <div className="absolute inset-0 bg-muted animate-pulse" />
      )}
      
      {error ? (
        <div className="absolute inset-0 flex items-center justify-center bg-muted">
          <span className="text-sm text-muted-foreground">{error}</span>
        </div>
      ) : (
        <React.Fragment>
          <img
            src={fixImageUrlWithFallback(imageUrl)}
            alt={alt}
            className={cn(
              "w-full h-full object-cover transition-opacity duration-300",
              isLoading ? "opacity-0" : "opacity-100"
            )}
            onLoad={() => {
              if (!preload) {
                setIsLoading(false);
              }
            }}
            onError={(e) => {
              console.error(`Image failed to load: ${imageUrl}`);
              setError('Image failed to load');
              e.currentTarget.src = fixImageUrlWithFallback(fallback);
            }}
            {...props}
          />
        </React.Fragment>
      )}
    </div>
  );
}
