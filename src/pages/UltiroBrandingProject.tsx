import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { ProjectContent } from '@/types/project';
import { Link } from 'react-router-dom';

const UltiroBrandingProject: React.FC = () => {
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
          .filter(project => project.slug !== 'ultiro-branding')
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
        '/images/projects/ultiro/ultiro-hero.jpg',
        '/images/projects/ultiro/ultiro-1.jpg',
        '/images/projects/ultiro/ultiro-2.jpg',
        '/images/projects/ultiro/ultiro-3.jpg',
        '/images/projects/ultiro/ultiro-4.jpg',
        '/images/projects/ultiro/ultiro-thumb.jpg'
      ];

      imagePaths.forEach(path => {
        const img = new Image();
        img.src = path;
        img.onerror = () => console.error(`Error loading image: ${path}`);
        console.log(`Image loaded: ${path}`);
      });
    } catch (error) {
      console.error('Error preloading images:', error);
    }
  }, []);

  return (
    <div className="ultiro-project">
      <Helmet>
        <title>UltIRO - Visual Identity Design | Portfolio</title>
        <meta name="description" content="UltIRO - Designing a visual identity for scaleup acceleration" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&display=swap" rel="stylesheet" />
      </Helmet>

      {/* Hero Section - Updated Background */}
      <section className="w-full" style={{ backgroundColor: '#1a1a1a' }}>
        <div className="px-12 py-16 md:px-20 md:py-24 max-w-screen-2xl mx-auto">
          <h1 className="text-white text-3xl md:text-5xl font-bold font-sans leading-tight">
            UltIRO - Designing a Visual Identity for<br />
            Scaleup Acceleration
          </h1>
          <p className="text-white/90 text-sm mt-10 max-w-2xl font-body">
            When UltIRO was conceived, it wasn't just about creating another venture capital firm; it was about creating a 
            narrative of growth and scalability. UltIRO differentiates itself through a key focus: taking scaleups global, 
            accelerating their growth through a Nordic entry point, and providing them with the resources and platform to expand further.
          </p>
        </div>
      </section>

      {/* Project Overview Section - White Background */}
      <section className="w-full bg-white">
        <div className="px-6 py-10 md:px-10 md:py-12 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-xl font-bold font-sans mb-8">Project Overview</h2>

          <div className="flex flex-col md:flex-row gap-10">
            <div className="flex-1">
              <h3 className="uppercase font-bold font-sans text-xs mb-2">OBJECTIVE</h3>
              <p className="text-sm text-gray-800 font-body">
                Create a unique visual identity for UltIRO that communicates its mission of accelerating businesses 
                through their expansions to the Nordics and beyond. The brand needed to convey both stability and 
                momentum, reflecting UltIRO's values of partnership, agility, and sustainable growth.
              </p>
            </div>
            
            <div className="flex-1">
              <h3 className="uppercase font-bold font-sans text-xs mb-2">METHODOLOGY</h3>
              <p className="text-sm text-gray-800 font-body">
                Through extensive research and stakeholder interviews, I developed a deep understanding of UltIRO's positioning 
                and goals. The design process involved exploration of visual metaphors, typography, and color palettes 
                that would resonate with both tech entrepreneurs and corporate partners.
              </p>
            </div>
            
            <div className="flex-1">
              <h3 className="uppercase font-bold font-sans text-xs mb-2">LOGO Solution</h3>
              <p className="text-sm text-gray-800 font-body">
                The UltIRO logo features a distinctive red circular "O" that represents energy and boldness. The circular shape 
                symbolizes the wholistic approach that UltIRO provides to businesses. 
                The bold black typography paired with the vibrant red accent conveys stability and confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Two-column layout for branded applications */}
      <div className="grid grid-cols-2 w-full">
        <img src="/images/projects/ultiro/ultiro-1.jpg" alt="UltIRO logo on light background" className="w-full h-auto" onError={(e) => {
          const target = e.target as HTMLImageElement;
          console.error(`Error loading image: ${target.src}`);
          target.src = '/images/projects/ultiro/ultiro-thumb.jpg';
          target.onerror = null; // Prevent infinite error loops
        }} />
        <img src="/images/projects/ultiro/ultiro-2.jpg" alt="UltIRO symbol on dark background" className="w-full h-auto" onError={(e) => {
          const target = e.target as HTMLImageElement;
          console.error(`Error loading image: ${target.src}`);
          target.src = '/images/projects/ultiro/ultiro-thumb.jpg';
          target.onerror = null; // Prevent infinite error loops
        }} />
      </div>

      {/* Beliefs Section - White Background */}
      <section className="w-full bg-white">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-10">Core Values</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-bold font-sans mb-3">Partnership</h3>
              <p className="text-sm text-gray-800 font-body mb-4">
                UltIRO believes in building strong, collaborative relationships with its portfolio companies, 
                acting as a true partner rather than just an investor.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold font-sans mb-3">Agility</h3>
              <p className="text-sm text-gray-800 font-body mb-4">
                The ability to adapt quickly to market changes and evolving business needs is central to UltIRO's approach to 
                helping scaleups navigate their growth journey.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold font-sans mb-3">Sustainable Growth</h3>
              <p className="text-sm text-gray-800 font-body mb-4">
                UltIRO focuses on building businesses that can achieve lasting success, not just rapid short-term expansion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Logo on Gray Background */}
      <img src="/images/projects/ultiro/ultiro-hero.jpg" alt="UltIRO Logo on Gray Background" className="w-full h-auto" onError={(e) => {
        const target = e.target as HTMLImageElement;
        console.error(`Error loading image: ${target.src}`);
        target.src = '/images/projects/ultiro/ultiro-thumb.jpg';
        target.onerror = null; // Prevent infinite error loops
      }} />

      {/* Caption for 1st image */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600 font-body">
            UltIRO's brand identity establishes a modern, innovative footprint while maintaining a clean approach to design. 
            The visual identity features a scaling "O" symbol and a bold color palette, positioning UltIRO as a trusted partner for scaleups 
            looking to expand globally.
          </p>
        </div>
      </section>

      {/* Color Palette Section - White Background */}
      <section className="w-full bg-white">
        <div className="px-12 py-16 md:px-20 md:py-24 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-8">Color Palette</h2>
          
          <p className="text-sm text-gray-800 font-body mb-10 max-w-3xl">
            The UltIRO color palette is built around a vibrant red primary color that reflects energy, passion, and innovation. 
            Secondary colors include shades of gray and complementary accent colors that provide versatility across various applications.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-8">
            <div>
              <div className="h-24 bg-red-600 rounded-md shadow-sm"></div>
              <p className="text-xs font-medium mt-2">UltIRO Red</p>
              <p className="text-xs text-gray-500">#FF3737</p>
            </div>
            
            <div>
              <div className="h-24 bg-red-800 rounded-md shadow-sm"></div>
              <p className="text-xs font-medium mt-2">Deep Red</p>
              <p className="text-xs text-gray-500">#8B0A1A</p>
            </div>
            
            <div>
              <div className="h-24 bg-red-400 rounded-md shadow-sm"></div>
              <p className="text-xs font-medium mt-2">Light Red</p>
              <p className="text-xs text-gray-500">#FFA07A</p>
            </div>
            
            <div>
              <div className="h-24 bg-gray-800 rounded-md shadow-sm"></div>
              <p className="text-xs font-medium mt-2">Charcoal</p>
              <p className="text-xs text-gray-500">#333333</p>
            </div>
            
            <div>
              <div className="h-24 bg-gray-200 rounded-md shadow-sm"></div>
              <p className="text-xs font-medium mt-2">Light Gray</p>
              <p className="text-xs text-gray-500">#EEEEEE</p>
            </div>
          </div>
        </div>
      </section>

      {/* Typography Section */}
      <section className="w-full bg-gray-100">
        <div className="px-12 py-16 md:px-20 md:py-24 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-8">Typography</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-bold font-sans mb-4">Primary Font: Roboto</h3>
              <p className="text-4xl mb-4 font-bold" style={{fontFamily: 'Roboto'}}>Aa Bb Cc Dd Ee</p>
              <p className="text-sm text-gray-700 font-body mb-2">
                Roboto is a clean, modern sans-serif typeface that provides excellent readability across digital and print applications. 
                Its geometric forms with friendly, open curves create a natural reading rhythm that complements UltIRO's progressive brand image.
              </p>
              <p className="text-xs text-gray-600">
                Weights used: Regular (400), Medium (500), Bold (700), Black (900)
              </p>
            </div>
            
            <div>
              <h3 className="font-bold font-sans mb-4">Usage Guidelines</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-2xl font-bold mb-1" style={{fontFamily: 'Roboto'}}>Headings - Bold (700)</p>
                  <p className="text-xs text-gray-600 font-body">Used for all major headings and titles</p>
                </div>
                
                <div>
                  <p className="text-xl font-medium mb-1" style={{fontFamily: 'Roboto'}}>Subheadings - Medium (500)</p>
                  <p className="text-xs text-gray-600 font-body">Used for secondary headings and important callouts</p>
                </div>
                
                <div>
                  <p className="text-base font-normal mb-1" style={{fontFamily: 'Roboto'}}>Body Text - Regular (400)</p>
                  <p className="text-xs text-gray-600 font-body">Used for main content and general information</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Examples */}
      <img src="/images/projects/ultiro/ultiro-3.jpg" alt="UltIRO Brand Applications" className="w-full h-auto" onError={(e) => {
        const target = e.target as HTMLImageElement;
        console.error(`Error loading image: ${target.src}`);
        target.src = '/images/projects/ultiro/ultiro-thumb.jpg';
        target.onerror = null; // Prevent infinite error loops
      }} />
      <img src="/images/projects/ultiro/ultiro-4.jpg" alt="UltIRO Brand Applications" className="w-full h-auto" onError={(e) => {
        const target = e.target as HTMLImageElement;
        console.error(`Error loading image: ${target.src}`);
        target.src = '/images/projects/ultiro/ultiro-thumb.jpg';
        target.onerror = null; // Prevent infinite error loops
      }} />

      {/* Project Results Section */}
      <section className="w-full bg-gray-100">
        <div className="px-12 py-16 md:px-20 md:py-24 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-10">Project Result</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <p className="text-sm text-gray-800 font-body mb-6">
                The UltIRO brand mark and visual identity system effectively communicate our mission and values.
                The scaling "O" has become a recognizable symbol of our commitment to accelerating scaleup growth and the flexibility we bring.
              </p>
              
              <p className="text-sm text-gray-800 font-body mb-6">
                The vibrant color palette and modern typography have created a distinctive and memorable brand presence.
              </p>
            </div>
            
            <div>
              <p className="text-sm text-gray-800 font-body mb-6">
                The dynamic "O", with its scaling motion, creates a clear and efficient visual representation of scaleups growth, 
                also focusing on long term partnerships and sustainable growth.
              </p>
              
              <p className="text-sm text-gray-800 font-body">
                The strategic visual language that UltIRO provides allows for rapid brand recognition, which is the basis of the business 
                activity of the company connecting global scaleups with the great nordic market.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects Section */}
      <section className="w-full bg-white">
        <div className="px-12 py-16 md:px-20 md:py-24 max-w-screen-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold font-sans mb-12">Related Projects</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {projects.map((project) => (
              <Link 
                key={project.slug} 
                to={`/projects/${project.slug}`}
                className="group block"
              >
                <div className="mb-4 aspect-[16/9] overflow-hidden rounded-lg bg-gray-100">
                  <img 
                    src={project.thumbnail || '/placeholder.svg'} 
                    alt={project.title} 
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      console.error(`Error loading image: ${target.src}`);
                      target.src = '/images/projects/ultiro/ultiro-thumb.jpg';
                      target.onerror = null; // Prevent infinite error loops
                    }}
                  />
                </div>
                <h3 className="text-lg font-semibold font-sans">{project.title}</h3>
                <p className="mt-1 text-sm text-gray-600 font-body">{project.description}</p>
              </Link>
            ))}
          </div>

          <div className="flex justify-center">
            <Link 
              to="/projects" 
              className="inline-flex items-center px-8 py-3 bg-red-600 hover:bg-red-700 transition-colors rounded-lg text-white font-medium"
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

export default UltiroBrandingProject;
