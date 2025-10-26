import { 
  fixImageUrl, 
  isReplit, 
  PORTFOLIO_BASE, 
  checkImageExists, 
  getReliableImageUrl,
  getAssetBaseUrl,
  getEnvironmentAwareImageUrl
} from './image-utils';

// Import from the new portfolio modules
import {
  // Types
  PortfolioImage,
  
  // Image discovery
  getImagesForFolder,
  getAllFolderNames,
  
  // Caption generators
  getCaptionGenerator,
  getArtCaption,
  getExhibitionSketchesCaption,
  getCitysoulCaption,
  getOrnamoderCaption,
  getBeautyflowCaption,
  getCountrysideCaption,
  getSpaceExploCaption,
  getWebdevCaption,
  createNumberedCaptionGenerator,
  
  // Folder configuration
  formatFolderName,
  getFolderDisplayName,
  folderDisplayNames,
  
  // Original image map as fallback
  folderImageMap,
  
  // Caching
  resetPortfolioCache,
  clearPortfolioCache,
  getCachedFolders,
  setCachedFolders,
  getCachedThumbnails,
  setCachedThumbnails,
  getCachedImages,
  setCachedImages
} from './portfolio-modules';

// Re-export these for backward compatibility
export {
  folderImageMap,
  resetPortfolioCache,
  clearPortfolioCache,
  getArtCaption,
  getExhibitionSketchesCaption,
  getCitysoulCaption,
  getOrnamoderCaption,
  getBeautyflowCaption,
  getCountrysideCaption,
  getSpaceExploCaption,
  formatFolderName,
  getFolderDisplayName
};

// Re-export types properly
export type { PortfolioImage };

// Re-export these functions for components that import from portfolio-utils
export { fixImageUrl, checkImageExists, getReliableImageUrl, getAssetBaseUrl, isReplit };

// Add debug logging to help diagnose image loading issues
export function verifyPortfolioImages(): void {
  console.log('Verifying portfolio images...');
  
  // Get all folder names
  const folders = getAllFolderNames();
  
  // Check each folder and its images
  folders.forEach((folder) => {
    const images = getImagesForFolder(folder);
    console.log(`Folder: ${folder} has ${images.length} images configured`);
    
    // Verify each image in the folder
    images.forEach(image => {
      const path = `/images/portfolio/${folder}/${image}`;
      const img = new Image();
      
      img.onload = () => {
        console.log(`✓ Image verified: ${path}`);
      };
      
      img.onerror = () => {
        console.error(`✗ Image failed to load: ${path}`);
      };
      
      // Use getEnvironmentAwareImageUrl to avoid Promise issues
      img.src = getEnvironmentAwareImageUrl(path);
    });
  });
}

// Call verification on module load
verifyPortfolioImages();

/**
 * Gets a list of available portfolio folders
 * Dynamically scans the directory structure to find all portfolio folders
 */
export function getPortfolioFolders(): string[] {
  // Check if we have cached folders
  const cachedFolders = getCachedFolders();
  if (cachedFolders.length > 0) {
    return cachedFolders;
  }

  // Use the new discovery mechanism to get all folder names
  const folders = getAllFolderNames();
  
  // Log the detected folders for debugging
  console.log('Detected portfolio folders:', folders);
  
  // If we found folders, cache and return them
  if (folders.length > 0) {
    setCachedFolders(folders);
    return folders;
  }
  
  // Fallback to default folders if discovery fails
  // This should match what's in folder-config.ts
  const defaultFolders = [
    'exhibition_sketches', 'citysoul', 'Ornamoder', 
    'beautyflow', 'cside', 'spaceexplo', 'patterns', 'perfumeDesigns'
  ];
  
  setCachedFolders(defaultFolders);
  return defaultFolders;
}

/**
 * Gets thumbnails for a specific portfolio folder
 * Uses a reliable approach that only loads known images
 */
export function getPortfolioThumbnails(folder: string): string[] {
  console.log(`Getting thumbnails for folder: ${folder}`);
  
  // Check if we have cached thumbnails
  const cachedThumbnails = getCachedThumbnails(folder);
  if (cachedThumbnails && cachedThumbnails.length > 0) {
    return cachedThumbnails;
  }
  
  // Get all images for this folder using the discovery mechanism
  const folderImages = getImagesForFolder(folder);
  
  if (folderImages.length === 0) {
    console.warn(`No images found for folder: ${folder}`);
    return [];
  }
  
  // Map the known images to their full paths
  const thumbnails = folderImages.map(image => {
    const path = `/images/portfolio/${folder}/${image}`;
    console.log(`Adding thumbnail: ${path}`);
    return path;
  });
  
  // Cache the thumbnails
  setCachedThumbnails(folder, thumbnails);
  
  return thumbnails;
}

/**
 * Gets all images for a portfolio folder
 * Uses auto-discovery to load all available images
 */
export function getPortfolioImages(folderName: string): PortfolioImage[] {
  console.log(`Getting images for folder: ${folderName}`);
  
  // Check if we have cached images for this folder
  const cachedImages = getCachedImages(folderName);
  if (cachedImages && cachedImages.length > 0) {
    console.log(`Using cached images for ${folderName}`);
    return cachedImages;
  }
  
  // Get all images for this folder using the discovery mechanism
  const folderImages = getImagesForFolder(folderName);
  
  if (folderImages.length === 0) {
    console.warn(`No images found for folder: ${folderName}`);
    return [];
  }
  
  // Get the appropriate caption generator for this folder
  const captionGenerator = getCaptionGenerator(folderName);
  
  // Generate image objects for each discovered file
  const images = folderImages.map(filename => {
    const url = `/images/portfolio/${folderName}/${filename}`;
    const caption = captionGenerator(filename);
    
    return {
      url,
      caption,
      width: 800, // Default width
      height: 600 // Default height
    };
  });
  
  // Cache the result
  setCachedImages(folderName, [...images]);
  
  console.log(`Generated ${images.length} image objects for ${folderName}`);
  return images;
}

/**
 * Helper function to add a new gallery
 * @param folderName The folder name
 * @param displayName Custom display name (optional)
 */
export function addNewGallery(folderName: string, displayName?: string): void {
  // The folder will be automatically discovered by getImagesForFolder
  // Just need to add the display name if provided
  if (displayName) {
    // This approach depends on the implementation of formatFolderName
    // It's a bit hacky but keeps backward compatibility
    (folderDisplayNames as any)[folderName] = displayName;
  }
  
  // Clear the cache to ensure the new gallery is discovered
  clearPortfolioCache();
  
  console.log(`Added new gallery: ${folderName}`);
}