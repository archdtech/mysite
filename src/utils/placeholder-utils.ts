/**
 * Utilities for managing placeholder images across the site
 */

import { getAssetBaseUrl } from './portfolio-utils';

/**
 * Content types that have specific placeholder images
 */
export type ContentType = 'portfolio' | 'project' | 'insight' | 'generic';

/**
 * Get the appropriate placeholder image URL for a specific content type
 * 
 * @param contentType - The type of content needing a placeholder
 * @returns The URL to the appropriate placeholder image
 */
export function getPlaceholderForType(contentType: ContentType = 'generic'): string {
  const baseUrl = getAssetBaseUrl();
  
  switch (contentType) {
    case 'portfolio':
      return `${baseUrl}/images/placeholder-portfolio.svg`;
    case 'project':
      return `${baseUrl}/images/placeholder-project.svg`;
    case 'insight':
      return `${baseUrl}/images/placeholder-insight.svg`;
    case 'generic':
    default:
      return `${baseUrl}/placeholder.svg`;
  }
}

/**
 * Social media image URLs for SEO
 */
export const socialImages = {
  openGraph: '/images/seo/og-image.svg',
  twitter: '/images/seo/twitter-card.svg',
  facebook: '/images/seo/og-image.svg', // Using the same as OG for Facebook
};

/**
 * Get the full URL for a social media image (for SEO)
 * 
 * @param type - The social media platform ('openGraph', 'twitter', or 'facebook')
 * @param baseUrl - Optional base URL override
 * @returns Full URL to the social media image
 */
export function getSocialImageUrl(
  type: keyof typeof socialImages = 'openGraph', 
  baseUrl?: string
): string {
  const base = baseUrl || import.meta.env.VITE_PUBLIC_URL || window.location.origin;
  return `${base}${socialImages[type]}`;
}
