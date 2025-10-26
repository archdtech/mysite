/**
 * Main entry point for portfolio modules
 * Re-exports all functionality for easy importing
 */

// Re-export all types
export * from './types';

// Re-export image mapping functionality
export { folderImageMap } from './image-maps';

// Re-export caption generators
export {
  getArtCaption,
  getExhibitionSketchesCaption,
  getCitysoulCaption,
  getOrnamoderCaption,
  getBeautyflowCaption,
  getCountrysideCaption,
  getSpaceExploCaption,
  getWebdevCaption,
  createNumberedCaptionGenerator,
  getCaptionGenerator
} from './caption-generators';

// Re-export folder configuration
export {
  formatFolderName,
  getFolderDisplayName,
  folderDisplayNames
} from './folder-config';

// Re-export image discovery functionality
export {
  getImagesForFolder,
  getAllFolderNames
} from './image-discovery';

// Re-export caching functionality
export {
  resetPortfolioCache,
  clearPortfolioCache,
  getCachedFolders,
  setCachedFolders,
  getCachedThumbnails,
  setCachedThumbnails,
  getCachedImages,
  setCachedImages
} from './cache';
