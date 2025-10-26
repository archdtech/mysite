import React from 'react';
import { useEffect, useRef, ReactNode } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CalendarDays, Clock, Share2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { coldarkDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { wordpressApi } from "@/lib/wordpress-api";
import { useQuery } from '@tanstack/react-query';
import type { WordPressPost } from '@/lib/wordpress-api';
import remarkGfm from 'remark-gfm';
import TurndownService from 'turndown';
import { Helmet } from 'react-helmet-async';

import './InsightDetail.css';

gsap.registerPlugin(ScrollTrigger);

interface BlockQuoteProps {
  children: React.ReactNode;
}

interface CodeBlockProps {
  children: React.ReactNode;
}

interface HeadingProps {
  children: React.ReactNode;
}

interface ImageProps {
  src: string;
  alt: string;
  children?: React.ReactNode;
}

interface ListProps {
  children: React.ReactNode;
}

interface ListItemProps {
  children: React.ReactNode;
}

interface ParagraphProps {
  children: React.ReactNode;
}

interface PreProps {
  children: React.ReactNode;
}

interface TableProps {
  children: React.ReactNode;
}

const components = {
  h1: ({ children }: HeadingProps) => <h1 className="text-5xl font-bold mb-8 text-[#4c1d95]">{children}</h1>,
  h2: ({ children }: HeadingProps) => <h2 className="text-4xl font-bold mt-16 mb-6 text-[#4c1d95]">{children}</h2>,
  h3: ({ children }: HeadingProps) => <h3 className="text-3xl font-semibold mt-12 mb-4 text-[#4c1d95]">{children}</h3>,
  h4: ({ children }: HeadingProps) => <h4 className="text-2xl font-semibold mt-8 mb-4 text-[#4c1d95]">{children}</h4>,
  p: ({ children }: ParagraphProps) => <p className="mb-6 text-lg text-[#4c1d95] leading-relaxed">{children}</p>,
  ul: ({ children }: ListProps) => <ul className="list-disc pl-8 mb-8 space-y-4 text-[#4c1d95] font-body" style={{ fontFamily: 'var(--font-sans)' }}>{children}</ul>,
  ol: ({ children }: ListProps) => <ol className="list-decimal pl-8 mb-8 space-y-4 text-[#4c1d95] font-body" style={{ fontFamily: 'var(--font-sans)' }}>{children}</ol>,
  li: ({ children }: ListItemProps) => <li className="text-lg leading-relaxed text-[#4c1d95] font-body" style={{ fontFamily: 'var(--font-sans)' }}>{children}</li>,
  blockquote: ({ children }: BlockQuoteProps) => <blockquote className="border-l-4 border-purple-400 pl-6 py-4 my-8 bg-purple-900/20 rounded-r text-xl italic text-[#4c1d95] font-body" style={{ fontFamily: 'var(--font-sans)' }}>{children}</blockquote>,
  a: ({ children, href }: { children: React.ReactNode; href?: string }) => (
    <Link 
      to={href || '#'} 
      className="text-[#4c1d95] hover:text-[#4c1d95] underline decoration-[#4c1d95]/30 hover:decoration-[#4c1d95]/30 transition-colors font-body" style={{ fontFamily: 'var(--font-sans)' }}
    >
      {children}
    </Link>
  ),
  img: ({ src, alt }: ImageProps) => (
    <div className="my-8">
      <img 
        src={src} 
        alt={alt} 
        className="rounded-lg w-full object-cover"
      />
      {alt && (
        <p className="mt-2 text-sm text-[#4c1d95] text-center font-body" style={{ fontFamily: 'var(--font-sans)' }}>
          {alt}
        </p>
      )}
    </div>
  ),
  strong: ({ children }: { children: React.ReactNode }) => <strong className="font-semibold text-[#4c1d95] font-body" style={{ fontFamily: 'var(--font-sans)' }}>{children}</strong>,
  em: ({ children }: { children: React.ReactNode }) => <em className="italic text-[#4c1d95] font-body" style={{ fontFamily: 'var(--font-sans)' }}>{children}</em>,
  hr: () => <hr className="my-12 border-[#4c1d95]/50" />,
  code: ({ node, inline, className, children, ...props }: any) => {
    const match = /language-(\w+)/.exec(className || '');
    return !inline && match ? (
      <div className="my-8">
        <SyntaxHighlighter
          style={coldarkDark}
          language={match[1]}
          PreTag="div"
          className="rounded-lg !bg-[#4c1d95]/30 !p-4"
          {...props}
        >
          {String(children).replace(/\n$/, '')}
        </SyntaxHighlighter>
      </div>
    ) : (
      <code className="bg-[#4c1d95]/30 px-1.5 py-0.5 rounded text-[#4c1d95] font-mono text-sm font-body" {...props}>
        {children}
      </code>
    );
  },
};

interface InsightContent {
  id: number | string;
  title: string;
  content: string;
  date: string;
  category?: string;
  excerpt?: string;
  readTime?: string;
  author?: string;
  slug: string;
}

const InsightDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const contentRef = useRef<HTMLDivElement>(null);

  const {
    data: insight,
    isLoading,
    error,
    isError
  } = useQuery<InsightContent, Error>({
    queryKey: ['insight', slug],
    queryFn: async () => {
      if (!slug) {
        console.error('No slug provided');
        throw new Error('No insight slug found');
      }

      console.log('Fetching insight with slug:', slug);
      const postData = await wordpressApi.getPostBySlug(slug);

      if (!postData) {
        console.error('No insight found with slug:', slug);
        throw new Error(`Insight not found: ${slug}`);
      }

      // Convert HTML content to Markdown
      const turndownService = new TurndownService({
        headingStyle: 'atx',
        codeBlockStyle: 'fenced',
        bulletListMarker: '-',
        emDelimiter: '_',
        strongDelimiter: '**',
        blankReplacement: (content, node) => {
          return node.isBlock ? '\n\n' : '';
        }
      });

      // Custom rules for better formatting
      turndownService.addRule('headings', {
        filter: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
        replacement: function (content, node) {
          const level = Number(node.nodeName.charAt(1));
          return '\n' + '#'.repeat(level) + ' ' + content + '\n\n';
        }
      });

      turndownService.addRule('removeEmptyParagraphs', {
        filter: (node) => {
          return (
            node.nodeName === 'P' &&
            node.textContent.trim() === '' &&
            !node.querySelector('img')
          );
        },
        replacement: () => ''
      });

      // Check if the node is a block element
      const isBlockElement = (node: Node): boolean => {
        if (node instanceof HTMLElement) {
          const display = window.getComputedStyle(node).display;
          return display === 'block' || display === 'flex' || display === 'grid';
        }
        return false;
      };

      // Clean up the HTML before converting
      const cleanHtml = postData.content.rendered
        .replace(/\n/g, ' ')  // Remove newlines
        .replace(/<p>\s*<\/p>/g, '')  // Remove empty paragraphs
        .replace(/<br\s*\/?>/g, ' ')  // Replace <br> with spaces
        .replace(/\s+/g, ' ');  // Normalize spaces

      // Parse the HTML
      const parser = new DOMParser();
      const doc = parser.parseFromString(cleanHtml, 'text/html');
      
      // Walk through the DOM and add spaces between inline elements
      const walker = document.createTreeWalker(
        doc.body,
        NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
        null
      );

      let node = walker.nextNode();
      let previousNode = null;

      while (node) {
        // Check if the node is a block element
        if (previousNode && !isBlockElement(previousNode) && !isBlockElement(node)) {
          node.textContent = ` ${node.textContent}`;
        }
        previousNode = node;
        node = walker.nextNode();
      }

      const markdownContent = turndownService.turndown(doc.body.innerHTML)
        .replace(/\n\s*\n\s*\n/g, '\n\n') // Remove extra newlines
        .replace(/^[\s\n]+|[\s\n]+$/g, ''); // Trim start/end whitespace

      console.log('Raw insight data:', {
        id: postData.id,
        title: postData.title?.rendered,
        contentLength: markdownContent.length,
        categories: postData.category_names
      });

      // Validate required fields
      if (!postData.title?.rendered || !markdownContent) {
        console.error('Invalid WordPress response: Missing required fields', postData);
        throw new Error(`Invalid insight data: ${slug}`);
      }

      const insightContent: InsightContent = {
        id: postData.id,
        title: postData.title.rendered.replace(/&amp;/g, '&'),
        content: markdownContent,
        date: postData.date,
        category: postData.category_names?.[0] || 'Uncategorized',
        excerpt: postData.excerpt?.rendered,
        readTime: estimateReadTime(markdownContent),
        slug: postData.slug
      };

      return insightContent;
    },
    retry: 1,
    enabled: !!slug
  });

  const { data: relatedInsightsData, isLoading: relatedInsightsLoading } = useQuery({
    queryKey: ['relatedInsights', insight?.category],
    queryFn: async () => {
      if (!insight?.category) return [];
      
      try {
        // Just fetch recent posts instead of trying to filter by category name
        // This avoids the 400 error caused by passing a category name instead of ID
        const response = await wordpressApi.get(`/posts`, {
          params: {
            exclude: [insight.id],
            per_page: 3,
            _embed: true
          },
        });
        
        console.log('Related insights response:', response);
        
        return response.data.map((post: WordPressPost) => ({
          id: post.id,
          title: post.title.rendered,
          excerpt: post.excerpt?.rendered,
          date: post.date,
          category: post.category_names?.[0] || 'Uncategorized',
          slug: post.slug,
          readTime: estimateReadTime(post.content.rendered),
          featuredImage: post._embedded?.['wp:featuredmedia']?.[0]?.source_url
        }));
      } catch (error) {
        console.error('Error fetching related insights:', error);
        return [];
      }
    },
    enabled: !!insight?.id,
  });

  useEffect(() => {
    if (isError) {
      console.error('Insight loading error:', error);
      // Add a delay before redirecting to show the error state
      const timer = setTimeout(() => {
        navigate('/insights');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isError, error, navigate]);

  useEffect(() => {
    if (!isLoading && insight && contentRef.current) {
      const ctx = gsap.context(() => {
        gsap.from(contentRef.current?.children, {
          opacity: 0,
          y: 30,
          duration: 0.8,
          stagger: 0.1,
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 80%'
          }
        });
      }, contentRef);

      return () => ctx.revert();
    }
  }, [isLoading, insight]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#1a0033] flex items-center justify-center">
        <div className="text-[#4c1d95]">Loading insight...</div>
      </div>
    );
  }

  if (isError || !insight) {
    return (
      <div className="min-h-screen bg-[#1a0033] flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl text-[#4c1d95] mb-4">
            {error?.message || 'Failed to load insight'}
          </div>
          <div className="text-[#4c1d95]/60 mb-8">Redirecting to insights page...</div>
          <Link
            to="/insights"
            className="inline-flex items-center text-[#4c1d95] hover:text-[#4c1d95] transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Insights
          </Link>
        </div>
      </div>
    );
  }

  const relatedInsights = relatedInsightsData || [];

  const featuredImage = insight._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  const getFirstImageUrl = (content: string) => {
    const imgMatch = content.match(/<img[^>]+src="([^">]+)"/);
    return imgMatch ? imgMatch[1] : null;
  };
  const firstContentImage = getFirstImageUrl(insight.content);
  const imageUrl = featuredImage || firstContentImage || '/default-og-image.jpg';

  const stripHtml = (html: string) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  const description = stripHtml(insight.excerpt).slice(0, 160) + '...';

  return (
    <>
      <Helmet>
        <title>{insight.title} | Alaa Almallah</title>
        <meta name="description" content={description} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="article" />
        <meta property="og:url" content={window.location.href} />
        <meta property="og:title" content={insight.title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={imageUrl} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={window.location.href} />
        <meta name="twitter:title" content={insight.title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={imageUrl} />

        {/* Article specific meta tags */}
        <meta property="article:published_time" content={insight.date} />
        {insight.modified && (
          <meta property="article:modified_time" content={insight.modified} />
        )}
        {insight.category && (
          <meta property="article:tag" content={insight.category} />
        )}
      </Helmet>

      <div className="min-h-screen bg-[#1a0033] font-body">
        {/* Navigation Bar */}
        <nav className="sticky top-0 z-50 bg-[#1a0033]/80 backdrop-blur-sm border-b border-[#4c1d95]/50">
          <div className="container max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link
                to="/insights"
                className="inline-flex items-center text-[#4c1d95] hover:text-[#4c1d95] transition-colors"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Insights
              </Link>
              <button
                onClick={() => {
                  navigator.share({
                    title: insight.title,
                    text: insight.excerpt,
                    url: window.location.href,
                  });
                }}
                className="p-2 text-[#4c1d95] hover:text-[#4c1d95] transition-colors"
              >
                <Share2 className="h-5 w-5" />
              </button>
            </div>
          </div>
        </nav>

        {/* Article Content */}
        <article className="container max-w-4xl mx-auto px-4 py-12">
          <header className="mb-16">
            {insight.category && (
              <Badge
                variant="outline"
                className="mb-6 text-white border-white/30 hover:bg-white/10"
              >
                {insight.category}
              </Badge>
            )}
            <h1 className="text-4xl font-bold mb-6 text-white">
              {insight.title}
            </h1>
            <div className="flex items-center gap-4 mb-8">
              {insight.category && (
                <Badge
                  variant="outline"
                  className="text-white border-white/20"
                >
                  {insight.category}
                </Badge>
              )}
              {insight.readTime && (
                <div className="flex items-center text-white">
                  <Clock className="mr-2 h-4 w-4 text-white" />
                  {insight.readTime} min read
                </div>
              )}
            </div>
          </header>

          <div 
            ref={contentRef}
            className="prose prose-lg max-w-none bg-white text-black p-8 rounded-lg shadow-md font-body"
          >
            <ReactMarkdown 
              components={components}
              remarkPlugins={[remarkGfm]}
            >
              {insight.content}
            </ReactMarkdown>
          </div>

          {/* Related Insights Section */}
          {relatedInsights.length > 0 && (
            <div className="mt-24 bg-[#1a0033] py-16">
              <div className="container max-w-6xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-12 text-white">Related Insights</h2>
                {relatedInsightsLoading ? (
                  <div className="text-white/60">Loading related insights...</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {relatedInsights.map((relatedInsight) => (
                      <Link
                        key={relatedInsight.id}
                        to={`/insights/${relatedInsight.slug}`}
                        className="group"
                      >
                        <div className="bg-[#1a0033] rounded-xl overflow-hidden transition-all duration-300 hover:bg-[#2a0043] border border-white/10">
                          <div className="p-6">
                            <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                              {relatedInsight.title}
                            </h3>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Footer */}
          <footer className="mt-16 pt-8 border-t border-[#4c1d95]/50">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    navigator.share({
                      title: insight.title,
                      text: insight.excerpt,
                      url: window.location.href,
                    });
                  }}
                  className="inline-flex items-center px-4 py-2 rounded-full bg-[#4c1d95]/30 text-[#4c1d95] hover:bg-[#4c1d95]/50 transition-colors"
                >
                  <Share2 className="mr-2 h-4 w-4" />
                  Share Article
                </button>
                <Link
                  to="/insights"
                  className="text-[#4c1d95] hover:text-[#4c1d95] transition-colors"
                >
                  More Insights
                </Link>
              </div>
              <a
                href="https://calendly.com/alaa-almallah/call"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 rounded-full bg-[#4c1d95] text-white hover:bg-[#4c1d95] transition-colors"
              >
                Let's Talk
              </a>
            </div>
          </footer>
        </article>
      </div>
    </>
  );
};

function estimateReadTime(content: string): string {
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(wordCount / wordsPerMinute);
  return `${minutes} min read`;
}

export default InsightDetail;
