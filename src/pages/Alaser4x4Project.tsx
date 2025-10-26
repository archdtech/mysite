/** @jsxImportSource react */
// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { ProjectContent } from '@/types/project';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Alaser4x4Project: React.FC = () => {
  const [projects, setProjects] = useState<ProjectContent[]>([]);

  // Load projects on component mount
  useEffect(() => {
    const loadProjects = async () => {
      try {
        // Import and use getProjectsData from projects.ts
        const { getProjectsData } = await import("@/data/projects");
        const projectsData = await getProjectsData();

        // Filter out current project and get related projects
        const filteredProjects = projectsData.items
          .filter(project => project.slug !== 'alaser4x4')
          .filter(project => project.category === 'Branding' || project.category === 'Design')
          .slice(0, 2);

        setProjects(filteredProjects);
      } catch (error) {
        console.error("Error loading projects:", error);
      }
    };

    loadProjects();
  }, []);
  
  React.useEffect(() => {
    // Preload images
    try {
      const imagePaths = [
        '/images/projects/Alaser4x4/alaser background.jpg',
        '/images/projects/Alaser4x4/alaser close up logo.jpg',
        '/images/projects/Alaser4x4/alaser sketch.png',
        '/images/projects/Alaser4x4/alaserlogofinal.jpg',
        '/images/projects/Alaser4x4/alaserstationary.jpg',
        '/images/projects/Alaser4x4/alaserweb.jpg',
        '/images/projects/Alaser4x4/car ALASER brand.jpg'
      ];

      imagePaths.forEach(path => {
        const img = new Image();
        img.src = path;
        console.log(`Image loaded: ${path}`);
      });
    } catch (error) {
      console.error('Error preloading images:', error);
    }
  }, []);

  return (
    <div className="alaser4x4-project">
      <Helmet>
        <title>Alaser4x4 - Branding & Identity Design | Portfolio</title>
        <meta name="description" content="Alaser4x4 - Full branding and website design for an automotive modification company specializing in desert racing vehicles" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&display=swap" rel="stylesheet" />
      </Helmet>

      {/* Hero Section - Dark Background */}
      <section className="w-full" style={{ backgroundColor: '#1a1a1a' }}>
        <div className="px-12 py-16 md:px-20 md:py-24 max-w-screen-2xl mx-auto">
          <h1 className="text-white text-3xl md:text-5xl font-bold leading-tight">
            Alaser4x4 - Full Branding & Identity<br />
            For Automotive Modification
          </h1>
          <p className="text-white/90 text-sm mt-10 max-w-2xl">
            Creating a comprehensive branding solution for Alaser4x4, a company specializing in modifying vehicles for desert racing and high-performance applications. The brand identity was designed to reflect the premium quality and rugged nature of their automotive modifications.
          </p>
        </div>
      </section>

      {/* Project Overview Section - White Background */}
      <section className="w-full bg-white">
        <div className="px-6 py-10 md:px-10 md:py-12 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-xl font-bold mb-8">Project Overview</h2>

          <div className="flex flex-col md:flex-row gap-10">
            <div className="flex-1">
              <h3 className="uppercase font-bold text-xs mb-2">OBJECTIVE</h3>
              <p className="text-sm text-gray-800">
                Develop a complete branding package and website design for Alaser4x4, a company that specializes in modifying vehicles for desert racing and off-road performance. The brand needed to convey premium quality, technical expertise, and rugged durability.
              </p>
            </div>
            
            <div className="flex-1">
              <h3 className="uppercase font-bold text-xs mb-2">APPROACH</h3>
              <p className="text-sm text-gray-800">
                The design approach was inspired by the falcon's claws, creating a 3D logo that could be physically manufactured from metal pieces, similar to high-end automotive brands. The branding needed to work across digital platforms and physical applications including vehicle wraps and metal emblems.
              </p>
            </div>
            
            <div className="flex-1">
              <h3 className="uppercase font-bold text-xs mb-2">LOGO SOLUTION</h3>
              <p className="text-sm text-gray-800">
                The Alaser4x4 logo features a 3D design inspired by falcon claws, with sharp angles and metallic textures that represent precision engineering and rugged performance. The logo was designed to be manufacturable as an actual metal emblem for vehicle applications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width image - Sketch */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img 
          src="/images/projects/Alaser4x4/alaser sketch.png" 
          alt="Alaser4x4 Logo Sketch" 
          className="w-full h-auto" 
        />
      </motion.div>

      {/* Caption for sketch image */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600">
            Initial sketch concept for the Alaser4x4 logo, showing the development process from ideation to final implementation. The sketch demonstrates the early exploration of the falcon claw motif that would become central to the brand identity.
          </p>
        </div>
      </section>

      {/* Full-width image */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img 
          src="/images/projects/Alaser4x4/alaserlogofinal.jpg" 
          alt="Alaser4x4 Logo Design" 
          className="w-full h-auto" 
        />
      </motion.div>

      {/* Caption for logo image */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600">
            The Alaser4x4 logo was designed with 3D manufacturing in mind, allowing it to be cast in metal for premium vehicle badging. The design draws inspiration from falcon claws, symbolizing precision, strength, and the ability to conquer challenging terrain.
          </p>
        </div>
      </section>

      {/* Full-width image - Close-up logo */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <img 
          src="/images/projects/Alaser4x4/alaser close up logo.jpg" 
          alt="Alaser4x4 Logo Close-up" 
          className="w-full h-auto" 
        />
      </motion.div>

      {/* Brand Applications Section - White Background */}
      <section className="w-full bg-white">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold mb-10">Brand Applications</h2>

          <p className="text-sm text-gray-800 mb-10 max-w-3xl">
            The Alaser4x4 brand identity was applied across various touchpoints, from digital platforms to physical marketing materials. The consistent application of the brand elements ensures recognition and reinforces the premium positioning of the company in the automotive modification market.
          </p>
        </div>
      </section>

      {/* Full-width image - Stationary */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <img 
          src="/images/projects/Alaser4x4/alaserstationary.jpg" 
          alt="Alaser4x4 Stationary Design" 
          className="w-full h-auto" 
        />
      </motion.div>

      {/* Caption for stationary */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600">
            The stationary design for Alaser4x4 incorporates the brand's visual language across business cards, letterheads, and envelopes. The consistent use of the logo, typography, and color palette reinforces brand recognition and professional image.
          </p>
        </div>
      </section>

      {/* Full-width image - Website */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <img 
          src="/images/projects/Alaser4x4/alaserweb.jpg" 
          alt="Alaser4x4 Website Design" 
          className="w-full h-auto" 
        />
      </motion.div>

      {/* Digital Presence Section */}
      <section className="w-full bg-white">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold mb-10">Digital Presence</h2>

          <p className="text-sm text-gray-800 mb-10 max-w-3xl">
            The website design for Alaser4x4 was created to showcase their vehicle modification services and completed projects. The site features a bold, rugged aesthetic that aligns with the brand identity while providing an intuitive user experience for potential customers.
          </p>
        </div>
      </section>

      {/* Full-width image - Vehicle Branding */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <img 
          src="/images/projects/Alaser4x4/car ALASER brand.jpg" 
          alt="Alaser4x4 Vehicle Branding" 
          className="w-full h-auto" 
        />
      </motion.div>

      {/* Caption for vehicle branding */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600">
            Application of the Alaser4x4 brand to vehicles demonstrates how the identity works in its primary context. The logo and brand elements are designed to stand out on vehicle exteriors while maintaining their premium appearance.
          </p>
        </div>
      </section>

      {/* Full-width image - Background */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <img 
          src="/images/projects/Alaser4x4/alaser background.jpg" 
          alt="Alaser4x4 Brand Background" 
          className="w-full h-auto" 
        />
      </motion.div>

      {/* Project Conclusion */}
      <section className="w-full bg-white">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold mb-10">Project Outcome</h2>

          <p className="text-sm text-gray-800 mb-10 max-w-3xl">
            The comprehensive branding solution for Alaser4x4 successfully positions the company as a premium provider of automotive modifications for desert racing and off-road performance. The 3D-inspired logo design, consistent brand applications, and professional website create a cohesive identity that resonates with their target audience of automotive enthusiasts and racing professionals.
          </p>
        </div>
      </section>

      {/* Related Projects Section */}
      <section className="w-full bg-gray-100">
        <div className="px-12 py-16 md:px-20 md:py-24 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl font-bold mb-10">Related Projects</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map(project => (
              <div key={project.slug} className="group relative overflow-hidden rounded-lg shadow-md">
                <Link to={`/projects/${project.slug}`} className="block">
                  {project.thumbnail && (
                    <div className="aspect-video overflow-hidden">
                      <img 
                        src={project.thumbnail} 
                        alt={project.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-4 bg-white">
                    <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link 
              to="/projects" 
              className="inline-block px-6 py-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors duration-300"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Alaser4x4Project;
