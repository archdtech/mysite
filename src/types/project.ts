export interface ProjectContent {
  id: string;
  title: string;
  description: string;
  excerpt?: string;
  category: string;
  date: string;
  slug: string;
  content: string;
  technologies: string[];
  heroImage: string | null;
  thumbnail: string | null;
  gallery: GalleryImage[];
  githubUrl: string | null;
  liveUrl: string | null;
  video: string | null;
  tags: string[];
}

export type ProjectCategory = 'All' | 'Strategy' | 'Design' | 'Dev';

// Define the GalleryImage type that's used in ProjectGallery component
export interface GalleryImage {
  url: string;
  caption?: string;
  width?: number;
  height?: number;
  alt?: string;
}
