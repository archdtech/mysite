// Portfolio module main entry point
// This file re-exports all portfolio utilities and provides the main functionality

import { 
  getEnvironmentAwareImageUrl,
  fixImageUrl, 
  isReplit, 
  PORTFOLIO_BASE, 
  checkImageExists, 
  getReliableImageUrl,
  getAssetBaseUrl
} from '../image-utils';

import { PortfolioImage } from './types';
import { folderImageMap, getFolderImages, getConfiguredFolders } from './image-maps';
import { getCaptionGenerator } from './caption-generators';
import { formatFolderName, getFolderDisplayName } from './folder-config';
import {
  resetPortfolioCache,
  clearPortfolioCache,
  getCachedFolders,
  setCachedFolders,
  getCachedImages,
  setCachedImages,
  getCachedThumbnails, 
  setCachedThumbnails
} from './cache';

// Re-export from this module for backward compatibility
export {
  folderImageMap,
  resetPortfolioCache,
  clearPortfolioCache,
  formatFolderName,
  getFolderDisplayName,
  PortfolioImage
};

// Re-export these functions from image-utils for components that import from portfolio-utils
export { fixImageUrl, checkImageExists, getReliableImageUrl, getAssetBaseUrl, isReplit };

/**
 * Verifies portfolio images and logs the results
 */
export function verifyPortfolioImages(): void {
  console.log('Verifying portfolio images...');
  
  // Check each folder and its images
  Object.entries(folderImageMap).forEach(([folder, images]) => {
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

/**
 * Gets a list of available portfolio folders
 * @returns Array of folder names
 */
export function getPortfolioFolders(): string[] {
  // Check if we have cached folders
  const cachedFolders = getCachedFolders();
  if (cachedFolders.length > 0) {
    return cachedFolders;
  }

  // Get configured folders from the image maps
  const configuredFolders = getConfiguredFolders();
  
  // If we have configured folders, use them
  if (configuredFolders.length > 0) {
    setCachedFolders(configuredFolders);
    console.log(`Using configured folders: ${configuredFolders.join(', ')}`);
    return configuredFolders;
  }
  
  // Fallback to default folders that we know exist
  const defaultFolders = [
    'branding',
    'photography',
    'exhibition_sketches',
    'citysoul',
    'Ornamoder',
    'beautyflow',
    'cside',
    'countryside',
    'spaceexplo'
  ];
  
  setCachedFolders(defaultFolders);
  console.log(`Using default folders: ${defaultFolders.join(', ')}`);
  return defaultFolders;
}

/**
 * Gets thumbnails for a specific portfolio folder
 * @param folder The folder name to get thumbnails for
 * @returns Array of thumbnail URLs
 */
export function getPortfolioThumbnails(folder: string): string[] {
  // Check if we have cached thumbnails
  const cachedThumbnails = getCachedThumbnails(folder);
  if (cachedThumbnails) {
    return cachedThumbnails;
  }
  
  try {
    // Get the image filenames for this folder from our reliable map
    const imageFiles = getFolderImages(folder);
    
    if (!imageFiles || imageFiles.length === 0) {
      console.warn(`No images configured for folder: ${folder}`);
      return [];
    }
    
    // Get the first image as the thumbnail
    const thumbnailFile = imageFiles[0];
    const thumbnailUrl = getEnvironmentAwareImageUrl(`/images/portfolio/${folder}/${thumbnailFile}`);
    
    const thumbnails = [thumbnailUrl];
    
    // Cache the result
    setCachedThumbnails(folder, thumbnails);
    
    return thumbnails;
  } catch (error) {
    console.error(`Error getting thumbnails for folder ${folder}:`, error);
    return [];
  }
}

/**
 * Gets all images for a portfolio folder
 * @param folderName The folder name
 * @returns Array of portfolio images with URLs and captions
 */
export function getPortfolioImages(folderName: string): PortfolioImage[] {
  // Check if we have cached images
  const cachedImages = getCachedImages(folderName);
  if (cachedImages) {
    return cachedImages;
  }
  
  try {
    // Get the image filenames for this folder from our reliable map
    const imageFiles = getFolderImages(folderName);
    
    if (!imageFiles || imageFiles.length === 0) {
      console.warn(`No images configured for folder: ${folderName}`);
      return [];
    }
    
    // Get the caption generator for this folder
    const captionGenerator = getCaptionGenerator(folderName);
    
    // Create portfolio images
    const images = imageFiles.map(file => {
      const imageUrl = getEnvironmentAwareImageUrl(`/images/portfolio/${folderName}/${file}`);
      
      // Generate caption based on the folder and filename
      let caption = captionGenerator(file);
      
      return {
        url: imageUrl,
        caption
      };
    });
    
    // Cache the result
    setCachedImages(folderName, images);
    
    return images;
  } catch (error) {
    console.error(`Error getting images for folder ${folderName}:`, error);
    return [];
  }
}

// Call verification on module load (if needed for debugging)
// verifyPortfolioImages();
