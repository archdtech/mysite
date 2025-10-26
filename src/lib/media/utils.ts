import { getPlaiceholder } from 'plaiceholder';
import sharp from 'sharp';
import { ImageAsset, MediaAsset, VideoAsset } from './types';

export async function generateBlurPlaceholder(imagePath: string): Promise<string> {
  try {
    const { base64 } = await getPlaiceholder(imagePath);
    return base64;
  } catch (err) {
    console.error('Error generating blur placeholder:', err);
    return '';
  }
}

export async function optimizeImage(
  input: Buffer,
  options: {
    width?: number;
    height?: number;
    quality?: number;
    format?: 'webp' | 'avif' | 'jpg' | 'png';
  }
): Promise<Buffer> {
  const { width, height, quality = 80, format = 'webp' } = options;
  
  let pipeline = sharp(input);
  
  if (width || height) {
    pipeline = pipeline.resize(width, height, {
      fit: 'cover',
      position: 'center'
    });
  }
  
  switch (format) {
    case 'webp':
      return pipeline.webp({ quality }).toBuffer();
    case 'avif':
      return pipeline.avif({ quality }).toBuffer();
    case 'jpg':
      return pipeline.jpeg({ quality }).toBuffer();
    case 'png':
      return pipeline.png({ quality }).toBuffer();
    default:
      return pipeline.webp({ quality }).toBuffer();
  }
}

export function getAspectRatio(width: number, height: number): number {
  return Math.round((width / height) * 100) / 100;
}

export function generateMediaId(): string {
  return `media_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function createImageAsset(
  data: Partial<ImageAsset> & Pick<ImageAsset, 'src' | 'width' | 'height'>
): ImageAsset {
  return {
    id: generateMediaId(),
    title: data.title || '',
    alt: data.alt || '',
    type: 'image',
    format: data.format || 'webp',
    aspectRatio: getAspectRatio(data.width, data.height),
    ...data
  } as ImageAsset;
}

export function createVideoAsset(
  data: Partial<VideoAsset> & Pick<VideoAsset, 'src' | 'duration' | 'thumbnailUrl'>
): VideoAsset {
  return {
    id: generateMediaId(),
    title: data.title || '',
    alt: data.alt || '',
    type: 'video',
    format: data.format || 'mp4',
    width: data.width || 1920,
    height: data.height || 1080,
    ...data
  } as VideoAsset;
}

export function getSrcSet(asset: ImageAsset, sizes: number[]): string {
  return sizes
    .map(size => {
      const width = Math.min(size, asset.width);
      return `${asset.src}?w=${width} ${width}w`;
    })
    .join(', ');
}

export function getImageSizes(layout: string): string {
  switch (layout) {
    case 'single':
      return '100vw';
    case 'double':
      return '(min-width: 768px) 50vw, 100vw';
    case 'triple':
      return '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw';
    case 'grid':
      return '(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw';
    default:
      return '100vw';
  }
}
