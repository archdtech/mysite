
// WordPress Project Type
export interface WPProjectType {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featuredMedia: number;
  date: string;
  modified: string;
  technologies: string[];
  category: string;
  hasDescription: boolean;
  heroImage: string | null;
  thumbnail: string;
  galleryCount: number;
  githubUrl: string | null;
  liveUrl: string | null;
  video: string | null;
  tags: string[];
}

