export interface MediaAsset {
  id: string;
  title: string;
  alt: string;
  caption?: string;
  src: string;
  blurDataUrl?: string;
  width: number;
  height: number;
  type: 'image' | 'video';
  format: string;
  category?: string;
  tags?: string[];
  metadata?: {
    [key: string]: any;
  };
}

export interface ImageAsset extends MediaAsset {
  type: 'image';
  format: 'jpg' | 'png' | 'webp' | 'avif';
  aspectRatio: number;
  placeholder?: 'blur' | 'empty';
}

export interface VideoAsset extends MediaAsset {
  type: 'video';
  format: 'mp4' | 'webm';
  duration: number;
  thumbnailUrl: string;
}

export interface MediaCollection {
  id: string;
  name: string;
  description?: string;
  assets: MediaAsset[];
  category?: string;
  tags?: string[];
}

export type MediaLayout = 'single' | 'double' | 'triple' | 'grid' | 'masonry';

export interface MediaGalleryProps {
  assets: MediaAsset[];
  layout: MediaLayout;
  className?: string;
  priority?: boolean;
  loading?: 'lazy' | 'eager';
}
