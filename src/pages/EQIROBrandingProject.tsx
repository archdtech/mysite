import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ProjectContent } from '../utils/projects-content';

const EQIROBrandingProject: React.FC = () => {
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
          .filter(project => project.slug !== 'eqiro-branding')
          .filter(project => project.category === 'Design')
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
        '/images/projects/eqiro/eqiro-hero.png',
        '/images/projects/eqiro/eqiro-1.png',
        '/images/projects/eqiro/eqiro-2.png',
        '/images/projects/eqiro/eqiro-3.png',
        '/images/projects/eqiro/eqiro-4.png',
        '/images/projects/eqiro/eqiro-5.png',
        '/images/projects/eqiro/eqiro-6.png',
        '/images/projects/eqiro/eqiro-7.png',
        '/images/projects/eqiro/eqiro-thumb.png',
      ];

      imagePaths.forEach(path => {
        const img = new Image();
        img.src = path;
      });
    } catch (error) {
      console.error('Error preloading images:', error);
    }
  }, []);

  return (
    <div className="eqiro-project">
      <Helmet>
        <title>EQIRO - Visual Identity Design | Portfolio</title>
        <meta name="description" content="EQIRO - Building a visual identity for a venture builder focused on impact and innovation" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&display=swap" rel="stylesheet" />
      </Helmet>

      {/* Hero Section - Teal Background */}
      <section className="w-full" style={{ backgroundColor: '#009688' }}>
        <div className="px-12 py-16 md:px-20 md:py-24 max-w-screen-2xl mx-auto">
          <h1 className="text-white text-3xl md:text-5xl font-bold font-sans leading-tight">
            EQIRO - Building a Visual Identity for<br />
            Venture Innovation
          </h1>
          <p className="text-white/90 text-sm mt-10 max-w-2xl font-body">
            At EQIRO, they exist to build ventures that matter. They believe in creating more than just businesses; 
            they invest in stories of innovation, impact, and growth. Their purpose is to foster interconnected 
            networks of sustainable value creation, where each venture contributes to a larger system of positive change.
          </p>
        </div>
      </section>

      {/* Project Overview Section - White Background */}
      <section className="w-full bg-white">
        <div className="px-6 py-10 md:px-10 md:py-12 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-xl font-bold font-sans mb-8">Project Overview</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="uppercase font-bold font-sans text-xs mb-2">Project Opportunity</h3>
              <p className="text-sm text-gray-800 font-body mb-6">
                EQIRO needed a visual identity that would reflect their mission to build ventures that matter. 
                The brand system needed to communicate innovation, impact, and growth while fostering an interconnected 
                network of sustainable value creation.
              </p>

              <h3 className="uppercase font-bold font-sans text-xs mb-2">Design Solution</h3>
              <p className="text-sm text-gray-800 font-body">
                We created a brand mark that would work as a symbol of continuous movement and growth. 
                The logo integrates the Q as a circular arrow, representing timeless continuous movement, 
                generating growth ring patterns that symbolize the impact and growth of any entity they engage with.
              </p>
            </div>

            <div>
              <h3 className="uppercase font-bold font-sans text-xs mb-2">LOGO Solution</h3>
              <p className="text-sm text-gray-800 font-body">
                The EQIRO logo is composed of the symbol and the wordmark. This logo is the primary logo and should be used in most instances.
                The circular arrow embodies the cycle of day and night, sunrise and sunset, and the ripple effect of their actions, 
                illustrating the organic growth and layered progress of their ventures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Logo on Gray Background */}
      <img src="/images/projects/eqiro/eqiro-hero.png" alt="EQIRO Logo on Gray Background" className="w-full h-auto" />

      {/* Caption for 1st image */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600 font-body">
            EQIRO's brand identity establishes a modern, innovative footprint while maintaining a clean approach to design. 
            We created a visual identity featuring a circular Q and a strategic narrative, positioning EQIRO as a trusted partner for building ventures that matter.
          </p>
        </div>
      </section>

      {/* Two-column layout for branded applications */}
      <div className="grid grid-cols-2 w-full">
        <img src="/images/projects/eqiro/eqiro-1.png" alt="EQIRO logo on light background" className="w-full h-auto" />
        <img src="/images/projects/eqiro/eqiro-2.png" alt="EQIRO symbol on dark background" className="w-full h-auto" />
      </div>

      {/* Beliefs Section - White Background */}
      <section className="w-full bg-white">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-10">Beliefs</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-bold font-sans mb-3">Innovation as a Catalyst</h3>
              <p className="text-sm text-gray-800 font-body mb-4">
                They believe in continuous adaptation and refinement, turning bold ideas into transformative solutions that drive progress.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold font-sans mb-3">EQ as a Guide</h3>
              <p className="text-sm text-gray-800 font-body mb-4">
                They believe in making informed, narrative-driven decisions that unlock high-potential opportunities and create sustainable value.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold font-sans mb-3">Impact as a Legacy</h3>
              <p className="text-sm text-gray-800 font-body mb-4">
                They believe in creating ventures that leave a lasting, positive mark on ecosystems, communities, and the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Logo grid or applications */}
      <img src="/images/projects/eqiro/eqiro-3.png" alt="EQIRO logo applications" className="w-full h-auto" />

      {/* Logo Concept Section for eqiro-4 */}
      <section className="w-full bg-white">
        <div className="px-12 py-10 md:px-20 md:py-14 max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <img src="/images/projects/eqiro/eqiro-4.png" alt="EQIRO Logo Concept" className="w-full h-auto rounded-lg shadow-md" />
            </div>
            <div>
              <h2 className="text-black text-2xl font-bold font-sans mb-6">Logo Concept</h2>
              <p className="text-gray-800 font-body mb-6">
                EQIRO integrates the Q as a circular arrow, representing timeless continuous movement. 
                This circular arrow generates growth ring patterns, symbolizing the impact and growth of any entity we engage with.
              </p>
              <p className="text-gray-800 font-body">
                The circular arrow embodies the cycle of day and night, sunrise and sunset, and the ripple effect of our actions, 
                illustrating the organic growth and layered progress of our ventures. This thoughtful design metaphor encapsulates 
                the essence of EQIRO's methodology - creating value through continuous refinement and expansion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Logo Spacing Section for eqiro-5 */}
      <section className="w-full bg-gray-100">
        <div className="px-12 py-10 md:px-20 md:py-14 max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-black text-2xl font-bold font-sans mb-6">Logo Implementation</h2>
              <p className="text-gray-800 font-body mb-6">
                The EQIRO logo is implemented with precise spacing dimensions around it to ensure visual balance and clarity. 
                This logo safe area ensures the brand mark maintains its impact and legibility across all applications.
              </p>
              <p className="text-gray-800 font-body">
                Proper spacing gives the logo room to breathe and maximizes its visual presence. 
                The clearance area is determined using the height of the "Q" in the logo, creating a proportional and 
                scalable system that works across all media from business cards to billboard advertisements.
              </p>
            </div>
            <div>
              <img src="/images/projects/eqiro/eqiro-5.png" alt="EQIRO Logo Spacing" className="w-full h-auto rounded-lg shadow-md" />
            </div>
          </div>
        </div>
      </section>

      {/* Global Visual Style Section for eqiro-6 */}
      <section className="w-full bg-white">
        <div className="px-12 py-10 md:px-20 md:py-14 max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <img src="/images/projects/eqiro/eqiro-6.png" alt="EQIRO Global Visual Style" className="w-full h-auto rounded-lg shadow-md" />
            </div>
            <div>
              <h2 className="text-black text-2xl font-bold font-sans mb-6">Globe Special Visual Style</h2>
              <p className="text-gray-800 font-body mb-6">
                The EQIRO brand features a distinctive Globe Special visual style that communicates its global reach and values. 
                This visual system is designed to be implemented across all media assets including website, social networks, and 
                marketing materials.
              </p>
              <p className="text-gray-800 font-body mb-4">
                The Globe Special style creates a cohesive visual language that symbolizes EQIRO's international perspective and 
                interconnected approach to venture building. The circular motifs and gradient overlays represent the brand's global 
                vision while maintaining a contemporary, sophisticated aesthetic.
              </p>
              <p className="text-gray-800 font-body">
                This visual approach reflects EQIRO's commitment to creating ventures that transcend borders, connecting diverse 
                markets and perspectives into a unified ecosystem of innovation and sustainable growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stationery Design Section for eqiro-7 */}
      <section className="w-full bg-white">
        <div className="px-12 py-10 md:px-20 md:py-14 max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-black text-2xl font-bold font-sans mb-6">Comprehensive Stationery System</h2>
              <p className="text-gray-800 font-body mb-6">
                The EQIRO brand extends seamlessly into a sophisticated stationery system that reinforces the venture builder's professional identity across all touchpoints.
              </p>
              <p className="text-gray-800 font-body mb-6">
                The stationery suite features a harmonious color palette of deep navy blue and soft coral, creating a visual balance between professionalism and innovation. Each item incorporates the distinctive circular Q element, creating a cohesive narrative throughout the collection.
              </p>
              <p className="text-gray-800 font-body">
                The comprehensive system includes hardcover notebooks, business cards, letterheads, envelopes, and branded notepads—all designed with meticulous attention to detail and material quality. This tactile expression of the EQIRO brand creates meaningful impressions during every business interaction.
              </p>
            </div>
            <div>
              <img 
                src="/images/projects/eqiro/eqiro-7.png" 
                alt="EQIRO Stationery Design Suite" 
                className="w-full h-auto rounded-lg shadow-md"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  console.error(`Failed to load image: ${target.src}`);
                  target.src = '/images/projects/eqiro/eqiro-thumb.png';
                  target.onerror = null;
                }}
              />
              <p className="text-sm text-gray-500 mt-3 italic font-body">The stationery system reinforces EQIRO's brand identity through consistent application across multiple touchpoints.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="w-full bg-gray-100">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-6">Mission: where they are going</h2>
          
          <p className="text-gray-800 font-body mb-6 max-w-3xl">
            They partner with driven entrepreneurs in emerging markets to build transformative businesses. 
            Their mission is to combine smart investing with deep operational expertise to turn bold ideas into reality, 
            ensuring that their ventures are not only successful but also meaningful and enduring.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <p className="text-gray-800 font-medium font-body">Empowering entrepreneurs to redefine industries with bold ventures.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <p className="text-gray-800 font-medium font-body">Fueling innovation by turning big ideas into lasting enterprises.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <p className="text-gray-800 font-medium font-body">Building transformative businesses with strategic capital and expertise.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tone of Voice Section */}
      <section className="w-full bg-white">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-10">Tone of Voice</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h3 className="text-lg font-bold font-sans mb-4">Brand Voice Principles</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-gray-800 font-body">
                <li><strong>Expert, but Not Boring:</strong> Establishes credibility without alienating the audience.</li>
                <li><strong>Development Journeys:</strong> Highlights the human side of growth, making the brand relatable and inspiring.</li>
                <li><strong>Progress Narratives:</strong> Keeps the focus on forward momentum, aligning with EQIRO's mission to drive progress.</li>
                <li><strong>Supportive:</strong> Reinforces the brand's promise of fairness and collaboration, ensuring everyone feels valued.</li>
                <li><strong>Progressive Yet Grounded:</strong> Balances ambition with practicality, reflecting EQIRO's balanced approach.</li>
                <li><strong>Dynamic and Engaging:</strong> Ensures the tone remains fresh and memorable, avoiding monotony.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold font-sans mb-4">Voice in Action</h3>
              
              <div className="mb-6">
                <h4 className="font-bold text-sm mb-2">Website Copy:</h4>
                <p className="text-sm text-gray-800 italic font-body">
                  "We're not just investors – we're partners in progress. From bold ideas to thriving businesses, we're here to help you grow, every step of the way."
                </p>
              </div>
              
              <div className="mb-6">
                <h4 className="font-bold text-sm mb-2">Social Media Post:</h4>
                <p className="text-sm text-gray-800 italic font-body">
                  "Progress isn't just about big leaps; it's about small steps that add up. Today, we celebrate the milestones that make the journey worthwhile. #Growth #Innovation #Impact"
                </p>
              </div>
              
              <div className="mb-6">
                <h4 className="font-bold text-sm mb-2">Investor Communication:</h4>
                <p className="text-sm text-gray-800 italic font-body">
                  "Our approach is simple: smart investing, deep expertise, and a commitment to creating value that lasts. Together, we're building a better future."
                </p>
              </div>
              
              <div>
                <h4 className="font-bold text-sm mb-2">Entrepreneur Pitch:</h4>
                <p className="text-sm text-gray-800 italic font-body">
                  "We see your vision, and we're here to help you bring it to life. Let's turn your bold idea into a business that matters."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Result */}
      <section className="w-full bg-gray-100">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-10">Project Result</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="text-sm text-gray-800 font-body mb-4">
                The EQIRO brand mark and visual identity system effectively communicates their mission and values of building ventures that matter.
              </p>
              <p className="text-sm text-gray-800 font-body mb-4">
                The circular Q has become a recognizable symbol of their commitment to continuous movement and growth, representing the ripple effect of their actions.
              </p>
              <p className="text-sm text-gray-800 font-body mb-4">
                The brand voice principles ensure that all communications are consistent, authentic, and aligned with their purpose of fostering sustainable value creation.
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-800 font-body mb-4">
                The dynamic visual system, with its growth ring patterns, ensures a clean and efficient visual representation in various contexts.
              </p>
              <p className="text-sm text-gray-800 font-body mb-4">
                The client was delighted with the outcome, highlighting that the new brand identity effectively communicates their balanced approach to venture building.
              </p>
              <p className="text-sm text-gray-800 font-body mb-4">
                The EQIRO brand now stands as a symbol of innovation, impact, and growth in the venture building space.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* More Projects Section */}
      <section className="w-full bg-[#1a0033] py-16 md:py-20">
        <div className="container max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="text-white text-2xl md:text-3xl font-bold font-sans mb-10">More Projects</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Display 2 related projects from the projects list */}
            {projects.slice(0, 2).map((project, index) => (
              <div key={`${project.slug}-${index}`} className="group block relative">
                <Link 
                  to={`/projects/${project.slug}`} 
                  className="block"
                >
                  <div className="relative aspect-video overflow-hidden bg-card rounded-xl">
                    {project.thumbnail ? (
                      <img
                        src={`${project.thumbnail}`}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={(e) => {
                          // Fallback to eqiro-thumb.png if thumbnail fails to load
                          const target = e.target as HTMLImageElement;
                          console.error(`Failed to load image: ${target.src}`);
                          target.src = '/images/projects/eqiro/eqiro-thumb.png';
                          target.onerror = null; // Prevent infinite error loops
                        }}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-purple-900/50 to-purple-800/50 flex items-center justify-center">
                        <span className="text-muted-foreground text-sm font-body">No image available</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4">
                    <h3 className="font-heading text-xl text-white group-hover:text-purple-300 transition-colors duration-300 font-sans">
                      {project.title}
                    </h3>
                    <div className="mt-1">
                      <span className="text-sm text-purple-300/70 font-medium font-body">
                        {project.category}
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <Link 
              to="/projects" 
              className="inline-flex items-center px-8 py-3 bg-purple-600 hover:bg-purple-700 transition-colors rounded-lg text-white font-medium font-sans"
            >
              View All Case Studies
              <svg 
                className="w-5 h-5 ml-2" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M14 5l7 7m0 0l-7 7m7-7H3" 
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EQIROBrandingProject;
