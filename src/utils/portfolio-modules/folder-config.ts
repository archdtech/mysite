/**
 * Configuration for portfolio folders
 * Contains display names and folder configuration
 */

/**
 * Map of folder IDs to their human-friendly display names
 */
export const folderDisplayNames: Record<string, string> = {
  'exhibition_sketches': 'Exhibition Sketches',
  'citysoul': 'City Soul',
  'Ornamoder': 'Ornamental Modernism',
  'beautyflow': 'Beauty Flow',
  'cside': 'Countryside',
  'spaceexplo': 'Space Exploration',
  'patterns': 'Pattern Designs',
  'perfumeDesigns': 'Perfume Bottle Designs'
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
  return folderName
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// For backward compatibility
export const getFolderDisplayName = formatFolderName;
