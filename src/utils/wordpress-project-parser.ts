import { WordPressPage } from '@/lib/wordpress-api';
import { ProjectContent } from '@/types/project';

// Debugging function to log detailed page information
function logPageDetails(page: WordPressPage) {
  console.group(`WordPress Page Analysis: ${page.id}`);
  console.log('Title:', page.title?.rendered);
  console.log('Slug:', page.slug);
  console.log('Content Length:', page.content?.rendered?.length);
  console.log('Content Preview:', page.content?.rendered?.substring(0, 200) + '...');
  console.log('Images in Content:', (page.content?.rendered?.match(/<img/g) || []).length);
  console.groupEnd();
}

export function parseWordPressProjectContent(page: WordPressPage): ProjectContent | null {
  // Always log page details for debugging
  logPageDetails(page);

  try {
    // Use rendered content or raw content
    const content = page.content?.rendered || page.content?.['protected'] || '';
    const title = page.title?.rendered || page.title?.['protected'] || `Untitled Project (ID: ${page.id})`;
    const slug = page.slug || `project-${page.id}`;

    console.log('Parsing Project Content:', {
      id: page.id,
      title,
      contentLength: content.length,
      slug
    });

    // Extract metadata from content
    const technologies = extractTechnologies(content, title);
    const description = extractDescription(content, title);
    const excerpt = extractExcerpt(content, title);
    const category = extractCategory(content, slug);
    const heroImage = extractHeroImage(content, title);
    const gallery = extractGallery(content);
    const githubUrl = extractUrl(content, 'github');
    const liveUrl = extractUrl(content, 'live');
    const thumbnail = page._embedded?.['wp:featuredmedia']?.[0]?.source_url || heroImage;
    const video = extractVideo(content);
    const tags = extractTags(page);

    console.log('Extracted Project Metadata:', {
      technologies,
      category,
      hasDescription: !!description,
      heroImage,
      thumbnail,
      galleryCount: gallery.length,
      githubUrl,
      liveUrl,
      video,
      tags
    });

    // Comprehensive project content construction
    const projectContent: ProjectContent = {
      id: page.id.toString(),
      title,
      description: description || extractDefaultDescription(content),
      excerpt,
      category: category || 'Development',
      date: page.date || new Date().toISOString(),
      slug,
      content,
      technologies: technologies.length > 0 ? technologies : ['Web Development'],
      heroImage,
      thumbnail,
      gallery,
      githubUrl,
      liveUrl,
      video,
      tags
    };

    return projectContent;
  } catch (error) {
    console.error('Error parsing project content:', error);
    console.error('Raw page data:', page);
    return null;
  }
}

// Determine if text contains code-like content
function hasCodeContent(text: string): boolean {
  const codeIndicators = [
    'function', 'class', 'const', 'let', 'var',
    '{', '}', '=>', 'return', 'import', 'export',
    '<div', '<span', '<p', 'useState', 'useEffect'
  ];

  return codeIndicators.some(indicator => text.includes(indicator));
}

// Extract technologies from content
function extractTechnologies(content: string, title: string): string[] {
  const commonTechnologies = [
    'React', 'JavaScript', 'TypeScript', 'Node.js', 'HTML', 'CSS',
    'Python', 'Django', 'Flask', 'Vue', 'Angular', 'Next.js',
    'MongoDB', 'PostgreSQL', 'MySQL', 'GraphQL', 'REST API',
    'AWS', 'Docker', 'Kubernetes', 'Git', 'GitHub', 'CI/CD',
    'Tailwind CSS', 'SASS', 'Redux', 'React Query'
  ];

  const technologies = new Set<string>();

  // Check content for technology mentions
  commonTechnologies.forEach(tech => {
    if (content.toLowerCase().includes(tech.toLowerCase()) ||
        title.toLowerCase().includes(tech.toLowerCase())) {
      technologies.add(tech);
    }
  });

  // Add React if we detect JSX/TSX
  if (hasCodeContent(content)) {
    technologies.add('React');
  }

  return Array.from(technologies);
}

// Extract description from content
function extractDescription(content: string, title: string): string {
  // Try to find a description section
  const descriptionMatch = content.match(/description:?\s*([^#\n]+)/i);
  if (descriptionMatch) {
    return descriptionMatch[1].trim();
  }

  // Try to find the first paragraph
  const paragraphMatch = content.match(/<p[^>]*>([^<]+)<\/p>/);
  if (paragraphMatch) {
    return paragraphMatch[1].trim();
  }

  return '';
}

// Fallback description extraction
function extractDefaultDescription(content: string): string {
  // Remove HTML tags
  const textContent = content.replace(/<[^>]+>/g, ' ').trim();

  // Get first 200 characters
  const description = textContent.substring(0, 200);

  return description + (textContent.length > 200 ? '...' : '');
}

// Extract excerpt from content (first paragraph or first few sentences)
function extractExcerpt(content: string, title: string): string {
  try {
    // Remove HTML tags
    const cleanContent = content.replace(/<[^>]+>/g, '');

    // Try to find the first paragraph that's not too short and doesn't contain code
    const paragraphs = cleanContent.split(/\n\n+/);
    const validParagraph = paragraphs.find(p => {
      const trimmed = p.trim();
      return trimmed.length > 50 && !hasCodeContent(trimmed) && !trimmed.includes(title);
    });

    if (validParagraph) {
      // Limit to first 2-3 sentences or 150 characters
      const sentences = validParagraph.split(/[.!?]+/);
      const excerpt = sentences.slice(0, 2).join('. ').trim();
      return excerpt.length > 150 ? excerpt.substring(0, 147) + '...' : excerpt;
    }

    // Fallback to first 150 characters of clean content
    return cleanContent.length > 150 
      ? cleanContent.substring(0, 147) + '...'
      : cleanContent;
  } catch (error) {
    console.error('Error extracting excerpt:', error);
    return '';
  }
}

// Extract URL from content
function extractUrl(content: string, type: 'github' | 'live'): string | null {
  const urlRegex = type === 'github'
    ? /github\.com\/[a-zA-Z0-9-]+\/[a-zA-Z0-9-_.]+/
    : /https?:\/\/[^\s<>"]+/;

  const match = content.match(urlRegex);
  return match ? match[0] : null;
}

// Extract hero image from content
function extractHeroImage(content: string, title: string): string | null {
  const imgMatch = content.match(/<img[^>]+src="([^"]+)"[^>]*>/);
  return imgMatch ? imgMatch[1] : null;
}

// Extract gallery images from content
function extractGallery(content: string): { url: string; caption?: string }[] {
  const gallery: { url: string; caption?: string }[] = [];
  const imgRegex = /<img[^>]+src="([^"]+)"[^>]*>/g;

  let match;
  while ((match = imgRegex.exec(content)) !== null) {
    gallery.push({ url: match[1] });
  }

  return gallery;
}

// Extract category from content or slug
function extractCategory(content: string, slug: string): string {
  const categoryMatch = content.match(/category:?\s*([^#\n]+)/i);
  if (categoryMatch) {
    return categoryMatch[1].trim();
  }

  // Try to infer from slug
  if (slug.includes('web')) return 'Web Development';
  if (slug.includes('mobile')) return 'Mobile Development';
  if (slug.includes('design')) return 'Design';
  if (slug.includes('api')) return 'API Development';

  return 'Development';
}

// Extract tags from WordPress content
function extractTags(page: WordPressPage): string[] {
  // Check if we have tags in _embedded data
  if (page._embedded && page._embedded['wp:term']) {
    const terms = page._embedded['wp:term'].flat();
    const tags = terms.filter(term => term.taxonomy === 'post_tag').map(tag => tag.name);
    if (tags.length > 0) {
      return tags;
    }
  }

  // Fallback: Try to extract tags from content
  const tagRegex = /<span\s+class="tag[^"]*"[^>]*>([^<]+)<\/span>/g;
  const content = page.content?.rendered || '';
  const matches = [...content.matchAll(tagRegex)];
  const contentTags = matches.map(match => match[1].trim());

  return contentTags.length > 0 ? contentTags : [];
}

// Extract video from content
function extractVideo(content: string): string | null {
  // Look for WordPress video embeds
  const videoEmbedRegex = /<figure class="wp-block-video">.*?<video.*?src="(.*?)".*?<\/video>.*?<\/figure>/s;
  const videoMatch = content.match(videoEmbedRegex);

  if (videoMatch && videoMatch[1]) {
    return videoMatch[1];
  }

  // Look for iframe embeds (e.g., YouTube, Vimeo)
  const iframeRegex = /<iframe.*?src="(.*?)".*?<\/iframe>/s;
  const iframeMatch = content.match(iframeRegex);

  if (iframeMatch && iframeMatch[1]) {
    return iframeMatch[1];
  }

  return null;
}
