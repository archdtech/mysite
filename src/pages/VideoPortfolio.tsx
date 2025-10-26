/** @jsxImportSource react */
// @ts-nocheck
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ProjectContent } from '@/types/project';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const VideoPortfolio = () => {
  const [projects, setProjects] = React.useState<ProjectContent[]>([]);
  const [isVideoLoaded, setIsVideoLoaded] = React.useState(false);

  // Load projects on component mount
  React.useEffect(() => {
    const loadProjects = async () => {
      try {
        // Import and use getProjectsData from projects.ts
        const { getProjectsData } = await import("@/data/projects");
        const projectsData = await getProjectsData();

        // Filter out current project and get related projects
        const filteredProjects = projectsData.items
          .filter(project => project.slug !== 'video-portfolio')
          .filter(project => 
            project.category?.includes('Digital') || 
            project.category?.includes('Design') || 
            project.category?.includes('Strategy')
          )
          .slice(0, 2);

        setProjects(filteredProjects);
      } catch (error) {
        console.error("Error loading projects:", error);
      }
    };

    loadProjects();
  }, []);

  // Handle video loading
  const handleVideoLoaded = () => {
    setIsVideoLoaded(true);
    console.log("Video loaded successfully");
  };

  return (
    <div className="video-portfolio">
      <Helmet>
        <title>Video Portfolio - Digital Architecture & Product Design | Portfolio</title>
        <meta name="description" content="A showcase of digital architecture, product design, and strategic projects demonstrating expertise in creating comprehensive digital solutions." />
      </Helmet>

      {/* Hero Section - Dark Background */}
      <section className="w-full" style={{ backgroundColor: '#1a1a1a' }}>
        <div className="px-6 py-12 md:px-12 md:py-20 max-w-screen-2xl mx-auto">
          <h1 className="text-white text-3xl md:text-5xl font-bold font-sans leading-tight">
            Digital Architecture &<br />
            Product Design Portfolio
          </h1>
          <p className="text-white/90 text-sm mt-6 max-w-2xl font-body">
            A comprehensive showcase of digital strategy, product design, and development projects. This video portfolio demonstrates expertise in creating innovative digital solutions that drive business outcomes.
          </p>
        </div>
      </section>

      {/* Video Section - Full Width */}
      <section className="w-full bg-black">
        <div className="relative w-full" style={{ paddingBottom: '56.25%' /* 16:9 aspect ratio */ }}>
          {!isVideoLoaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
              <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-white"></div>
            </div>
          )}
          <video 
            className={`absolute inset-0 w-full h-full object-cover ${isVideoLoaded ? 'opacity-100' : 'opacity-0'}`}
            controls
            preload="metadata"
            playsInline
            onLoadedData={handleVideoLoaded}
            poster="/images/projects/video-portfolio/video-thumbnail.jpg"
          >
            <source src="/videos/portfolio-showcase.mp4" type="video/mp4" />
            <p className="text-white text-center p-4 font-body">Your browser does not support the video tag.</p>
          </video>
        </div>
      </section>

      {/* Project Overview Section */}
      <section className="w-full bg-white">
        <div className="px-6 py-12 md:px-12 md:py-16 max-w-screen-2xl mx-auto">
          <h2 className="text-gray-900 text-2xl md:text-3xl font-bold font-sans mb-8">Portfolio Overview</h2>
          
          <p className="text-sm text-gray-800 mb-6 max-w-3xl font-body">
            This video portfolio showcases a diverse range of projects spanning digital architecture, product design, 
            and strategic development. Each project demonstrates a commitment to creating innovative solutions that 
            align with business objectives while delivering exceptional user experiences.
          </p>
          
          <p className="text-sm text-gray-800 mb-10 max-w-3xl font-body">
            The featured work represents collaborations with clients across various industries, highlighting 
            adaptability and expertise in addressing unique challenges through thoughtful digital solutions.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold font-sans mb-4 text-gray-900">Digital Architect</h3>
              <ul className="space-y-4">
                <li>
                  <span className="font-bold text-sm uppercase font-sans block mb-1 text-gray-900">DIGITAL STRATEGY</span>
                  <p className="text-sm text-gray-700 font-body">Developing comprehensive digital roadmaps that align with business objectives and market opportunities.</p>
                </li>
                <li>
                  <span className="font-bold text-sm uppercase font-sans block mb-1 text-gray-900">PRODUCT DESIGN</span>
                  <p className="text-sm text-gray-700 font-body">Creating intuitive, user-centered products that solve real problems and deliver exceptional experiences.</p>
                </li>
                <li>
                  <span className="font-bold text-sm uppercase font-sans block mb-1 text-gray-900">VISUAL ANALYTICS</span>
                  <p className="text-sm text-gray-700 font-body">Transforming complex data into clear, actionable insights through thoughtful visualization and interpretation.</p>
                </li>
              </ul>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold font-sans mb-4 text-gray-900">Product Management & Design</h3>
              <ul className="space-y-4">
                <li>
                  <span className="font-bold text-sm uppercase font-sans block mb-1 text-gray-900">MAPPING INTERACTIONS</span>
                  <p className="text-sm text-gray-700 font-body">Analyzing user journeys and touchpoints to identify opportunities for improvement and innovation.</p>
                </li>
                <li>
                  <span className="font-bold text-sm uppercase font-sans block mb-1 text-gray-900">SHAPING PRODUCTS & EXPERIENCES</span>
                  <p className="text-sm text-gray-700 font-body">Crafting digital solutions that balance user needs, business requirements, and technical feasibility.</p>
                </li>
                <li>
                  <span className="font-bold text-sm uppercase font-sans block mb-1 text-gray-900">REALIZING OUTCOMES</span>
                  <p className="text-sm text-gray-700 font-body">Delivering measurable results through strategic implementation and continuous optimization.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="w-full bg-gray-100">
        <div className="px-6 py-12 md:px-12 md:py-16 max-w-screen-2xl mx-auto">
          <h2 className="text-gray-900 text-2xl md:text-3xl font-bold font-sans mb-8">Services & Capabilities</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold font-sans mb-3 text-gray-900">Develop & Deliver</h3>
              <ul className="space-y-3">
                <li>
                  <span className="font-bold text-sm font-sans block mb-1 text-gray-900">Digital Strategy</span>
                  <p className="text-sm text-gray-700 font-body">Comprehensive planning for digital transformation and growth.</p>
                </li>
                <li>
                  <span className="font-bold text-sm font-sans block mb-1 text-gray-900">Business Automation</span>
                  <p className="text-sm text-gray-700 font-body">Streamlining operations through intelligent process automation.</p>
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold font-sans mb-3 text-gray-900">Marketing Strategy</h3>
              <ul className="space-y-3">
                <li>
                  <span className="font-bold text-sm font-sans block mb-1 text-gray-900">Brand Experiences</span>
                  <p className="text-sm text-gray-700 font-body">Creating cohesive brand narratives across digital touchpoints.</p>
                </li>
                <li>
                  <span className="font-bold text-sm font-sans block mb-1 text-gray-900">Digital Campaigns</span>
                  <p className="text-sm text-gray-700 font-body">Data-driven marketing initiatives that drive engagement and conversion.</p>
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold font-sans mb-3 text-gray-900">Digital Assets</h3>
              <ul className="space-y-3">
                <li>
                  <span className="font-bold text-sm font-sans block mb-1 text-gray-900">Applications</span>
                  <p className="text-sm text-gray-700 font-body">Custom software solutions tailored to specific business needs.</p>
                </li>
                <li>
                  <span className="font-bold text-sm font-sans block mb-1 text-gray-900">Websites</span>
                  <p className="text-sm text-gray-700 font-body">High-performance, responsive web experiences that drive results.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="w-full bg-white">
        <div className="px-6 py-12 md:px-12 md:py-16 max-w-screen-2xl mx-auto">
          <h2 className="text-gray-900 text-2xl md:text-3xl font-bold font-sans mb-8">Approach & Methodology</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="text-sm text-gray-800 mb-6 font-body">
                My approach combines strategic thinking with hands-on execution, ensuring that every project 
                delivers tangible value. I work collaboratively with clients to understand their unique challenges 
                and opportunities, then develop tailored solutions that drive meaningful outcomes.
              </p>
              
              <p className="text-sm text-gray-800 font-body">
                Each project begins with thorough research and discovery, followed by iterative design and 
                development processes that incorporate regular feedback and refinement. This methodology 
                ensures that the final deliverables not only meet but exceed expectations.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold font-sans mb-4 text-gray-900">Process Highlights</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="text-blue-500 mt-0.5 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-sm text-gray-700 font-body">User-centered design principles guide all product development</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-500 mt-0.5 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-sm text-gray-700 font-body">Data-informed decision making at every stage</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-500 mt-0.5 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-sm text-gray-700 font-body">Agile methodologies for efficient, iterative development</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-500 mt-0.5 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-sm text-gray-700 font-body">Continuous optimization based on performance metrics</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects Section */}
      <section className="w-full bg-gray-100">
        <div className="px-6 py-12 md:px-12 md:py-16 max-w-screen-2xl mx-auto">
          <h2 className="text-gray-900 text-2xl md:text-3xl font-bold font-sans mb-8">Related Projects</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {projects.map((project, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md group">
                <Link to={`/projects/${project.slug}`} className="block">
                  <div className="relative overflow-hidden" style={{ paddingBottom: '56.25%' /* 16:9 aspect ratio */ }}>
                    <img 
                      src={project.thumbnail} 
                      alt={project.title} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        console.error(`Error loading image: ${target.src}`);
                        // Replace extension if needed
                        if (target.src.endsWith('.jpg')) {
                          target.src = target.src.replace('.jpg', '.png');
                        } else {
                          target.src = '/images/placeholder.png';
                        }
                        target.onerror = null;
                      }}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-white font-medium px-4 py-2 bg-black bg-opacity-50 rounded">View Project</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold font-sans text-gray-900 mb-2">{project.title}</h3>
                    <p className="text-sm text-gray-600 font-body">{project.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {Array.isArray(project.category) ? (
                        project.category.map((cat, i) => (
                          <span key={i} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">
                            {cat}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">
                          {project.category}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-white py-8 border-t border-gray-200">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm text-gray-600 font-body"> 2024 Digital Portfolio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default VideoPortfolio;
