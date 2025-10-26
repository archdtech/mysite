import matter from 'front-matter';

export interface ProjectContent {
  id: string;
  title: string;
  date: string;
  category: string;
  categories: string[];
  thumbnail: string;
  heroImage?: string;
  technologies: string[];
  description: string;
  content: string;
  githubUrl?: string;
  liveUrl?: string;
}

function getImagePaths(id: string, content: string): { thumbnail: string; hero?: string; content: string[] } {
  // Extract all image paths from markdown content
  const contentImageRegex = /!\[.*?\]\((.*?)\)/g;
  const contentImages = Array.from(content.matchAll(contentImageRegex))
    .map(match => match[1])
    .filter(path => path.startsWith('/images/projects/'));

  // Convert ID to kebab case for image names
  const imagePrefix = id.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();

  return {
    thumbnail: `/images/projects/${imagePrefix}-thumb.jpg`,
    hero: `/images/projects/${imagePrefix}-hero.jpg`,
    content: contentImages
  };
}

export async function getProjectItem(id: string): Promise<ProjectContent | null> {
  try {
    const response = await fetch(`/content/projects/${id}.md`);
    if (!response.ok) {
      console.error(`Failed to fetch project ${id}: ${response.statusText}`);
      return null;
    }

    const markdown = await response.text();
    const { attributes, body } = matter(markdown);
    const imagePaths = getImagePaths(id, body);
    
    // Convert single category to categories array
    const attrs = attributes as any;
    const categories = attrs.category ? [attrs.category] : [];
    if (attrs.tags) {
      categories.push(...attrs.tags);
    }
    
    return {
      id,
      content: body,
      thumbnail: imagePaths.thumbnail,
      heroImage: imagePaths.hero,
      categories,  // Add converted categories
      ...(attributes as Omit<ProjectContent, 'id' | 'content' | 'thumbnail' | 'heroImage' | 'categories'>),
    };
  } catch (error) {
    console.error(`Error fetching project ${id}:`, error);
    return null;
  }
}

export async function getAllProjectItems(): Promise<ProjectContent[]> {
  const projectsList = (await import('@/data/projects-list')).projectsList;
  const projects = await Promise.all(
    projectsList.map(id => getProjectItem(id))
  );
  return projects.filter((project): project is ProjectContent => project !== null);
}
