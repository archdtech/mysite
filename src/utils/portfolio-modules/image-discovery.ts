/**
 * Module for discovering portfolio images
 * Uses Vite's import.meta.glob feature to scan for images at build time
 */

// Import from the local image-maps.ts file
import { folderImageMap } from './image-maps';

// This captures all images in the portfolio directory using a static pattern
// as required by Vite's import.meta.glob
const ALL_PORTFOLIO_IMAGES = import.meta.glob('/images/portfolio/**/*', { eager: true });

/**
 * Gets all image filenames for a specific portfolio folder
 * @param folderName The portfolio folder to get images for
 * @returns Array of image filenames in the folder
 */
export function getImagesForFolder(folderName: string): string[] {
  console.log(`Looking for images in folder: ${folderName}`);
  
  // First check if we have manually configured images
  const manualImages = folderImageMap[folderName] || [];
  
  // The path prefix for this folder
  const folderPathPrefix = `/images/portfolio/${folderName}/`;
  
  console.log(`Searching with prefix: ${folderPathPrefix}`);
  
  // Filter all discovered images to just this folder
  const discoveredImages = Object.keys(ALL_PORTFOLIO_IMAGES)
    .filter(path => path.startsWith(folderPathPrefix))
    .map(path => {
      // Extract just the filename from the full path
      return path.substring(folderPathPrefix.length);
    })
    .filter(filename => {
      // Only keep files with image extensions
      const lowerFilename = filename.toLowerCase();
      return (
        lowerFilename.endsWith('.jpg') || 
        lowerFilename.endsWith('.jpeg') || 
        lowerFilename.endsWith('.png') || 
        lowerFilename.endsWith('.gif') || 
        lowerFilename.endsWith('.webp')
      );
    });
  
  console.log(`Discovered ${discoveredImages.length} images for ${folderName}`);
  
  // If we have manual images, use those as the baseline
  // then add any discovered images that aren't in the manual list
  if (manualImages.length > 0) {
    // Create a Set of existing images for quick lookup
    const manualImageSet = new Set(manualImages);
    
    // Add any discovered images that aren't already in the manual list
    discoveredImages.forEach(image => {
      if (!manualImageSet.has(image)) {
        manualImages.push(image);
      }
    });
    
    console.log(`Final image count for ${folderName}: ${manualImages.length}`);
    return manualImages;
  }
  
  // If no manual images, just return the discovered ones
  return discoveredImages;
}

/**
 * Gets all available portfolio folder names
 * @returns Array of folder names
 */
export function getAllFolderNames(): string[] {
  console.log('Discovering all portfolio folders...');
  
  // Get all unique folder names from paths
  const folderSet = new Set<string>();
  
  // Add all manually configured folders first
  Object.keys(folderImageMap).forEach(folder => {
    console.log(`Added manual folder: ${folder}`);
    folderSet.add(folder);
  });
  
  // Add any additional folders found in the portfolio directory
  Object.keys(ALL_PORTFOLIO_IMAGES).forEach(path => {
    const match = path.match(/\/images\/portfolio\/([^\/]+)\//);
    if (match && match[1]) {
      console.log(`Found folder in filesystem: ${match[1]}`);
      folderSet.add(match[1]);
    }
  });
  
  // Make sure we explicitly include these important folders
  // that might be missed if they don't have any images
  const criticalFolders = [
    'exhibition_sketches',
    'citysoul',
    'Ornamoder',
    'beautyflow',
    'cside',
    'spaceexplo',
    'patterns',
    'perfumeDesigns'
  ];
  
  criticalFolders.forEach(folder => folderSet.add(folder));
  
  // Convert the Set to an array
  const folders = Array.from(folderSet);
  console.log(`Discovered ${folders.length} portfolio folders`);
  console.log('Folders:', folders);
  
  return folders;
}
