import { WPProjectType } from '@/types'; 

interface WordPressAPIConfig {
  BASE_URL: string;
  SITE_BASE_URL: string;
  PUBLIC_URL: string;
}

class WordPressAPI {
  private baseUrl: string;
  private siteBaseUrl: string;
  private publicUrl: string;

  constructor() {
    // Get configuration from environment variables
    this.baseUrl = import.meta.env.VITE_WORDPRESS_BASE_URL || 'https://dimact.com/content/wp-json/wp/v2';
    this.siteBaseUrl = import.meta.env.VITE_SITE_BASE_URL || 'https://dimact.com/content/';
    this.publicUrl = import.meta.env.VITE_PUBLIC_URL || 'https://www.alaaalmallah.com';

    // Log configuration
    console.log('WordPress API Configuration:', {
      BASE_URL: this.baseUrl,
      SITE_BASE_URL: this.siteBaseUrl,
      PUBLIC_URL: this.publicUrl
    });
  }

  // Log API calls for debugging
  private logAPICall(method: string, endpoint: string, fullUrl: string) {
    console.log('WordPress API Call:', {
      method,
      endpoint,
      fullUrl,
      timestamp: new Date().toISOString()
    });
  }

  // Fetch data from WordPress API
  async fetchFromWP(endpoint: string): Promise<any> {
    const url = `${this.baseUrl}${endpoint}`;
    this.logAPICall('GET', endpoint, url);
    
    try {
      // Add mode: 'cors' and necessary headers to handle CORS
      const response = await fetch(url, {
        method: 'GET',
        mode: 'cors',
        headers: {
          'Accept': 'application/json',
        }
      });
      
      if (!response.ok) {
        throw new Error(`WordPress API error: ${response.status} ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching from WordPress API (${endpoint}):`, error);
      
      // Try alternate API endpoint if the original fails
      if (this.baseUrl.includes('alaaalmallah.com')) {
        console.log('Attempting to use fallback WordPress API endpoint...');
        const fallbackUrl = 'https://dimact.com/content/wp-json/wp/v2';
        const fallbackEndpointUrl = `${fallbackUrl}${endpoint}`;
        
        try {
          this.logAPICall('GET', endpoint, fallbackEndpointUrl);
          const fallbackResponse = await fetch(fallbackEndpointUrl, {
            method: 'GET',
            mode: 'cors',
            headers: {
              'Accept': 'application/json',
            }
          });
          if (fallbackResponse.ok) {
            return await fallbackResponse.json();
          }
        } catch (fallbackError) {
          console.log('Fallback API also failed, using mock data');
        }
      }
      
      // Return mock data for development
      console.log('Returning mock data for endpoint:', endpoint);
      return this.getMockProjects();
    }
  }
  
  // Mock data for development when API is unavailable
  private getMockProjects() {
    const currentDate = new Date().toISOString();
    return [
      {
        id: 1001,
        title: { rendered: 'Mock Project 1' },
        content: { 
          rendered: `<p>This is a mock project due to API connection issues.</p><img src='https://via.placeholder.com/800x600/2a2a72/ffffff?text=Mock+Project+1'>` 
        },
        excerpt: { rendered: 'Mock project content' },
        slug: 'mock-project-1',
        date: currentDate,
        modified: currentDate
      },
      {
        id: 1002,
        title: { rendered: 'Mock Project 2' },
        content: { 
          rendered: `<p>Another mock project with placeholder content.</p><img src='https://via.placeholder.com/800x600/722a72/ffffff?text=Mock+Project+2'>` 
        },
        excerpt: { rendered: 'Another mock project' },
        slug: 'mock-project-2',
        date: currentDate,
        modified: currentDate
      }
    ];
  }

  // Parse WordPress page content to extract project metadata
  private parseProjectContent(page: any): WPProjectType {
    // Handle null/undefined input gracefully
    if (!page) {
      console.log('Warning: Received null or undefined page object');
      return this.createDefaultProject();
    }

    const { id = 0, slug = 'unknown' } = page;
    const title = page.title?.rendered || 'Untitled Project';
    const content = page.content?.rendered || '';
    
    // Validate content to prevent substring errors
    if (!content) {
      console.log('Warning: Empty content for project:', title);
      return this.createDefaultProject(id, title, slug);
    }
    
    try {
      console.log('Title:', title);
      console.log('Slug:', slug);
      console.log('Content Length:', content ? content.length : 0);
      
      // Only try to get content preview if content exists
      if (content && content.length > 0) {
        console.log('Content Preview:', content.substring(0, 150) + '...');
      } else {
        console.log('Content Preview: [Empty content]');
      }
      
      // Extract image from content - safely
      const imgMatch = content ? content.match(/<img[^>]+src="([^">]+)"/) : null;
      const videoMatch = content ? content.match(/<video[^>]+src="([^">]+)"/) : null;
      const imgCount = content ? (content.match(/<img/g) || []).length : 0;
      console.log('Images in Content:', imgCount);

      console.log('Parsing Project Content:', { id, title, contentLength: content ? content.length : 0, slug });
      
      // Extract metadata from content
      const heroImage = imgMatch ? imgMatch[1] : null;
      const video = videoMatch ? videoMatch[1] : null;
      
      // Create project metadata
      const project: WPProjectType = {
        id,
        title,
        slug,
        content,
        excerpt: page.excerpt?.rendered || '',
        featuredMedia: page.featured_media || 0,
        date: page.date || '',
        modified: page.modified || '',
        technologies: ['React'], // Default technology
        category: 'Development', // Default category
        hasDescription: content ? content.length > 200 : false,
        heroImage,
        thumbnail: heroImage || 'https://dimact.com/content/wp-content/uploads/2024/12/b832a49b608e71612a6a1d894df70f3f.jpg',
        galleryCount: imgCount,
        githubUrl: null,
        liveUrl: video || heroImage || null,
        video,
        tags: []
      };
      
      console.log('Extracted Project Metadata:', {
        technologies: project.technologies,
        category: project.category,
        hasDescription: project.hasDescription,
        heroImage: project.heroImage,
        thumbnail: project.thumbnail,
        galleryCount: project.galleryCount,
        githubUrl: project.githubUrl,
        liveUrl: project.liveUrl,
        video: project.video,
        tags: project.tags
      });
      
      return project;
    } catch (error) {
      console.error('Error parsing project content:', error);
      return this.createDefaultProject(id, title, slug);
    }
  }
  
  // Create a default project when parsing fails
  private createDefaultProject(id = 0, title = 'Untitled Project', slug = 'unknown'): WPProjectType {
    return {
      id,
      title,
      slug,
      content: '',
      excerpt: '',
      featuredMedia: 0,
      date: '',
      modified: '',
      technologies: ['React'],
      category: 'Development',
      hasDescription: false,
      heroImage: null,
      thumbnail: 'https://dimact.com/content/wp-content/uploads/2024/12/b832a49b608e71612a6a1d894df70f3f.jpg',
      galleryCount: 0,
      githubUrl: null,
      liveUrl: null,
      video: null,
      tags: []
    };
  }

  // Get WordPress projects
  async getWordPressProjects(): Promise<WPProjectType[]> {
    try {
      // Fetch pages from WordPress
      const pages = await this.fetchFromWP('/pages');
      console.log('Raw Pages:', pages);
      
      if (!pages || !Array.isArray(pages)) {
        console.error('Invalid WordPress API response:', pages);
        return [];
      }
      
      // Parse pages to extract project data
      const projects = pages.map((page: any) => {
        if (!page) {
          console.log('Skipping null/undefined page');
          return null;
        }
        console.log('WordPress Page Analysis:', page.id);
        return this.parseProjectContent(page);
      }).filter(Boolean) as WPProjectType[]; // Filter out null values
      
      console.log('WordPress projects loaded:', projects.length);
      return projects;
    } catch (error) {
      console.error('Error fetching WordPress projects:', error);
      return [];
    }
  }
}

// Create and export API instance
export const wordpressApi = new WordPressAPI();
