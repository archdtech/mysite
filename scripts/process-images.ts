import sharp from 'sharp';
import fs from 'fs/promises';
import path from 'path';
import glob from 'fast-glob';

const THUMB_SIZE = 400; // pixels
const QUALITY = 80;

async function processImage(inputPath: string) {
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

    // Optimize original
    const optimizedPath = path.join(dir, `${base}-opt${ext}`);
    await sharp(inputPath)
      .jpeg({ quality: QUALITY })
      .toFile(optimizedPath);

    // Replace original with optimized version
    await fs.unlink(inputPath);
    await fs.rename(optimizedPath, inputPath);

    console.log(`✓ Created thumbnail: ${thumbPath}`);
  } catch (error) {
    console.error(`✗ Failed to process ${inputPath}:`, error);
  }
}

async function main() {
  const imagesDir = path.join(process.cwd(), 'public/content/projects/images');
  
  try {
    // Ensure images directory exists
    await fs.mkdir(imagesDir, { recursive: true });

    // Process all images in the directory
    const images = await glob('*.{jpg,jpeg,png}', {
      cwd: imagesDir,
      absolute: true,
      ignore: ['**/*-thumb.*'] // Skip existing thumbnails
    });

    for (const image of images) {
      await processImage(image);
    }
  } catch (error) {
    console.error('Failed to process images:', error);
  }
}

main().catch(console.error);
