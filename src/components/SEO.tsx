import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  type?: string;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  categories?: string[];
}

export function SEO({
  title,
  description,
  image,
  type = 'article',
  publishedTime,
  modifiedTime,
  author,
  categories
}: SEOProps) {
  const siteTitle = 'Alaa - AI & Software Development';
  const fullTitle = title ? `${title} | ${siteTitle}` : siteTitle;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}

      {/* Open Graph Tags */}
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:type" content={type} />
      {image && <meta property="og:image" content={image} />}

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
      {image && <meta name="twitter:image" content={image} />}

      {/* Article Specific Tags */}
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
      {author && <meta property="article:author" content={author} />}
      {categories?.map((category) => (
        <meta key={category} property="article:tag" content={category} />
      ))}

      {/* Schema.org markup for Blog Post */}
      {type === 'article' && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": title,
            "image": image,
            "datePublished": publishedTime,
            "dateModified": modifiedTime || publishedTime,
            "author": {
              "@type": "Person",
              "name": author || "Alaa"
            },
            "publisher": {
              "@type": "Organization",
              "name": "Alaa",
              "logo": {
                "@type": "ImageObject",
                "url": "YOUR_LOGO_URL" // Replace with your actual logo URL
              }
            },
            "description": description,
            "keywords": categories?.join(", ")
          })}
        </script>
      )}
    </Helmet>
  );
}
