/**
 * Caption generators for portfolio images
 * Each function generates appropriate captions for images in specific folders
 */

import { CaptionGenerator } from './types';

/**
 * Caption generator for Art folder
 */
export function getArtCaption(filename: string): string {
  // For AI-generated images with simplified names
  if (filename.includes('ai-design-1')) {
    return 'AI-Generated Innovation Design (Square Format)';
  } else if (filename.includes('ai-design-2')) {
    return 'AI-Generated Professional Design (Widescreen)';
  } else if (filename.includes('ai-design-3')) {
    return 'AI-Generated Creative Concept (Widescreen)';
  } else if (filename.includes('ai-design-4')) {
    return 'AI-Generated Visual Innovation (Widescreen)';
  }
  
  // Default caption
  return 'Art Project';
}

/**
 * Caption generator for Exhibition Sketches folder
 */
export function getExhibitionSketchesCaption(filename: string): string {
  // Extract number from exhibition_stand_design (X).png
  const match = filename.match(/exhibition_stand_design \((\d+)\)\.png/);
  if (match && match[1]) {
    const designNumber = match[1];
    return `Exhibition Stand Design Concept ${designNumber}`;
  }
  
  return 'Exhibition Stand Sketch';
}

/**
 * Caption generator for Citysoul folder
 */
export function getCitysoulCaption(filename: string): string {
  // Extract number from citysoul (X).png or citysoul (X).jpeg
  const match = filename.match(/citysoul \((\d+)\)\.(png|jpeg)/);
  if (match && match[1]) {
    const imageNumber = match[1];
    const format = match[2].toUpperCase();
    return `City Soul Urban Exploration ${imageNumber} (${format})`;
  }
  
  return 'City Soul Urban Exploration';
}

/**
 * Caption generator for Ornamoder folder
 */
export function getOrnamoderCaption(filename: string): string {
  // Extract number from Ornamental_Modernism (X).png
  const match = filename.match(/Ornamental_Modernism \((\d+)\)\.png/);
  if (match && match[1]) {
    const imageNumber = match[1];
    return `Ornamental Modernism Design ${imageNumber}`;
  }
  
  return 'Ornamental Modernism Design';
}

/**
 * Caption generator for Beautyflow folder
 */
export function getBeautyflowCaption(filename: string): string {
  // Extract number from beautyflow (X).png
  const match = filename.match(/beautyflow \((\d+)\)\.png/);
  if (match && match[1]) {
    const imageNumber = match[1];
    return `Beauty Flow Design Study ${imageNumber}`;
  }
  
  return 'Beauty Flow Design Study';
}

/**
 * Caption generator for Countryside folder
 */
export function getCountrysideCaption(filename: string): string {
  // Extract number from countryside (X).png
  const match = filename.match(/countryside \((\d+)\)\.png/);
  if (match && match[1]) {
    const imageNumber = match[1];
    return `Countryside Landscape Study ${imageNumber}`;
  }
  
  return 'Countryside Landscape Study';
}

/**
 * Caption generator for Space Exploration folder
 */
export function getSpaceExploCaption(filename: string): string {
  // Extract number from interior_space (X).png
  const match = filename.match(/interior_space \((\d+)\)\.png/);
  if (match && match[1]) {
    const imageNumber = match[1];
    return `Space Interior Exploration ${imageNumber}`;
  }
  
  return 'Space Interior Exploration';
}

/**
 * Caption generator for Patterns folder
 */
export function getPatternsCaption(filename: string): string {
  // Extract number from patterns (X).png
  const match = filename.match(/patterns \((\d+)\)\.png/);
  if (match && match[1]) {
    const imageNumber = match[1];
    return `Pattern Design Study ${imageNumber}`;
  }
  
  return 'Pattern Design Study';
}

/**
 * Caption generator for Perfume Designs folder
 */
export function getPerfumeDesignsCaption(filename: string): string {
  // Extract number from perfumes (X).png
  const match = filename.match(/perfumes \((\d+)\)\.png/);
  if (match && match[1]) {
    const imageNumber = match[1];
    return `Perfume Bottle Concept ${imageNumber}`;
  }
  
  return 'Perfume Bottle Design';
}

/**
 * Caption generator for webdev folder
 * Extracts meaningful captions from descriptive webdev filenames
 */
export function getWebdevCaption(filename: string): string {
  // Remove extension and replace underscores/hyphens with spaces
  let caption = filename.replace(/\.(jpg|jpeg|png|gif|webp)$/i, '')
    .replace(/[-_]/g, ' ');
  
  // Capitalize first letter of each word
  caption = caption
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
  
  return caption || 'Web Development Project';
}

/**
 * Creates a caption generator for numbered image files
 * @param prefix The filename prefix (e.g., 'exhibition_stand_design')
 * @param captionPrefix Text to display before the number (e.g., 'Exhibition Stand Design Concept')
 * @param captionSuffix Optional text to display after the number
 * @returns A function that generates captions for the specified pattern
 */
export function createNumberedCaptionGenerator(
  prefix: string,
  captionPrefix: string,
  captionSuffix: string = ''
): CaptionGenerator {
  return (filename: string) => {
    const regex = new RegExp(`${prefix} \\((\\d+)\\)\\.(png|jpe?g|gif)`, 'i');
    const match = filename.match(regex);
    
    if (match && match[1]) {
      const number = match[1];
      return `${captionPrefix} ${number}${captionSuffix ? ' ' + captionSuffix : ''}`;
    }
    
    return captionPrefix;
  };
}

/**
 * Get the appropriate caption generator for a specific folder
 * @param folderName The folder name
 * @returns The caption generator function for that folder
 */
export function getCaptionGenerator(folderName: string): CaptionGenerator {
  switch (folderName.toLowerCase()) {
    case 'art':
      return getArtCaption;
    case 'exhibition_sketches':
      return getExhibitionSketchesCaption;
    case 'citysoul':
      return getCitysoulCaption;
    case 'ornamoder':
      return getOrnamoderCaption;
    case 'beautyflow':
      return getBeautyflowCaption;
    case 'cside':
      return getCountrysideCaption;
    case 'spaceexplo':
      return getSpaceExploCaption;
    case 'patterns':
      return getPatternsCaption;
    case 'perfumedesigns':
      return getPerfumeDesignsCaption;
    case 'webdev':
      return getWebdevCaption;
    default:
      // Generic caption generator for folders without specific logic
      return (filename) => {
        // Base caption on folder name
        const folderCaption = folderName
          .split(/[-_]/)
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
        
        return `${folderCaption} ${filename.split('.')[0]}`;
      };
  }
}
