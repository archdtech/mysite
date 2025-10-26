/**
 * Utility functions for handling project images
 */

export interface ImageMetadata {
  width: number;
  height: number;
  aspectRatio: number;
}

// Base path for portfolio images in the public folder
export const PORTFOLIO_BASE = '/images/portfolio';
// Base path for project images in the public folder
export const PROJECT_BASE = '/content/projects/images';

// Cache for image existence checks to avoid redundant network requests
const imageExistenceCache: Record<string, boolean> = {};
// Cache for image metadata to avoid redundant calculations
const imageMetadataCache: Record<string, ImageMetadata> = {};
// Cache for reliable image URLs
const reliableImageUrlCache: Record<string, string> = {};

// Helper function to check if we're running on Replit
export const isReplit = (): boolean => {
  return typeof window !== 'undefined' && 
    (window.location.hostname.includes('replit') || 
     window.location.hostname.includes('.repl.co') ||
     window.location.hostname.includes('worf.replit.dev'));
};

// Get the correct base URL for assets based on environment
export const getAssetBaseUrl = (): string => {
  if (isReplit()) {
    // On Replit, we need to use the full origin
    return window.location.origin;
  }

  // For local development or other environments
  return '';
};

/**
 * Gets the correct image URL for the current environment
 * @param path The image path (should start with /)
 * @returns The full image URL
 */
export const getEnvironmentAwareImageUrl = (path: string): string => {
  // If the path is already a full URL, return it as is
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  
  // Otherwise, prepend the base URL if needed
  return `${getAssetBaseUrl()}${path}`;
};

/**
 * Constructs the URL for a project image
 */
export function getProjectImageUrl(filename: string): string {
  // If the filename is already a full path with project folder, return it as is
  if (filename.startsWith('/images/projects/')) {
    return filename;
  }
  
  // Special case for ultiro-thumb.jpg
  if (filename === 'ultiro-thumb.jpg') {
    return `/images/projects/ultiro/${filename}`;
  }
  
  // Check if the filename already contains a folder path
  if (filename.includes('/')) {
    // If it's a path like 'ultiro-thumb.jpg', it should be 'ultiro/ultiro-thumb.jpg'
    return `/images/projects/${filename}`;
  }
  
  // Extract the project name from the filename (assuming format: projectname-something.jpg)
  const projectName = filename.split('-')[0];
  
  // If we have a project name, use it as a subfolder
  if (projectName) {
    return `/images/projects/${projectName}/${filename}`;
  }
  
  // Fallback to the original behavior
  return `/images/projects/${filename}`;
}

/**
 * Gets the thumbnail version of an image URL
 * @param imageUrl Original image URL
 * @returns Thumbnail URL
 */
export function getThumbnailUrl(imageUrl: string): string {
  if (!imageUrl) return '/placeholder.svg';

  // If it's already a thumbnail, return as is
  if (imageUrl.includes('-thumb.')) {
    return imageUrl;
  }

  const parts = imageUrl.split('.');
  const ext = parts.pop();
  return `${parts.join('.')}-thumb.${ext}`;
}

/**
 * Fixes an image URL by ensuring it has the correct path and adding cache busting in development
 * @param url The URL to fix
 * @returns The fixed URL
 */
export function fixImageUrl(url: string): string {
  if (!url) return '/placeholder.svg';
  
  // If URL already starts with http or https, return as is
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  
  // If URL doesn't start with /, add it
  if (!url.startsWith('/')) {
    url = '/' + url;
  }
  
  // Add cache-busting parameter for development environments
  const cacheBuster = import.meta.env.DEV ? `?cb=${Date.now()}` : '';
  
  return `${url}${cacheBuster}`;
}

/**
 * Universal image URL fixer that works across projects and portfolio
 * @param url The image URL to fix
 * @param fallbackUrl Optional fallback URL if the image fails to load
 * @returns The fixed image URL
 */
export const fixImageUrlWithFallback = (url: string | undefined | null, fallbackUrl: string = '/placeholder.svg'): string => {
  // If the URL is undefined, null, or empty, return the fallback
  if (!url || url === 'undefined') {
    console.log(`Using fallback for invalid URL: ${url}`);
    return fallbackUrl;
  }

  // If it's already a full URL, return it or handle Replit proxying
  if (url.startsWith('http://') || url.startsWith('https://')) {
    // For external URLs in Replit, use local fallback images instead of trying to proxy
    if (isReplit()) {
      // Instead of proxying, use a local fallback image
      return fallbackUrl;
    }
    return url;
  }

  // Check if the URL starts with a slash, if not, add one
  const normalizedUrl = url.startsWith('/') ? url : `/${url}`;
  
  // For relative URLs, use the environment-aware function
  return getEnvironmentAwareImageUrl(normalizedUrl);
};

/**
 * Checks if an image exists by attempting to load it
 * @param url The URL of the image to check
 * @returns A promise that resolves to true if the image exists, false otherwise
 */
export function checkImageExists(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    if (!url) {
      resolve(false);
      return;
    }

    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

/**
 * Validates a batch of image URLs and returns only those that exist
 * @param urls Array of image URLs to validate
 * @returns Promise resolving to an array of valid image URLs
 */
export async function validateImageUrls(urls: string[]): Promise<string[]> {
  if (!urls || urls.length === 0) return [];
  
  console.log(`Validating ${urls.length} image URLs...`);
  
  const validationPromises = urls.map(async (url) => {
    const exists = await checkImageExists(fixImageUrl(url));
    return { url, exists };
  });
  
  const results = await Promise.all(validationPromises);
  const validUrls = results.filter(result => result.exists).map(result => result.url);
  
  console.log(`Found ${validUrls.length} valid images out of ${urls.length}`);
  
  return validUrls;
}

/**
 * Gets a reliable image URL that is guaranteed to load, with fallback to placeholder
 * @param url Original image URL
 * @returns Promise that resolves to a reliable image URL
 */
export async function getReliableImageUrl(url: string): Promise<string> {
  if (!url) return '/placeholder.svg';
  
  try {
    // Check if the image exists
    const exists = await checkImageExists(url);
    
    if (exists) {
      return url;
    } else {
      // If the image doesn't exist, try to fix common path issues
      
      // For project images, try different folder structures
      if (url.includes('/projects/')) {
        // Extract the project name and filename
        const parts = url.split('/');
        const filename = parts.pop() || '';
        const folderName = parts.pop() || '';
        
        // Try these alternative paths
        const alternativePaths = [
          // Move up one level (no subfolder)
          [...parts, filename].join('/'),
          
          // Try with project name as prefix
          [...parts, `${folderName}-${filename}`].join('/'),
          
          // Try with projects as prefix
          `/images/projects-${filename}`,
          
          // Try in portfolio folder
          `/images/portfolio/${folderName}/${filename}`,
          
          // Try in root images folder
          `/images/${filename}`
        ];
        
        // Try each alternative path
        for (const altPath of alternativePaths) {
          const altExists = await checkImageExists(altPath);
          if (altExists) {
            console.log(`[INFO] Found alternative path for ${url}: ${altPath}`);
            return altPath;
          }
        }
      }
      
      // For portfolio images, try different folder structures
      if (url.includes('/portfolio/')) {
        // Extract the folder name and filename
        const parts = url.split('/');
        const filename = parts.pop() || '';
        const folderName = parts.pop() || '';
        
        // Try these alternative paths
        const alternativePaths = [
          // Try a different file in the same folder (thumbnail.jpg is common)
          [...parts, folderName, 'thumbnail.jpg'].join('/'),
          
          // Try first image in the folder mapping if available
          getFirstImageInFolder(folderName),
          
          // Try in root images folder
          `/images/${filename}`
        ];
        
        // Try each alternative path
        for (const altPath of alternativePaths) {
          if (!altPath) continue;
          
          const altExists = await checkImageExists(altPath);
          if (altExists) {
            console.log(`[INFO] Found alternative path for ${url}: ${altPath}`);
            return altPath;
          }
        }
      }
      
      // Return a placeholder if all attempts fail
      console.warn(`[WARN] Using placeholder for failed image: ${url}`);
      return '/placeholder.svg';
    }
  } catch (error) {
    console.error(`[ERROR] Error checking image: ${url}`, error);
    return '/placeholder.svg';
  }
}

/**
 * Gets the first available image for a portfolio folder
 * @param folderName Name of the portfolio folder
 * @returns URL of the first image, or null if none found
 */
function getFirstImageInFolder(folderName: string): string | null {
  // Known images for each folder (for reliable loading)
  const folderImageMap: Record<string, string[]> = {
    'web-design': [
      '0a3d3c3b9c3f3a3c3d3c3b9c3f3a3c.jpg',
      '1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o.jpg'
    ],
    'branding': [
      '6a7b8c9d0e1f2g3h4i5j6k7l8m9n0o.jpg',
      '7a8b9c0d1e2f3g4h5i6j7k8l9m0n1o.jpg'
    ],
    'illustrations': [
      'ca0b1c2d3e4f5g6h7i8j9k0l1m2n3o.jpg',
      'da0b1c2d3e4f5g6h7i8j9k0l1m2n3o.jpg'
    ],
    'photography': [
      'ca0b1c2d3e4f5g6h7i8j9k0l1m2n3o.jpg',
      'da0b1c2d3e4f5g6h7i8j9k0l1m2n3o.jpg'
    ],
    'ui-ux': [
      'ca0b1c2d3e4f5g6h7i8j9k0l1m2n3o.jpg',
      'da0b1c2d3e4f5g6h7i8j9k0l1m2n3o.jpg'
    ],
    'webdev': [
      '53f8ccadfde0457c6e1a3f97ee3e30fd.jpg',
      '663d3550a448f2d5d25bd0a18586d82f.jpg'
    ],
    'test1': [
      '2213366242aac3583e07a69756ff85b9.jpg',
      '479003a91f7993ecfeff43fcaa4cf110.jpg'
    ]
  };
  
  // If we have a mapping for this folder, use the first image
  if (folderImageMap[folderName] && folderImageMap[folderName].length > 0) {
    const firstImage = folderImageMap[folderName][0];
    return `/images/portfolio/${folderName}/${firstImage}`;
  }
  
  return null;
}

/**
 * Preloads an image and returns its metadata
 */
export function getImageMetadata(url: string): Promise<ImageMetadata> {
  // Check cache first
  const fixedUrl = fixImageUrl(url);
  if (imageMetadataCache[fixedUrl]) {
    return Promise.resolve(imageMetadataCache[fixedUrl]);
  }

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const metadata = {
        width: img.width,
        height: img.height,
        aspectRatio: img.width / img.height,
      };

      // Cache the result
      imageMetadataCache[fixedUrl] = metadata;
      resolve(metadata);
    };
    img.onerror = reject;
    img.src = fixedUrl;

    // Set a timeout to avoid hanging
    setTimeout(() => {
      if (!img.complete) {
        const defaultMetadata = {
          width: 800,
          height: 600,
          aspectRatio: 4/3,
        };
        imageMetadataCache[fixedUrl] = defaultMetadata;
        resolve(defaultMetadata);
      }
    }, 3000);
  });
}

/**
 * Preloads a list of images and reports success/failure
 * @param imagePaths Array of image paths to preload
 * @returns Promise that resolves when all images have been attempted to load
 */
export const preloadImages = (imagePaths: string[]): Promise<void[]> => {
  // Limit the number of concurrent image loads to avoid overwhelming the browser
  const MAX_CONCURRENT = 5;
  const chunks = [];

  // Split the image paths into chunks
  for (let i = 0; i < imagePaths.length; i += MAX_CONCURRENT) {
    chunks.push(imagePaths.slice(i, i + MAX_CONCURRENT));
  }

  // Process each chunk sequentially
  return chunks.reduce(
    (promise, chunk) => 
      promise.then(() => Promise.all(
        chunk.map((path) => {
          return new Promise<void>((resolve) => {
            const img = new Image();
            img.onload = () => {
              console.log(`Image successfully preloaded: ${path}`);
              resolve();
            };
            img.onerror = () => {
              console.warn(`Failed to preload image: ${path}`);
              resolve(); // Resolve anyway to continue with other images
            };
            img.src = fixImageUrl(path);

            // Set a timeout to avoid hanging
            setTimeout(() => {
              if (!img.complete) {
                console.warn(`Timeout preloading image: ${path}`);
                resolve();
              }
            }, 3000);
          });
        })
      )),
    Promise.resolve([])
  );
};

/**
 * A component prop interface for images with fallback support
 */
export interface ImageWithFallbackProps {
  src: string;
  alt: string;
  fallbackSrc?: string;
  className?: string;
  style?: React.CSSProperties;
}