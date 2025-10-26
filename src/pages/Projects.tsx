// @ts-nocheck
/** @jsxImportSource react */
import { useState, useEffect, lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ProjectContent } from '@/types/project';
import { isReplit, getAssetBaseUrl, fixImageUrl } from '@/utils/portfolio-utils';
import { getPortfolioFolders } from '@/utils/portfolio-utils';
import { ImageWithFallback } from '@/components/shared/ImageWithFallback';

// Lazy load the PortfolioGalleryMain component
const PortfolioGalleryMain = lazy(() => import('@/components/portfolio/PortfolioGallery').then(module => ({
  default: module.PortfolioGalleryMain
})));

// Helper function to safely get a substring from potentially undefined content
const safeSubstring = (text: string | undefined | null, start: number, length?: number): string => {
  if (!text) return '';
  return length ? text.substring(start, start + length) : text.substring(start);
};

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

export default function Projects() {
  const [projects, setProjects] = useState<ProjectContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [categories, setCategories] = useState(['All']);
  const [imageFallbackUrl, setImageFallbackUrl] = useState('/placeholder.svg');
  
  // Portfolio state
  const [portfolioFolders, setPortfolioFolders] = useState<string[]>([]);
  const [loadingPortfolio, setLoadingPortfolio] = useState(true);
  const [portfolioError, setPortfolioError] = useState<string | null>(null);
  const [showPortfolio, setShowPortfolio] = useState(false);

  useEffect(() => {
    // Set up the correct fallback image URL based on environment
    const baseUrl = getAssetBaseUrl();
    setImageFallbackUrl(`${baseUrl}/placeholder.svg`);

    // Preload the fallback image
    const img = new Image();
    img.src = `${baseUrl}/placeholder.svg`;

    // Function to load projects
    const loadProjects = async () => {
      try {
        setLoading(true);

        // First load local projects
        const { getProjectsData } = await import('@/data/projects');
        const localProjects = await getProjectsData();

        // Set initial projects from local data
        setProjects(localProjects.items);

        // Extract categories from projects
        const projectCategories = new Set<string>(['All']);
        localProjects.items.forEach(project => {
          if (typeof project.category === 'string') {
            projectCategories.add(project.category);
          } else if (Array.isArray(project.category)) {
            project.category.forEach(cat => projectCategories.add(cat));
          } else if (project.categories && Array.isArray(project.categories)) {
            project.categories.forEach(cat => projectCategories.add(cat));
          }
        });

        setCategories(Array.from(projectCategories));
        setLoading(false);
      } catch (err) {
        console.error('Error loading projects:', err);
        setError('Failed to load projects. Please try again later.');
        setLoading(false);
      }
    };

    // Load projects immediately
    loadProjects();

    // Load portfolio folders after a delay to prioritize main content
    const portfolioTimer = setTimeout(() => {
      loadPortfolioFolders();
    }, 1000); // 1 second delay

    return () => {
      clearTimeout(portfolioTimer);
    };
  }, []);

  // Load portfolio folders
  const loadPortfolioFolders = async () => {
    setLoadingPortfolio(true);
    setPortfolioError(null);
    
    try {
      console.log('Projects: Loading portfolio folders');
      const folders = await getPortfolioFolders();
      
      if (folders && folders.length > 0) {
        console.log('Projects: Portfolio folders loaded successfully:', folders);
        setPortfolioFolders(folders);
        setShowPortfolio(true);
      } else {
        console.warn('Projects: No portfolio folders returned, will retry after delay');
        
        // Set a temporary message
        setPortfolioError('Loading portfolio categories...');
        
        // Retry after a short delay
        setTimeout(async () => {
          try {
            console.log('Projects: Retrying portfolio folder load');
            const retryFolders = await getPortfolioFolders();
            
            if (retryFolders && retryFolders.length > 0) {
              console.log('Projects: Retry successful, folders:', retryFolders);
              setPortfolioFolders(retryFolders);
              setShowPortfolio(true);
              setPortfolioError(null);
            } else {
              console.error('Projects: Retry failed, no folders returned');
              setPortfolioError('Unable to load portfolio categories. Please try again.');
            }
          } catch (retryError) {
            console.error('Projects: Error during retry:', retryError);
            setPortfolioError('Failed to load portfolio items. Please try again later.');
          } finally {
            setLoadingPortfolio(false);
          }
        }, 3000); // 3 second delay before retry
        
        // Don't set loading to false here, as we're still retrying
        return;
      }
    } catch (error) {
      console.error('Projects: Error loading portfolio folders:', error);
      setPortfolioError('Failed to load portfolio items. Please try again later.');
    } finally {
      // Only set loading to false if we didn't enter the retry path
      setLoadingPortfolio(false);
    }
  };

  // Preload project images for better user experience
  useEffect(() => {
    if (projects.length > 0) {
      projects.forEach(project => {
        if (project.thumbnail) {
          const img = new Image();
          img.src = project.thumbnail;
        }
      });
    }
  }, [projects]);

  // Improved category filtering
  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(project => {
        // Handle different category formats
        if (typeof project.category === 'string') {
          return project.category.toLowerCase() === selectedCategory.toLowerCase();
        } else if (Array.isArray(project.category)) {
          return project.category.some(cat => cat.toLowerCase() === selectedCategory.toLowerCase());
        } else if (project.categories && Array.isArray(project.categories)) {
          return project.categories.some(cat => cat.toLowerCase() === selectedCategory.toLowerCase());
        }
        return false;
      });

  // Loading skeleton component for projects
  const ProjectSkeleton = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {[1, 2, 3, 4].map((_, index) => (
        <div key={index} className="animate-pulse">
          <div className="aspect-video bg-purple-900/20 rounded-xl mb-4"></div>
          <div className="h-6 bg-purple-900/20 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-purple-900/20 rounded w-1/4"></div>
        </div>
      ))}
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1a0033] py-20">
        <div className="container max-w-7xl mx-auto px-4 pt-20">
          <div className="h-24 bg-purple-900/20 rounded w-1/2 mb-20"></div>
          <div className="flex items-center space-x-8 border-y border-border py-4 mb-12">
            {categories.map((_, index) => (
              <div key={index} className="h-6 bg-purple-900/20 rounded w-20"></div>
            ))}
          </div>
          <ProjectSkeleton />
        </div>
      </div>
    );
  }

  if (error || !projects || projects.length === 0) {
    return (
      <div className="min-h-screen py-20 flex items-center justify-center bg-[#1a0033] p-4 text-center">
        <div className="max-w-xl">
          <div className="text-red-500 text-2xl mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            {error ? 'Failed to Load Projects' : 'No Projects Available'}
          </div>
          <div className="text-muted-foreground mb-8" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            {error || 'There are currently no projects to display. Please check back later.'}
          </div>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1a0033]">
      <Helmet>
        <title>Projects | Portfolio</title>
        <meta name="description" content="Explore my creative projects and design work" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Helmet>

      {/* Header */}
      <div className="container max-w-7xl mx-auto px-4 pt-20">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-heading text-[120px] leading-none tracking-tighter text-foreground" 
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          PROJECTS
        </motion.h1>
      </div>

      {/* Category Filters */}
      <div className="container max-w-7xl mx-auto px-4 mb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 md:gap-6"
        >
          {categories.map(category => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className={`relative px-4 py-2 rounded-full transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'text-muted-foreground hover:text-foreground/80 hover:bg-primary/5'
              }`}
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              {category.toUpperCase()}
              {selectedCategory === category && (
                <motion.span 
                  layoutId="categoryIndicator"
                  className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full" 
                />
              )}
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Projects Grid */}
      <div className="container max-w-7xl mx-auto px-4 pb-20">
        {/* Regular Projects */}
        {filteredProjects.length === 0 && selectedCategory === 'All' ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-muted-foreground py-20" 
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            No projects found in the selected category.
          </motion.div>
        ) : (
          <>
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence>
                {filteredProjects.map((project) => {
                  // Skip rendering projects with undefined slugs
                  if (!project.slug) {
                    console.warn('Project with undefined slug found:', project);
                    return null;
                  }

                  return (
                    <motion.div
                      key={project.slug || `project-${Math.random()}`}
                      variants={itemVariants}
                      layout
                      className="group relative overflow-hidden rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col bg-card"
                      whileHover={{
                        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                      }}
                    >
                      <Link 
                        to={`/projects/${project.slug}`} 
                        className="absolute inset-0 z-10"
                      >
                        <span className="sr-only">View {project.title} details</span>
                      </Link>
                      
                      {/* Image Container */}
                      <div className="relative aspect-video overflow-hidden">
                        {project.thumbnail ? (
                          <ImageWithFallback
                            src={project.thumbnail}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            fallbackSrc="/images/portfolio/placeholder.svg"
                            aspectRatio="16/9"
                            objectFit="cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-purple-900/50 to-purple-800/50 flex items-center justify-center">
                            <span className="text-white text-lg font-medium">{project.title}</span>
                          </div>
                        )}
                      </div>
                      
                      {/* Content Below Image */}
                      <div className="p-5 flex-grow">
                        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-300" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                          {project.title}
                        </h3>
                        <p className="text-muted-foreground text-sm line-clamp-2 mb-3">
                          {safeSubstring(project.description, 0, 120)}
                        </p>
                        
                        {/* Categories - Deduplicated */}
                        <div className="flex flex-wrap gap-2 mt-3">
                          {(() => {
                            // Create a Set to store unique categories
                            const uniqueCategories = new Set();
                            
                            // Process project.category (string or array)
                            if (project.category) {
                              if (Array.isArray(project.category)) {
                                project.category.forEach(cat => uniqueCategories.add(cat));
                              } else if (typeof project.category === 'string') {
                                uniqueCategories.add(project.category);
                              }
                            }
                            
                            // Process project.categories (array)
                            if (project.categories && Array.isArray(project.categories)) {
                              project.categories.forEach(cat => uniqueCategories.add(cat));
                            }
                            
                            // Convert Set to Array and render
                            return Array.from(uniqueCategories).map(cat => (
                              <span 
                                key={cat} 
                                className="inline-block px-2 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium"
                              >
                                {cat}
                              </span>
                            ));
                          })()}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </>
        )}
      </div>

      {/* Portfolio Section */}
      <div id="portfolio" className="container max-w-7xl mx-auto px-4 py-20 border-t border-border">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="font-heading text-5xl md:text-6xl lg:text-7xl mb-12 tracking-tighter text-foreground" 
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          PORTFOLIO
        </motion.h2>
        
        {loadingPortfolio ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : portfolioError ? (
          <div className="text-center py-12">
            <p className="text-red-500">{portfolioError}</p>
            <button 
              onClick={loadPortfolioFolders} 
              className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Try Again
            </button>
          </div>
        ) : showPortfolio && portfolioFolders && portfolioFolders.length > 0 ? (
          <Suspense fallback={
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          }> 
            <PortfolioGalleryMain 
              folders={portfolioFolders} 
              navigateToDetailPage={true} 
              showFolders={true} 
            />
          </Suspense>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>No portfolio items found</h3>
            <p className="mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Please check back later for updates.</p>
            <button 
              onClick={loadPortfolioFolders} 
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Refresh Portfolio
            </button>
          </div>
        )}
      </div>

      {/* Contact Section */}
      <div className="container max-w-7xl mx-auto px-4 py-32">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="font-heading text-[120px] leading-none tracking-tighter text-foreground" 
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          LET'S TALK
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-8 text-muted-foreground max-w-xl font-medium" 
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          AND CREATE SOMETHING THAT STANDS OUT
        </motion.p>
      </div>
    </div>
  );
}