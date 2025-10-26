import fm from 'front-matter';

export interface PortfolioFrontmatter {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  thumbnail: string;
  tags: string[];
  shortDescription: string;
}

export interface PortfolioContent {
  frontmatter: PortfolioFrontmatter;
  content: string;
}

export async function getPortfolioItem(id: string): Promise<PortfolioContent | null> {
  try {
    const response = await fetch(`/content/portfolio/${id}.md`);
    if (!response.ok) return null;
    
    const markdown = await response.text();
    const { attributes, body } = fm<PortfolioFrontmatter>(markdown);
    
    return {
      frontmatter: attributes,
      content: body
    };
  } catch (error) {
    console.error('Error loading portfolio item:', error);
    return null;
  }
}

export async function getAllPortfolioItems(): Promise<PortfolioContent[]> {
  // In a real application, you would:
  // 1. Either use a build step to generate this list
  // 2. Or have an API endpoint that returns the list
  // 3. Or use a static JSON file that lists all available items
  
  // For now, we'll hardcode the available items
  const items = ['saas-platform'];
  
  const portfolioItems = await Promise.all(
    items.map(async (id) => {
      const item = await getPortfolioItem(id);
      return item;
    })
  );
  
  return portfolioItems.filter((item): item is PortfolioContent => item !== null);
}
