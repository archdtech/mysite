/**
 * Utility script to validate portfolio images
 */
import { folderImageMap } from './portfolio-utils';
import { fixImageUrlWithFallback } from './image-utils';

/**
 * Validates all portfolio images and logs the results
 */
export function validateAllPortfolioImages(): void {
  console.log('=== Portfolio Image Validation ===');
  
  // Iterate through each folder
  Object.entries(folderImageMap).forEach(([folder, images]) => {
    console.log(`\nFolder: ${folder} (${images.length} images)`);
    
    // Check each image in the folder
    images.forEach((image, index) => {
      const url = `/images/portfolio/${folder}/${image}`;
      const fixedUrl = fixImageUrlWithFallback(url);
      
      // Create an image element to test loading
      const img = new globalThis.Image();
      
      img.onload = () => {
        console.log(`✓ [${index + 1}/${images.length}] Image loaded: ${image}`);
      };
      
      img.onerror = () => {
        console.error(`✗ [${index + 1}/${images.length}] Image failed: ${image}`);
        console.error(`  URL: ${fixedUrl}`);
      };
      
      // Set the source to trigger loading
      img.src = fixedUrl;
    });
  });
  
  console.log('\nValidation in progress... Check console for results.');
}

/**
 * Validates images for a specific folder
 * @param folderName The name of the folder to validate
 */
export function validateFolderImages(folderName: string): void {
  if (!folderImageMap[folderName]) {
    console.error(`Folder not found: ${folderName}`);
    return;
  }
  
  const images = folderImageMap[folderName];
  console.log(`\nValidating folder: ${folderName} (${images.length} images)`);
  
  // Check each image in the folder
  images.forEach((image, index) => {
    const url = `/images/portfolio/${folderName}/${image}`;
    const fixedUrl = fixImageUrlWithFallback(url);
    
    // Create an image element to test loading
    const img = new globalThis.Image();
    
    img.onload = () => {
      console.log(`✓ [${index + 1}/${images.length}] Image loaded: ${image}`);
    };
    
    img.onerror = () => {
      console.error(`✗ [${index + 1}/${images.length}] Image failed: ${image}`);
      console.error(`  URL: ${fixedUrl}`);
    };
    
    // Set the source to trigger loading
    img.src = fixedUrl;
  });
}

// Export a function to run validation from the browser console
(globalThis as any).validatePortfolioImages = validateAllPortfolioImages;
(globalThis as any).validateFolderImages = validateFolderImages;
