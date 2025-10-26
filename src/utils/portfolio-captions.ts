// Portfolio caption generators
// This file contains functions for generating captions for different portfolio folders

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
  
  return 'Urban Photography';
}

/**
 * Caption generator for Ornamoder folder
 */
export function getOrnamoderCaption(filename: string): string {
  // Extract number from Ornamental_Modernism (X).png
  const match = filename.match(/Ornamental_Modernism \((\d+)\)\.png/);
  if (match && match[1]) {
    const designNumber = match[1];
    return `Ornamental Modernism Design ${designNumber}`;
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
    return `Beauty Flow Concept ${imageNumber}`;
  }
  
  return 'Beauty Flow Design';
}

/**
 * Caption generator for Countryside folder
 */
export function getCountrysideCaption(filename: string): string {
  // Extract number from countryside (X).png
  const match = filename.match(/countryside \((\d+)\)\.png/);
  if (match && match[1]) {
    const imageNumber = match[1];
    return `Countryside Scene ${imageNumber}`;
  }
  
  return 'Countryside Scene';
}

/**
 * Caption generator for Space Exploration folder
 */
export function getSpaceExploCaption(filename: string): string {
  // Extract number from interior_space (X).png
  const match = filename.match(/interior_space \((\d+)\)\.png/);
  if (match && match[1]) {
    const imageNumber = match[1];
    return `Space Interior Design Concept ${imageNumber}`;
  }
  
  return 'Space Exploration Concept';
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
): (filename: string) => string {
  return (filename: string): string => {
    // Match pattern like "prefix (X).png" where X is a number
    const regex = new RegExp(`${prefix} \\((\\d+)\\)\\.(png|jpg|jpeg)`);
    const match = filename.match(regex);
    if (match && match[1]) {
      const num = match[1];
      return `${captionPrefix} ${num}${captionSuffix}`;
    }
    return captionPrefix;
  };
}
