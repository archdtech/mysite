import { Helmet } from 'react-helmet-async';
import { getSocialImageUrl } from '@/utils/placeholder-utils';

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  twitterImage?: string;
  ogType?: 'website' | 'article' | 'profile';
  siteName?: string;
  twitterHandle?: string;
  articlePublishedTime?: string;
  keywords?: string[];
  author?: string;
  children?: React.ReactNode;
}

/**
 * A comprehensive SEO component that generates all necessary meta tags
 * for search engines and social media platforms.
 */
export function SEO({
  title,
  description,
  canonical,
  ogImage,
  twitterImage,
  ogType = 'website',
  siteName = 'Alaa Almallah Portfolio',
  twitterHandle = '',
  articlePublishedTime,
  keywords = [],
  author = 'Alaa Almallah',
  children,
}: SEOProps) {
  // Build the full title with site name
  const fullTitle = `${title} | ${siteName}`;
  
  // Use provided images or default to our SEO placeholders
  const openGraphImageUrl = ogImage || getSocialImageUrl('openGraph');
  const twitterImageUrl = twitterImage || getSocialImageUrl('twitter');
  
  // Get the canonical URL (current URL if not specified)
  const canonicalUrl = canonical || (typeof window !== 'undefined' ? window.location.href : '');

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="author" content={author} />
      {keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(', ')} />
      )}
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={openGraphImageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content={siteName} />
      
      {/* Additional Article Metadata */}
      {ogType === 'article' && articlePublishedTime && (
        <meta property="article:published_time" content={articlePublishedTime} />
      )}
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={twitterImageUrl} />
      {twitterHandle && (
        <meta name="twitter:creator" content={twitterHandle} />
      )}
      
      {/* Language and other attributes */}
      <html lang="en" />
      
      {/* Allow additional custom tags */}
      {children}
    </Helmet>
  );
}
