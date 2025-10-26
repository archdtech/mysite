import axios from 'axios';

// WordPress API endpoints - using direct URLs to avoid environment variable issues
export const BASE_URL = 'https://dimact.com/content/wp-json/wp/v2';
export const SITE_BASE_URL = 'https://dimact.com/content/';
export const PUBLIC_URL = 'https://www.alaaalmallah.com';

// Fallback to mock data when API is unavailable
export const USE_MOCK_DATA = false; // Set to false to use real API calls

// Debug logging
console.log('WordPress API Configuration:', {
  BASE_URL,
  SITE_BASE_URL,
  PUBLIC_URL
});

// Debugging function to log API calls
export const logApiCall = (method: string, endpoint: string) => {
  console.log(`${method} ${BASE_URL}${endpoint}`);
};

// Cache mechanism to prevent excessive API calls
const cache = {
  projects: null as WordPressPage[] | null,
  insights: null as WordPressPost[] | null,
  projectTimestamp: 0,
  insightsTimestamp: 0,
  CACHE_DURATION: 1000 * 60 * 60, // 1 hour
};

export interface WordPressPost {
  id: number;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  slug: string;
  date: string;
  category_names?: string[];
  categories?: number[];
  featured_media: number;
  link: string;
}

export interface WordPressPage {
  id: number;
  title: {
    rendered: string;
    protected?: string;
  };
  content: {
    rendered: string;
    protected?: string;
  };
  excerpt?: {
    rendered: string;
    protected?: string;
  };
  slug: string;
  date: string;
  featured_media: number;
  link: string;
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url: string;
      alt_text?: string;
    }>;
  };
}

export interface WordPressCategory {
  id: number;
  name: string;
  slug: string;
}

// Utility function to extract slug from URL
function extractSlugFromUrl(url: string): string {
  // Remove the base site URL
  const cleanUrl = url.replace(SITE_BASE_URL, '');

  // Split the URL and get the last part (slug)
  const urlParts = cleanUrl.split('/').filter(Boolean);

  // Return the last part as the slug
  return urlParts[urlParts.length - 1];
}

// Utility function to sanitize and validate slugs
function sanitizeSlug(rawSlug: string): string {
  return rawSlug.trim().replace(/^\/+|\/+$/g, '');
}

// Mock data for when API is unavailable
export const MOCK_PROJECTS = [
  {
    id: 1,
    title: { rendered: 'Ultiro - Digital Transformation Platform' },
    content: { rendered: '<p>Ultiro is a comprehensive digital transformation platform designed to help businesses modernize their operations.</p>' },
    excerpt: { rendered: '<p>A cutting-edge digital transformation platform.</p>' },
    featured_media: 123,
    slug: 'ultiro',
    date: '2024-01-15T10:00:00',
    modified: '2024-02-20T14:30:00',
    _embedded: {
      'wp:featuredmedia': [
        {
          source_url: 'https://via.placeholder.com/800x600/2a2a72/ffffff?text=Ultiro'
        }
      ]
    }
  },
  {
    id: 2,
    title: { rendered: 'Nexus - AI-Powered Analytics Suite' },
    content: { rendered: '<p>Nexus is an AI-powered analytics platform that provides real-time insights and predictive modeling capabilities.</p>' },
    excerpt: { rendered: '<p>Advanced analytics with artificial intelligence.</p>' },
    featured_media: 124,
    slug: 'nexus',
    date: '2024-02-10T09:15:00',
    modified: '2024-03-05T11:45:00',
    _embedded: {
      'wp:featuredmedia': [
        {
          source_url: 'https://via.placeholder.com/800x600/722a2a/ffffff?text=Nexus'
        }
      ]
    }
  },
  {
    id: 3,
    title: { rendered: 'Horizon - Cloud Infrastructure Management' },
    content: { rendered: '<p>Horizon provides a unified interface for managing multi-cloud environments with automated scaling and security features.</p>' },
    excerpt: { rendered: '<p>Simplifying cloud infrastructure management.</p>' },
    featured_media: 125,
    slug: 'horizon',
    date: '2024-03-01T08:30:00',
    modified: '2024-03-10T16:20:00',
    _embedded: {
      'wp:featuredmedia': [
        {
          source_url: 'https://via.placeholder.com/800x600/2a722a/ffffff?text=Horizon'
        }
      ]
    }
  },
  {
    id: 4,
    title: { rendered: 'Pulse - Real-time Monitoring System' },
    content: { rendered: '<p>Pulse offers comprehensive monitoring of system performance, user activity, and security events with instant alerts.</p>' },
    excerpt: { rendered: '<p>Keep your finger on the pulse of your systems.</p>' },
    featured_media: 126,
    slug: 'pulse',
    date: '2024-01-25T13:45:00',
    modified: '2024-02-28T09:10:00',
    _embedded: {
      'wp:featuredmedia': [
        {
          source_url: 'https://via.placeholder.com/800x600/722a72/ffffff?text=Pulse'
        }
      ]
    }
  },
  {
    id: 5,
    title: { rendered: 'Quantum - Blockchain Solutions' },
    content: { rendered: '<p>Quantum delivers enterprise-grade blockchain solutions for secure, transparent transactions and smart contracts.</p>' },
    excerpt: { rendered: '<p>Next-generation blockchain technology.</p>' },
    featured_media: 127,
    slug: 'quantum',
    date: '2024-02-05T11:20:00',
    modified: '2024-03-15T10:30:00',
    _embedded: {
      'wp:featuredmedia': [
        {
          source_url: 'https://via.placeholder.com/800x600/2a7272/ffffff?text=Quantum'
        }
      ]
    }
  }
];

export const MOCK_INSIGHTS = [
  {
    id: 101,
    title: { rendered: 'The Future of AI in Business Operations' },
    content: { rendered: '<p>Artificial intelligence is transforming how businesses operate, from customer service to supply chain management.</p>' },
    excerpt: { rendered: '<p>Exploring the impact of AI on modern business.</p>' },
    featured_media: 201,
    slug: 'future-ai-business',
    date: '2024-02-15T09:30:00',
    modified: '2024-03-01T14:15:00',
    categories: [1, 3],
    tags: [5, 8, 12],
    _embedded: {
      'wp:featuredmedia': [
        {
          source_url: 'https://via.placeholder.com/800x450/3a3a82/ffffff?text=AI+Business'
        }
      ],
      'wp:term': [
        [
          { id: 1, name: 'Technology', slug: 'technology' },
          { id: 3, name: 'Business', slug: 'business' }
        ],
        [
          { id: 5, name: 'AI', slug: 'ai' },
          { id: 8, name: 'Innovation', slug: 'innovation' },
          { id: 12, name: 'Digital Transformation', slug: 'digital-transformation' }
        ]
      ]
    }
  },
  {
    id: 102,
    title: { rendered: 'Cybersecurity Best Practices for 2024' },
    content: { rendered: '<p>As threats evolve, organizations must adapt their security strategies to protect sensitive data and systems.</p>' },
    excerpt: { rendered: '<p>Essential security measures for the modern digital landscape.</p>' },
    featured_media: 202,
    slug: 'cybersecurity-best-practices-2024',
    date: '2024-01-20T11:45:00',
    modified: '2024-02-25T16:30:00',
    categories: [1, 4],
    tags: [6, 9, 13],
    _embedded: {
      'wp:featuredmedia': [
        {
          source_url: 'https://via.placeholder.com/800x450/823a3a/ffffff?text=Cybersecurity'
        }
      ],
      'wp:term': [
        [
          { id: 1, name: 'Technology', slug: 'technology' },
          { id: 4, name: 'Security', slug: 'security' }
        ],
        [
          { id: 6, name: 'Cybersecurity', slug: 'cybersecurity' },
          { id: 9, name: 'Risk Management', slug: 'risk-management' },
          { id: 13, name: 'Data Protection', slug: 'data-protection' }
        ]
      ]
    }
  },
  {
    id: 103,
    title: { rendered: 'Cloud Migration Strategies That Work' },
    content: { rendered: '<p>Successful cloud migration requires careful planning, the right tools, and a phased approach.</p>' },
    excerpt: { rendered: '<p>Navigate the complexities of moving to the cloud.</p>' },
    featured_media: 203,
    slug: 'cloud-migration-strategies',
    date: '2024-03-05T10:15:00',
    modified: '2024-03-18T13:20:00',
    categories: [1, 2],
    tags: [7, 10, 14],
    _embedded: {
      'wp:featuredmedia': [
        {
          source_url: 'https://via.placeholder.com/800x450/3a823a/ffffff?text=Cloud+Migration'
        }
      ],
      'wp:term': [
        [
          { id: 1, name: 'Technology', slug: 'technology' },
          { id: 2, name: 'Cloud Computing', slug: 'cloud-computing' }
        ],
        [
          { id: 7, name: 'Cloud', slug: 'cloud' },
          { id: 10, name: 'Migration', slug: 'migration' },
          { id: 14, name: 'Infrastructure', slug: 'infrastructure' }
        ]
      ]
    }
  },
  {
    id: 104,
    title: { rendered: 'The Rise of Low-Code Development Platforms' },
    content: { rendered: '<p>Low-code platforms are democratizing software development and accelerating digital transformation initiatives.</p>' },
    excerpt: { rendered: '<p>How low-code is changing the development landscape.</p>' },
    featured_media: 204,
    slug: 'low-code-development-platforms',
    date: '2024-02-28T14:00:00',
    modified: '2024-03-12T09:45:00',
    categories: [1, 5],
    tags: [11, 15, 16],
    _embedded: {
      'wp:featuredmedia': [
        {
          source_url: 'https://via.placeholder.com/800x450/823a82/ffffff?text=Low+Code'
        }
      ],
      'wp:term': [
        [
          { id: 1, name: 'Technology', slug: 'technology' },
          { id: 5, name: 'Software Development', slug: 'software-development' }
        ],
        [
          { id: 11, name: 'Low-Code', slug: 'low-code' },
          { id: 15, name: 'Rapid Development', slug: 'rapid-development' },
          { id: 16, name: 'Citizen Developers', slug: 'citizen-developers' }
        ]
      ]
    }
  }
];

// WordPress API client
class WordPressAPI {
  private projectsCache: any[] | null = null;
  private insightsCache: any[] | null = null;

  // Generic method to fetch from WordPress API with error handling
  async fetchFromWP(endpoint: string, params: Record<string, any> = {}) {
    try {
      logApiCall('GET', endpoint);
      const url = `${BASE_URL}${endpoint}`;
      const response = await axios.get(url, { params });
      return response.data;
    } catch (error) {
      console.error(`API Error (${endpoint}):`, error);
      throw error;
    }
  }

  // Generic method to make any API request
  async get(endpoint: string, options: { params?: Record<string, any> } = {}) {
    try {
      const url = `${BASE_URL}${endpoint}`;
      const response = await axios.get(url, options);
      return response;
    } catch (error) {
      console.error(`API Error (${endpoint}):`, error);
      throw error;
    }
  }

  // Get WordPress projects (pages)
  async getWordPressProjects() {
    if (USE_MOCK_DATA) {
      console.log('Using mock project data');
      return MOCK_PROJECTS;
    }

    try {
      if (cache.projects && Date.now() - cache.projectTimestamp < cache.CACHE_DURATION) {
        console.log('Using cached projects');
        return cache.projects;
      }

      const data = await this.fetchFromWP('/pages', { per_page: 100 });
      cache.projects = data;
      cache.projectTimestamp = Date.now();
      return data;
    } catch (error) {
      console.error('Error fetching WordPress projects:', error);
      return MOCK_PROJECTS;
    }
  }

  // Alias for getWordPressProjects for compatibility
  async getProjects() {
    return this.getWordPressProjects();
  }

  // Get WordPress insights (posts)
  async getWordPressInsights() {
    if (USE_MOCK_DATA) {
      console.log('Using mock insights data');
      return MOCK_INSIGHTS;
    }

    try {
      if (cache.insights && Date.now() - cache.insightsTimestamp < cache.CACHE_DURATION) {
        console.log('Using cached insights');
        return cache.insights;
      }

      // Add _embed parameter to include featured media and categories in the response
      const data = await this.fetchFromWP('/posts', { 
        per_page: 100,
        _embed: true 
      });
      
      // Process posts to get category names
      if (Array.isArray(data)) {
        for (const post of data) {
          if (post._embedded && post._embedded['wp:term']) {
            // Extract category names from the embedded terms
            post.category_names = post._embedded['wp:term'][0]
              ?.map(term => term.name) || [];
          }
        }
      }
      
      console.log('Fetched WordPress insights with categories:', data);
      
      cache.insights = data;
      cache.insightsTimestamp = Date.now();
      return data;
    } catch (error) {
      console.error('Error fetching WordPress insights:', error);
      return MOCK_INSIGHTS;
    }
  }

  // Alias for getWordPressInsights for compatibility
  async getInsights() {
    return this.getWordPressInsights();
  }

  // Get a specific WordPress project by slug
  async getWordPressProjectBySlug(slug: string) {
    if (USE_MOCK_DATA) {
      console.log(`Using mock project data for slug: ${slug}`);
      return MOCK_PROJECTS.find(p => p.slug === slug) || null;
    }

    try {
      const data = await this.fetchFromWP('/pages', { slug });
      return data && data.length > 0 ? data[0] : null;
    } catch (error) {
      console.error(`Error fetching WordPress project by slug (${slug}):`, error);
      return MOCK_PROJECTS.find(p => p.slug === slug) || null;
    }
  }

  // Alias for getWordPressProjectBySlug for compatibility
  async getPageBySlug(slug: string) {
    return this.getWordPressProjectBySlug(slug);
  }

  // Get a specific WordPress insight by slug
  async getWordPressInsightBySlug(slug: string) {
    if (USE_MOCK_DATA) {
      console.log(`Using mock insight data for slug: ${slug}`);
      return MOCK_INSIGHTS.find(p => p.slug === slug) || null;
    }

    try {
      console.log(`Fetching WordPress insight for slug: ${slug} with embedded media`);
      const data = await this.fetchFromWP('/posts', { 
        slug,
        _embed: true // Include featured media and categories
      });
      
      // Process post to include category names if available
      if (data && data.length > 0) {
        const post = data[0];
        if (post._embedded && post._embedded['wp:term']) {
          // Extract category names from the embedded terms
          post.category_names = post._embedded['wp:term'][0]
            ?.map(term => term.name) || [];
        }
        return post;
      }
      return null;
    } catch (error) {
      console.error(`Error fetching WordPress insight by slug (${slug}):`, error);
      return MOCK_INSIGHTS.find(p => p.slug === slug) || null;
    }
  }

  // Alias for getWordPressInsightBySlug for compatibility
  async getPostBySlug(slug: string) {
    return this.getWordPressInsightBySlug(slug);
  }

  // Get a post by its URL
  async getPostByUrl(url: string) {
    const slug = this.extractSlugFromUrl(url);
    return this.getPostBySlug(slug);
  }

  // Utility function to extract slug from URL
  extractSlugFromUrl(url: string): string {
    // Remove the base site URL
    const cleanUrl = url.replace(SITE_BASE_URL, '');

    // Split the URL and get the last part (slug)
    const urlParts = cleanUrl.split('/').filter(Boolean);

    // Return the last part as the slug
    return urlParts[urlParts.length - 1];
  }
}

// Create an instance of the API client
export const wordpressApi = new WordPressAPI();

// Export the instance as default for backward compatibility
export default wordpressApi;