/**
 * Caching functionality for portfolio data
 */

import { PortfolioImage } from './types';

// Cache for portfolio folders and thumbnails
let portfolioFoldersCache: string[] = [];
let portfolioThumbnailsCache: Record<string, string[]> = {};
let portfolioImagesCache: Record<string, PortfolioImage[]> = {};

/**
 * Resets all portfolio caches
 */
export function resetPortfolioCache(): void {
  portfolioFoldersCache = [];
  portfolioImagesCache = {};
  portfolioThumbnailsCache = {};
  console.log('Portfolio cache has been reset');
}

/**
 * Gets cached folders
 */
export function getCachedFolders(): string[] {
  // Filter out any removed folders that might still be in cache
  return portfolioFoldersCache.filter(folder => 
    folder !== 'branding' && folder !== 'photography'
  );
}

/**
 * Sets the folders cache
 */
export function setCachedFolders(folders: string[]): void {
  // Make sure we're not caching removed folders
  portfolioFoldersCache = folders.filter(folder => 
    folder !== 'branding' && folder !== 'photography'
  );
}

/**
 * Gets cached thumbnails for a folder
 */
export function getCachedThumbnails(folder: string): string[] | undefined {
  // Don't return thumbnails for removed folders
  if (folder === 'branding' || folder === 'photography') {
    return undefined;
  }
  return portfolioThumbnailsCache[folder];
}

/**
 * Sets cached thumbnails for a folder
 */
export function setCachedThumbnails(folder: string, thumbnails: string[]): void {
  // Don't cache thumbnails for removed folders
  if (folder !== 'branding' && folder !== 'photography') {
    portfolioThumbnailsCache[folder] = thumbnails;
  }
}

/**
 * Gets cached images for a folder
 */
export function getCachedImages(folder: string): PortfolioImage[] | undefined {
  // Don't return images for removed folders
  if (folder === 'branding' || folder === 'photography') {
    return undefined;
  }
  return portfolioImagesCache[folder];
}

/**
 * Sets cached images for a folder
 */
export function setCachedImages(folder: string, images: PortfolioImage[]): void {
  // Don't cache images for removed folders
  if (folder !== 'branding' && folder !== 'photography') {
    portfolioImagesCache[folder] = images;
  }
}

/**
 * Clears the portfolio cache to force a refresh on next fetch
 */
export function clearPortfolioCache(): void {
  resetPortfolioCache();
  console.log('Portfolio cache cleared. Data will be refreshed on next request.');
}

// Initialize cache
resetPortfolioCache();
