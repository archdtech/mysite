// Portfolio caption generators
// This file contains functions for generating captions for different portfolio folders

import { FolderCaptionGenerator } from './types';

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
 * Caption generator for Webdev folder
 * Extracts meaningful captions from descriptive webdev filenames
 */
export function getWebdevCaption(filename: string): string {
  // For special webdev images with descriptive names
  if (filename.startsWith('webdev-')) {
    // Extract the type and number, e.g. "webdev-portfolio-1.jpg" -> "Portfolio #1"
    const parts = filename.replace('.jpg', '').split('-');
    if (parts.length >= 3) {
      const type = parts[1].charAt(0).toUpperCase() + parts[1].slice(1);
      const number = parts[2];
      return `${type} Website #${number}`;
    }
  }
  
  return 'Web Development Project';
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
 * Generic numbered caption generator factory
 * Creates a caption generator for folders with images named in patterns like "prefix (1).png"
 */
export function createNumberedCaptionGenerator(
  prefix: string,
  captionPrefix: string,
  captionSuffix: string = ''
): FolderCaptionGenerator {
  return (filename: string): string => {
    const regex = new RegExp(`${prefix} \\((\\d+)\\)\\.(png|jpg|jpeg)`);
    const match = filename.match(regex);
    if (match && match[1]) {
      const num = match[1];
      return `${captionPrefix} ${num}${captionSuffix}`;
    }
    return captionPrefix;
  };
}

/**
 * Map of folder IDs to their caption generators
 */
export const folderCaptionGenerators: Record<string, FolderCaptionGenerator> = {
  'branding': (filename) => 'Brand Identity Design',
  'photography': (filename) => 'Photography',
  'exhibition_sketches': getExhibitionSketchesCaption,
  'citysoul': getCitysoulCaption,
  'Ornamoder': getOrnamoderCaption,
  'beautyflow': getBeautyflowCaption,
  'cside': getCountrysideCaption,
  'countryside': getCountrysideCaption,
  'spaceexplo': getSpaceExploCaption
};

/**
 * Gets the caption generator for a folder
 * @param folderName The folder name
 * @returns The caption generator function or a default one that returns the folder name
 */
export function getCaptionGenerator(folderName: string): FolderCaptionGenerator {
  return folderCaptionGenerators[folderName] || (() => `${folderName} Project`);
}

/**
 * Adds a caption generator for a folder
 * @param folderName The folder name
 * @param generator The caption generator function
 */
export function addCaptionGenerator(folderName: string, generator: FolderCaptionGenerator): void {
  folderCaptionGenerators[folderName] = generator;
}
