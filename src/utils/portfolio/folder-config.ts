// Portfolio folder configuration
// This file contains the folder configuration and name formatting utilities

import { FolderCaptionGenerator, PortfolioFolder } from './types';
import { getCaptionGenerator } from './caption-generators';

/**
 * Map of folder IDs to their human-friendly display names
 */
export const folderDisplayNames: Record<string, string> = {
  'branding': 'Brand Identity Design',
  'photography': 'Photography',
  'exhibition_sketches': 'Exhibition Sketches',
  'citysoul': 'City Soul',
  'Ornamoder': 'Ornamental Modernism',
  'beautyflow': 'Beauty Flow',
  'cside': 'Countryside',
  'spaceexplo': 'Space Exploration'
};

/**
 * Gets the display name for a portfolio folder
 * @param folderName The folder name to format
 * @returns The formatted folder name
 */
export function formatFolderName(folderName: string): string {
  // Return custom display name if available
  if (folderDisplayNames[folderName]) {
    return folderDisplayNames[folderName];
  }
  
  // Otherwise, format the folder name by capitalizing and replacing hyphens
  if (folderName.includes('-')) {
    // Split by dash and capitalize each part
    return folderName
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
  
  // For regular folder names, just capitalize the first letter
  return folderName.charAt(0).toUpperCase() + folderName.slice(1);
}

// For backward compatibility
export const getFolderDisplayName = formatFolderName;

/**
 * Get the available portfolio folders
 * Returns a list of folder objects with name, displayName, and caption generator
 */
export function getPortfolioFolders(): PortfolioFolder[] {
  const folderNames = [
    'branding',
    'photography',
    'exhibition_sketches',
    'citysoul',
    'Ornamoder',
    'beautyflow',
    'cside',
    'spaceexplo'
  ];
  
  return folderNames.map(name => ({
    id: name,
    displayName: formatFolderName(name),
    captionGenerator: getCaptionGenerator(name)
  }));
}
