/** @jsxImportSource react */
// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { ProjectContent } from '@/types/project';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const KhalifaProject: React.FC = () => {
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
          .filter(project => project.slug !== 'khalifa')
          .filter(project => 
            project.category === 'Branding' || 
            project.category === 'Interior' || 
            project.category === 'Architecture' || 
            project.category === 'Furniture'
          )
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
        '/images/projects/Khalifa/Khalifa-Before.jpg',
        '/images/projects/Khalifa/Khalifa-Modular.jpg',
        '/images/projects/Khalifa/Khalifa-Earlyproposal.jpg',
        '/images/projects/Khalifa/Khalifa-photography.jpg',
        '/images/projects/Khalifa/Khalifa-Artworks-9.jpg',
        '/images/projects/Khalifa/Khalifa-Art-closup-diamond.jpg'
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
    <div className="khalifa-project">
      <Helmet>
        <title>Khalifa Lounge - Comprehensive Design & Renovation | Portfolio</title>
        <meta name="description" content="Khalifa Lounge - A multidisciplinary project encompassing branding, interior design, furniture design, and architectural renovation for a premium nargile bar" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&display=swap" rel="stylesheet" />
      </Helmet>

      {/* Hero Section - Dark Background */}
      <section className="w-full" style={{ backgroundColor: '#1a1a1a' }}>
        <div className="px-12 py-16 md:px-20 md:py-24 max-w-screen-2xl mx-auto">
          <h1 className="text-white text-3xl md:text-5xl font-bold font-sans leading-tight">
            Khalifa Lounge - Comprehensive<br />
            Design & Renovation
          </h1>
          <p className="text-white/90 text-sm mt-10 max-w-2xl font-body">
            A multidisciplinary project that seamlessly integrated branding, web development, interior design, custom furniture creation, and exterior renovation to transform an underutilized space into a sophisticated nargile lounge that celebrates cultural heritage through thoughtful design.
          </p>
        </div>
      </section>

      {/* Project Overview Section - White Background */}
      <section className="w-full bg-white">
        <div className="px-6 py-10 md:px-10 md:py-12 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-xl font-bold font-sans mb-8">Project Overview</h2>

          <div className="flex flex-col md:flex-row gap-10">
            <div className="flex-1">
              <h3 className="uppercase font-bold font-sans text-xs mb-2">CHALLENGE</h3>
              <p className="text-sm text-gray-800 font-body">
                Transform an outdated coffee shop with significant spatial inefficiencies, including obtrusive air ducts that diminished the usable area, into a premium nargile lounge with improved functionality, aesthetic appeal, and cultural resonance.
              </p>
            </div>
            
            <div className="flex-1">
              <h3 className="uppercase font-bold font-sans text-xs mb-2">APPROACH</h3>
              <p className="text-sm text-gray-800 font-body">
                We adopted a holistic design approach that addressed both structural and aesthetic elements. This included expanding the building footprint, redesigning the ventilation system, creating custom modular furniture, and developing a cohesive brand identity that reflected the establishment's cultural heritage and premium positioning.
              </p>
            </div>
            
            <div className="flex-1">
              <h3 className="uppercase font-bold font-sans text-xs mb-2">SOLUTION</h3>
              <p className="text-sm text-gray-800 font-body">
                Our comprehensive solution encompassed architectural renovation, custom furniture design inspired by Islamic patterns, strategic spatial planning, and thoughtful integration of artistic elements. Every aspect was carefully crafted to create a harmonious environment that balances tradition with contemporary comfort.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width image - Before */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img 
          src="/images/projects/Khalifa/Khalifa-Before.jpg" 
          alt="Khalifa Lounge - Before Renovation" 
          className="w-full h-auto" 
        />
      </motion.div>

      {/* Caption for before image */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600 font-body">
            The original space presented significant challenges: an outdated coffee shop with poorly utilized floor area and obtrusive air ducts that created a cramped atmosphere. Our renovation strategy focused on removing these constraints by expanding the building footprint and implementing a more efficient ventilation system, creating the foundation for a complete spatial transformation.
          </p>
        </div>
      </section>

      {/* Interior Design Section - White Background */}
      <section className="w-full bg-white">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-10">Interior & Furniture Design</h2>

          <p className="text-sm text-gray-800 mb-10 max-w-3xl font-body">
            Our interior design approach focused on creating a space that balances cultural authenticity with contemporary comfort, using custom furniture pieces and thoughtful spatial arrangement to establish a distinctive atmosphere for the Khalifa Lounge.
          </p>
        </div>
      </section>

      {/* Full-width image - Modular */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <img 
          src="/images/projects/Khalifa/Khalifa-Modular.jpg" 
          alt="Khalifa Lounge - Modular Furniture Design" 
          className="w-full h-auto" 
        />
      </motion.div>

      {/* Caption for modular image */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600 font-body">
            We designed the space with modular furniture crafted to achieve both comfort and a sense of communal gathering. The Khalifa Lounge embodies a thoughtfully designed nargile bar that embraces a humble yet refined aesthetic. Its interior harmoniously blends warm, natural materials with subtle patterns inspired by Islamic calligraphy, creating an atmosphere of quiet elegance and cultural richness. Soft, ambient lighting and earthy textures foster a welcoming environment where guests can gather, connect, and unwind. Every detail, from handcrafted seating to the gentle aroma of shisha, is meticulously curated to evoke a sense of comfort, inclusivity, and timeless tradition.
          </p>
        </div>
      </section>

      {/* Full-width image - Early Proposal */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <img 
          src="/images/projects/Khalifa/Khalifa-Earlyproposal.jpg" 
          alt="Khalifa Lounge - Early Design Proposal" 
          className="w-full h-auto" 
        />
      </motion.div>

      {/* Caption for early proposal */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600 font-body">
            This early design proposal explored the space's potential and color themes. After careful consideration and client collaboration, we ultimately chose darker furniture to strategically highlight other important design elements and maintain a clean, sophisticated aesthetic. This decision allowed architectural features and custom art pieces to become focal points within the space while creating a more intimate atmosphere.
          </p>
        </div>
      </section>

      {/* Full-width image - Photography */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <img 
          src="/images/projects/Khalifa/Khalifa-photography.jpg" 
          alt="Khalifa Lounge - Custom Furniture Elements" 
          className="w-full h-auto" 
        />
      </motion.div>

      {/* Caption for photography */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600 font-body">
            Our design approach centered on creating statement furniture elements that would define the space's character. Distinctive arched structures frame gathering areas, while tables feature intricately engraved oriental patterns that add texture and cultural context. The lighting fixtures represent a particularly unique element—custom-designed and handcrafted from engraved copper, they cast captivating patterns of light and shadow throughout the space, enhancing the immersive atmosphere.
          </p>
        </div>
      </section>

      {/* Artistic Elements Section */}
      <section className="w-full bg-white">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-10">Artistic Elements</h2>

          <p className="text-sm text-gray-800 mb-10 max-w-3xl font-body">
            Art plays a central role in the Khalifa Lounge experience, with custom-created pieces that tell stories and evoke emotional connections while enhancing the space's aesthetic quality.
          </p>
        </div>
      </section>

      {/* Full-width image - Artworks */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <img 
          src="/images/projects/Khalifa/Khalifa-Artworks-9.jpg" 
          alt="Khalifa Lounge - Wall of Nine Artworks" 
          className="w-full h-auto" 
        />
      </motion.div>

      {/* Caption for artworks */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600 font-body">
            We encountered a design challenge with a prominent wall that required special attention and a feature concept. Our solution was to create a fully wooden wall installation showcasing nine thematic artworks, each with its own unique concept and narrative. This installation serves as both a focal point and a conversation starter, adding depth and cultural significance to the space while transforming a potential design challenge into one of the lounge's most distinctive features.
          </p>
        </div>
      </section>

      {/* Full-width image - Diamond Artwork */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <img 
          src="/images/projects/Khalifa/Khalifa-Art-closup-diamond.jpg" 
          alt="Khalifa Lounge - Diamond Artwork Close-up" 
          className="w-full h-auto" 
        />
      </motion.div>

      {/* Caption for diamond artwork */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600 font-body">
            The diamond artwork holds special significance within the collection, representing a personal journey toward perfection and the delicate balance between cherished memories and new experiences of growth. Its geometric precision and symbolic meaning resonate with the lounge's philosophy of honoring tradition while embracing evolution, making it a particularly meaningful piece within the artistic narrative of the space.
          </p>
        </div>
      </section>

      {/* Project Conclusion */}
      <section className="w-full bg-white">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-10">Project Outcome</h2>

          <p className="text-sm text-gray-800 mb-10 max-w-3xl font-body">
            The Khalifa Lounge project exemplifies the power of multidisciplinary design, where architecture, interior design, furniture craftsmanship, and artistic expression converge to create a cohesive and immersive environment. By addressing both functional challenges and aesthetic opportunities, we transformed an underutilized space into a distinctive destination that honors cultural heritage while providing a contemporary gathering place for community and connection.
          </p>
          
          <div className="flex flex-wrap gap-3 mt-8">
            <span className="inline-block px-3 py-1 bg-gray-100 text-gray-800 text-xs font-medium rounded-full">
              Branding
            </span>
            <span className="inline-block px-3 py-1 bg-gray-100 text-gray-800 text-xs font-medium rounded-full">
              Interior
            </span>
            <span className="inline-block px-3 py-1 bg-gray-100 text-gray-800 text-xs font-medium rounded-full">
              Architecture
            </span>
            <span className="inline-block px-3 py-1 bg-gray-100 text-gray-800 text-xs font-medium rounded-full">
              Furniture
            </span>
          </div>
        </div>
      </section>

      {/* Related Projects Section */}
      <section className="w-full bg-gray-100">
        <div className="px-12 py-16 md:px-20 md:py-24 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl font-bold font-sans mb-10">Related Projects</h2>
          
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
                    <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors duration-300 font-sans">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2 font-body">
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

export default KhalifaProject;
