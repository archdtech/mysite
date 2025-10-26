
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const THUMB_SIZE = 300;
const QUALITY = 80;

async function processImage(inputPath) {
  const dir = path.dirname(inputPath);
  const ext = path.extname(inputPath);
  const base = path.basename(inputPath, ext);
  const thumbPath = path.join(dir, `${base}-thumb${ext}`);

  console.log(`Processing ${inputPath}...`);

  try {
    // Create thumbnail
    await sharp(inputPath)
      .resize(THUMB_SIZE, THUMB_SIZE, {
        fit: 'cover',
        position: 'attention' // Uses image analysis to find the most interesting part
      })
      .jpeg({ quality: QUALITY })
      .toFile(thumbPath);

    console.log(`✓ Created thumbnail: ${thumbPath}`);
    return true;
  } catch (error) {
    console.error(`✗ Failed to process ${inputPath}:`, error);
    return false;
  }
}

async function processFolder(folderPath) {
  try {
    const files = fs.readdirSync(folderPath);
    const imageFiles = files.filter(file => /\.(jpg|jpeg|png|gif)$/i.test(file) && !file.includes('-thumb'));
    
    console.log(`Found ${imageFiles.length} images in ${folderPath}`);
    
    for (const file of imageFiles) {
      const imagePath = path.join(folderPath, file);
      await processImage(imagePath);
    }
    
    return true;
  } catch (error) {
    console.error(`Error processing folder ${folderPath}:`, error);
    return false;
  }
}

async function main() {
  const portfolioPath = path.join(process.cwd(), 'public', 'images', 'portfolio');
  
  try {
    // Ensure the directory exists
    if (!fs.existsSync(portfolioPath)) {
      console.error(`Portfolio directory does not exist: ${portfolioPath}`);
      return;
    }
    
    // Get all folders
    const folders = fs.readdirSync(portfolioPath, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);
    
    console.log(`Found portfolio folders: ${folders.join(', ')}`);
    
    // Process each folder
    for (const folder of folders) {
      const folderPath = path.join(portfolioPath, folder);
      await processFolder(folderPath);
    }
    
    console.log('Thumbnail generation complete!');
  } catch (error) {
    console.error('Error during thumbnail generation:', error);
  }
}

main().catch(console.error);
