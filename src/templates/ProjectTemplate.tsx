import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ProjectContent } from '@/types/project';

const ProjectTemplate: React.FC = () => {
  const [relatedProjects, setRelatedProjects] = useState<ProjectContent[]>([]);

  // Load related projects on component mount
  useEffect(() => {
    const loadProjects = async () => {
      try {
        // Import and use getProjectsData from projects.ts
        const { getProjectsData } = await import("@/data/projects");
        const projectsData = await getProjectsData();

        // Filter out current project and get related projects
        // Replace 'project-slug' with your actual project slug
        // Replace 'Design' with your actual project category
        const filteredProjects = projectsData.items
          .filter(project => project.slug !== 'project-slug')
          .filter(project => project.category === 'Design')
          .slice(0, 2);

        setRelatedProjects(filteredProjects);
      } catch (error) {
        console.error("Error loading projects:", error);
      }
    };

    loadProjects();
  }, []);
  
  // Preload images for better user experience
  React.useEffect(() => {
    try {
      // Replace these paths with your actual image paths
      const imagePaths = [
        '/images/projects/project-name/hero.jpg',
        '/images/projects/project-name/image-1.jpg',
        '/images/projects/project-name/image-2.jpg',
        '/images/projects/project-name/image-3.jpg',
        '/images/projects/project-name/image-4.jpg',
        '/images/projects/project-name/logo.jpg',
      ];

      imagePaths.forEach(path => {
        const img = new Image();
        img.src = path;
      });
    } catch (error) {
      console.error('Error preloading images:', error);
    }
  }, []);

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <div className="project-template">
      <Helmet>
        <title>Project Title - Category | Portfolio</title>
        <meta name="description" content="Project Title - Brief description of the project for SEO purposes" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Helmet>

      {/* Hero Section - Primary Color Background */}
      <section className="w-full" style={{ backgroundColor: '#009688' }}>
        <div className="px-12 py-16 md:px-20 md:py-24 max-w-screen-2xl mx-auto">
          <motion.h1 
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-white text-3xl md:text-5xl font-bold leading-tight"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Project Title - Main Headline<br />
            Secondary Headline
          </motion.h1>
          <motion.p 
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.2 }}
            className="text-white/90 text-sm mt-10 max-w-2xl"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            This is the project introduction paragraph. It should provide a brief overview of the project,
            explaining its purpose, context, and significance. This text should be engaging and set the stage
            for the more detailed information that follows.
          </motion.p>
        </div>
      </section>

      {/* Project Overview Section - White Background */}
      <section className="w-full bg-white">
        <div className="px-6 py-10 md:px-10 md:py-12 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-xl font-bold mb-8" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Project Overview</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="uppercase font-bold text-xs mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Project Opportunity</h3>
              <p className="text-sm text-gray-800 mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Describe the challenge or opportunity that this project addressed. What problem needed solving?
                What goals did the client have? What constraints or requirements shaped the project approach?
              </p>

              <h3 className="uppercase font-bold text-xs mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Design Solution</h3>
              <p className="text-sm text-gray-800" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Explain the solution you developed. What was your approach? What key design decisions did you make?
                How did your solution address the challenges outlined above? Highlight the most innovative or
                effective aspects of your design.
              </p>
            </div>

            <div>
              <h3 className="uppercase font-bold text-xs mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Technical Details</h3>
              <p className="text-sm text-gray-800" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Provide more specific details about the implementation. What technologies, tools, or methodologies
                did you use? What technical challenges did you overcome? Include any relevant specifications,
                materials, or technical achievements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <img 
        src="/images/projects/project-name/hero.jpg" 
        alt="Project Hero Image" 
        className="w-full h-auto" 
      />

      {/* Caption for Hero Image */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            This caption explains the hero image above. It can provide context, highlight specific elements,
            or explain the significance of what's shown. Keep it concise but informative.
          </p>
        </div>
      </section>

      {/* Two-column layout for project images */}
      <div className="grid grid-cols-1 md:grid-cols-2 w-full">
        <img src="/images/projects/project-name/image-1.jpg" alt="Project image 1 description" className="w-full h-auto" />
        <img src="/images/projects/project-name/image-2.jpg" alt="Project image 2 description" className="w-full h-auto" />
      </div>

      {/* Key Features Section - White Background */}
      <section className="w-full bg-white">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold mb-10" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Key Features</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Feature One</h3>
              <p className="text-sm text-gray-800 mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Description of the first key feature. Explain what it is, why it matters, and how it benefits the user or client.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Feature Two</h3>
              <p className="text-sm text-gray-800 mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Description of the second key feature. Explain what it is, why it matters, and how it benefits the user or client.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Feature Three</h3>
              <p className="text-sm text-gray-800 mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Description of the third key feature. Explain what it is, why it matters, and how it benefits the user or client.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width image */}
      <img src="/images/projects/project-name/image-3.jpg" alt="Project image 3 description" className="w-full h-auto" />

      {/* Results Section - Accent Color Background */}
      <section className="w-full" style={{ backgroundColor: '#f5f5f5' }}>
        <div className="px-12 py-16 md:px-20 md:py-24 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold mb-8" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Results & Impact</h2>
          
          <p className="text-gray-800 mb-8 max-w-3xl" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Describe the outcomes of the project. What results were achieved? How did the solution perform?
            Include any metrics, feedback, or testimonials that demonstrate success. Explain the impact on the client's
            business or on the end users.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Quantitative Results</h3>
              <ul className="list-disc pl-5 text-sm text-gray-800" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                <li className="mb-2">Specific metric or achievement #1</li>
                <li className="mb-2">Specific metric or achievement #2</li>
                <li className="mb-2">Specific metric or achievement #3</li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Client Feedback</h3>
              <blockquote className="italic text-sm text-gray-800 border-l-4 border-gray-300 pl-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                "Include a testimonial or quote from the client about the project. This adds credibility and a human element to the case study."
                <footer className="mt-2 text-gray-600 not-italic">— Client Name, Position</footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Two-column layout for additional images */}
      <div className="grid grid-cols-1 md:grid-cols-2 w-full">
        <img src="/images/projects/project-name/image-4.jpg" alt="Project image 4 description" className="w-full h-auto" />
        <div className="bg-black p-12 flex items-center justify-center">
          <p className="text-white text-center max-w-md" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            This space can be used for an important quote, a key takeaway, or a call to action.
            It creates visual contrast and draws attention to an important message.
          </p>
        </div>
      </div>

      {/* Conclusion Section */}
      <section className="w-full bg-white">
        <div className="px-12 py-16 md:px-20 md:py-24 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold mb-8" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Conclusion</h2>
          
          <p className="text-gray-800 mb-8 max-w-3xl" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Summarize the project, reiterating the key challenges, solutions, and results. Reflect on what was learned
            or what makes this project special. You might also mention any future plans or potential extensions of the work.
          </p>
        </div>
      </section>

      {/* Related Projects Section */}
      <section className="w-full bg-gray-100">
        <div className="px-12 py-16 md:px-20 md:py-24 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold mb-12" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Related Projects</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedProjects.map((project) => (
              <Link key={project.slug} to={`/projects/${project.slug}`} className="group block">
                <div className="relative aspect-video overflow-hidden bg-gray-200 rounded-lg">
                  {project.thumbnail ? (
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                      <span className="text-gray-500" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>No image available</span>
                    </div>
                  )}
                </div>
                <h3 className="mt-4 text-lg font-bold group-hover:text-blue-600 transition-colors" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-gray-600" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {typeof project.category === 'string' ? project.category : 
                   Array.isArray(project.category) ? project.category[0] : 'Uncategorized'}
                </p>
              </Link>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link 
              to="/projects" 
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="w-full bg-black text-white">
        <div className="px-12 py-16 md:px-20 md:py-24 max-w-screen-2xl mx-auto">
          <h2 className="text-white text-2xl md:text-3xl font-bold mb-8" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Let's Work Together</h2>
          
          <p className="text-white/80 mb-12 max-w-2xl" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Interested in discussing a project similar to this one? I'd love to hear about your ideas and see how we can collaborate.
          </p>
          
          <Link 
            to="/contact" 
            className="inline-block px-6 py-3 bg-white text-black rounded-md hover:bg-gray-200 transition-colors"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ProjectTemplate;
