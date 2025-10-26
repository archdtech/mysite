
import fs from 'fs';
import path from 'path';

/**
 * Utility to create placeholder images for projects when they don't exist
 */
export function ensureProjectImages(projectSlug: string, imageNames: string[]) {
  const projectDir = path.join(process.cwd(), 'public', 'images', 'projects', projectSlug);
  
  // Create the directory if it doesn't exist
  if (!fs.existsSync(projectDir)) {
    fs.mkdirSync(projectDir, { recursive: true });
    console.log(`Created directory: ${projectDir}`);
  }
  
  // Create placeholder images if they don't exist
  imageNames.forEach(imageName => {
    const imagePath = path.join(projectDir, imageName);
    if (!fs.existsSync(imagePath)) {
      // Generate a simple SVG placeholder
      const svg = `
        <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
          <rect width="100%" height="100%" fill="#f0f0f0"/>
          <text x="50%" y="50%" font-family="Arial" font-size="24" text-anchor="middle">${projectSlug}/${imageName}</text>
        </svg>
      `;
      fs.writeFileSync(imagePath, svg);
      console.log(`Created placeholder image: ${imagePath}`);
    }
  });
}
