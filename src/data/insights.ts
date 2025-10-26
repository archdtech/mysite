import { getAllInsightItems, getInsightItem } from '@/utils/insights-content';

// This file serves as a bridge between the old content system and the new markdown-based system
export async function getInsightsData() {
  const items = await getAllInsightItems();

  return {
    title: "Technical Insights",
    description: "Deep dives into technical challenges, startup strategies, and innovative solutions in modern software development.",
    categories: ["All", ...new Set(items.map(item => item.category))],
    items
  };
}

export async function getInsightItemData(id: string) {
  return await getInsightItem(id);
}
