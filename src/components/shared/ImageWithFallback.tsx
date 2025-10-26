// @ts-nocheck
import * as React from 'react';
import { cn } from "@/lib/utils";
import { 
  fixImageUrl, 
  checkImageExists, 
  getReliableImageUrl, 
  getThumbnailUrl,
  type ImageMetadata,
  getImageMetadata 
} from '@/utils/image-utils';

// Define the props interface
export interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackSrc?: string;
  useThumbnail?: boolean;
  preload?: boolean;
  aspectRatio?: string; // e.g. "16/9", "4/3", "1/1"
  objectFit?: 'cover' | 'contain' | 'fill';
  onLoad?: (metadata: ImageMetadata) => void;
  style?: any; // Use any for style to avoid TypeScript issues
  [key: string]: any; // Allow any other props that might be passed
}

/**
 * A shared image component with robust error handling and fallbacks
 * Works consistently for both projects and portfolio sections
 */
export function ImageWithFallback({
  src,
  alt,
  fallbackSrc = '/placeholder.svg',
  useThumbnail = false,
  preload = false,
  aspectRatio,
  objectFit = 'cover',
  className,
  onLoad,
  style,
  ...props
}: ImageWithFallbackProps) {
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [imageUrl, setImageUrl] = React.useState<string>('');
  const [metadata, setMetadata] = React.useState<ImageMetadata | null>(null);

  // Process the image URL on mount or when dependencies change
  React.useEffect(() => {
    const initializeImage = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // Step 1: Determine initial URL based on thumbnail preference
        let initialUrl = useThumbnail ? getThumbnailUrl(src) : src;
        initialUrl = fixImageUrl(initialUrl, fallbackSrc);
        
        // Step 2: Get a reliable URL that's guaranteed to load
        const reliableUrl = await getReliableImageUrl(initialUrl);
        setImageUrl(reliableUrl);
        
        // Step 3: Get image metadata if preloading
        if (preload && reliableUrl && !reliableUrl.includes('placeholder')) {
          try {
            const meta = await getImageMetadata(reliableUrl);
            setMetadata(meta);
            onLoad?.(meta);
          } catch (metaErr) {
            console.warn(`Could not get metadata for image: ${reliableUrl}`, metaErr);
          }
        }
        
        setIsLoading(false);
      } catch (err) {
        console.error('Failed to initialize image:', err);
        setError('Failed to load image');
        setImageUrl(fixImageUrl(fallbackSrc));
        setIsLoading(false);
      }
    };

    initializeImage();
  }, [src, useThumbnail, preload, fallbackSrc, onLoad]);

  // Calculate the aspect ratio style if provided
  const aspectRatioStyle: React.CSSProperties = {};
  if (aspectRatio) {
    aspectRatioStyle.aspectRatio = aspectRatio;
  }

  // Combine the aspect ratio style with any passed style prop
  const combinedStyle = {
    ...aspectRatioStyle,
    ...style,
    objectFit: objectFit as any
  };

  return (
    <img
      src={imageUrl || fallbackSrc}
      alt={alt}
      className={cn(
        "transition-opacity duration-300",
        isLoading ? "opacity-0" : "opacity-100",
        isLoading ? "bg-muted" : "",
        className
      )}
      style={combinedStyle}
      {...props}
    />
  );
}

// Add default export for backward compatibility
export default ImageWithFallback;
