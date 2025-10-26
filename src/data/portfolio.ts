import { getPortfolioItem, getAllPortfolioItems } from '@/utils/portfolio-content';

// This file serves as a bridge between the old content system and the new markdown-based system
export async function getPortfolioData() {
  const items = await getAllPortfolioItems();
  
  return {
    title: "Selected Works",
    description: "A curated collection of projects that showcase my approach to building innovative digital products.",
    categories: ["All", ...new Set(items.map(item => item.frontmatter.category))],
    items
  };
}

export async function getPortfolioItemData(id: string) {
  return await getPortfolioItem(id);
}
