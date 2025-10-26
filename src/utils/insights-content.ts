import frontMatter from 'front-matter';
import { insightsList } from '@/data/insights-list';

export interface InsightFrontmatter {
  id: string;
  title: string;
  date: string;
  category: string;
  thumbnail: string;
  heroImage?: string;
  tags: string[];
  shortDescription: string;
  author: {
    name: string;
    avatar?: string;
  };
  readTime: string;
}

export interface InsightContent {
  id: string;
  title: string;
  description: string;
  date: string;
  author: string;
  avatar: string;
  readingTime: string;
  image: string;
  thumbnail: string;
  heroImage: string;
  content: string;
}

function getImagePaths(id: string, content: string): { thumbnail: string; hero?: string; content: string[] } {
  // Extract all image paths from markdown content
  const contentImageRegex = /!\[.*?\]\((.*?)\)/g;
  const contentImages = Array.from(content.matchAll(contentImageRegex))
    .map(match => match[1])
    .filter(path => path.startsWith('/images/insights/'));

  // Convert ID to kebab case for image names
  const imagePrefix = id.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();

  return {
    thumbnail: `/images/insights/${imagePrefix}-thumb.jpg`,
    hero: `/images/insights/${imagePrefix}-hero.jpg`,
    content: contentImages
  };
}

export async function getInsightItem(id: string): Promise<InsightContent | null> {
  // Use relative path from the current URL
  const markdownPath = new URL(`/content/insights/${id}.md`, window.location.origin).href;
  console.log(`Attempting to fetch insight from: ${markdownPath}`);
  
  try {
    const response = await fetch(markdownPath);
    console.log(`Fetch response for ${id}:`, {
      status: response.status,
      ok: response.ok,
      statusText: response.statusText,
      url: response.url
    });

    if (!response.ok) {
      console.error(`Failed to fetch insight ${id}: ${response.status} ${response.statusText}`);
      return null;
    }
    
    const markdown = await response.text();
    console.log(`Markdown content length for ${id}:`, markdown.length);
    
    if (!markdown.trim()) {
      console.error(`Empty markdown content for ${id}`);
      return null;
    }
    
    const parsed = frontMatter<InsightFrontmatter>(markdown);
    console.log(`Parsed frontmatter for ${id}:`, parsed.attributes);
    
    const { attributes, body } = parsed;
    const images = getImagePaths(id, body);
    
    const insightContent = {
      id: attributes.id,
      title: attributes.title,
      description: attributes.shortDescription,
      date: attributes.date,
      author: attributes.author.name,
      avatar: attributes.author.avatar || '/images/avatar.jpg',
      readingTime: attributes.readTime,
      image: images.hero || '',
      thumbnail: images.thumbnail,
      heroImage: images.hero || '',
      content: body
    };
    
    console.log(`Successfully processed insight ${id}`);
    return insightContent;
    
  } catch (error) {
    console.error(`Error loading insight ${id}:`, error);
    if (error instanceof Error) {
      console.error('Error details:', error.message);
      console.error('Error stack:', error.stack);
    }
    return null;
  }
}

export async function getAllInsightItems(): Promise<InsightContent[]> {
  console.log('Getting all insight items. Available items:', insightsList);
  
  const insightItems = await Promise.all(
    insightsList.map(async (id) => {
      console.log(`Processing insight: ${id}`);
      const item = await getInsightItem(id);
      if (!item) {
        console.error(`Failed to load insight: ${id}`);
      }
      return item;
    })
  );
  
  const validItems = insightItems.filter((item): item is InsightContent => item !== null);
  console.log(`Successfully loaded ${validItems.length} out of ${insightsList.length} insights`);
  
  return validItems;
}
