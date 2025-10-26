// Portfolio cache management
// This file contains utilities for caching portfolio data

import { PortfolioImage } from './types';

// Cache for portfolio folders and thumbnails
let portfolioFoldersCache: string[] = [];
let portfolioImagesCache: Record<string, PortfolioImage[]> = {};
let portfolioThumbnailsCache: Record<string, string[]> = {};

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
 * Clears a specific folder cache
 * @param folderName The folder to clear from cache
 */
export function clearFolderCache(folderName: string): void {
  delete portfolioImagesCache[folderName];
  delete portfolioThumbnailsCache[folderName];
  console.log(`Cache cleared for folder: ${folderName}`);
}

/**
 * Clears the portfolio cache to force a refresh on next fetch
 */
export function clearPortfolioCache(): void {
  resetPortfolioCache();
  console.log('Portfolio cache cleared. Data will be refreshed on next request.');
}

/**
 * Gets cached folders
 * @returns Cached folders or empty array
 */
export function getCachedFolders(): string[] {
  return portfolioFoldersCache;
}

/**
 * Sets the folders cache
 * @param folders Array of folder names
 */
export function setCachedFolders(folders: string[]): void {
  portfolioFoldersCache = folders;
}

/**
 * Gets cached images for a folder
 * @param folderName The folder name
 * @returns Cached images or undefined
 */
export function getCachedImages(folderName: string): PortfolioImage[] | undefined {
  return portfolioImagesCache[folderName];
}

/**
 * Sets cached images for a folder
 * @param folderName The folder name
 * @param images Array of portfolio images
 */
export function setCachedImages(folderName: string, images: PortfolioImage[]): void {
  portfolioImagesCache[folderName] = images;
}

/**
 * Gets cached thumbnails for a folder
 * @param folderName The folder name
 * @returns Cached thumbnails or undefined
 */
export function getCachedThumbnails(folderName: string): string[] | undefined {
  return portfolioThumbnailsCache[folderName];
}

/**
 * Sets cached thumbnails for a folder
 * @param folderName The folder name
 * @param thumbnails Array of thumbnail URLs
 */
export function setCachedThumbnails(folderName: string, thumbnails: string[]): void {
  portfolioThumbnailsCache[folderName] = thumbnails;
}

// Initialize the cache on module load
resetPortfolioCache();
