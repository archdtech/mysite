/** @jsxImportSource react */
// @ts-nocheck
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ProjectContent } from '@/types/project';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const MajesticqBrandingProject = () => {
  const [projects, setProjects] = React.useState<ProjectContent[]>([]);

  // Load projects on component mount
  React.useEffect(() => {
    const loadProjects = async () => {
      try {
        // Import and use getProjectsData from projects.ts
        const { getProjectsData } = await import("@/data/projects");
        const projectsData = await getProjectsData();

        // Filter out current project and get related projects
        const filteredProjects = projectsData.items
          .filter(project => project.slug !== 'majesticq-branding')
          .filter(project => 
            project.category?.includes('Branding') || 
            project.category?.includes('E-commerce') || 
            project.category?.includes('Design')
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
        '/images/projects/majesticq/majesticq-hero-fullproduct-design.png',
        '/images/projects/majesticq/majesticq-ecommerce-brand-development.png',
        '/images/projects/majesticq/majesticq-product-view.png',
        '/images/projects/majesticq/majesticq-product-categories.png',
        '/images/projects/majesticq/majesticq-brochure.png',
        '/images/projects/majesticq/product-view-logo.png',
        '/images/projects/majesticq/majesticq-logo.png',
        '/images/projects/majesticq/majesticq-thumb.png'
      ];

      imagePaths.forEach(path => {
        const img = new Image();
        img.src = path;
        console.log(`Image preloaded: ${path}`);
      });
    } catch (error) {
      console.error('Error preloading images:', error);
    }
  }, []);

  return (
    <div className="majesticq-project">
      <Helmet>
        <title>MajesticQ - Comprehensive Brand & E-commerce Development | Portfolio</title>
        <meta name="description" content="MajesticQ - Creating a premium brand for natural horse grooming and animal care products" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&display=swap" rel="stylesheet" />
      </Helmet>

      {/* Hero Section */}
      <section className="w-full" style={{ backgroundColor: '#f9f5ed' }}>
        <div className="px-12 py-16 md:px-20 md:py-24 max-w-screen-2xl mx-auto">
          <h1 className="text-black text-3xl md:text-5xl font-bold font-sans leading-tight">
            MajesticQ - Creating a Premium Brand<br />
            for Natural Animal Care
          </h1>
          <p className="text-gray-800 text-sm mt-10 max-w-2xl font-body">
            MajesticQ is devoted to presenting a premium collection of natural horse grooming and care products, 
            developed by experts with over 10 years of experience in collaboration with equestrians who understand 
            the daily challenges of horse grooming and care.
          </p>
        </div>
      </section>

      {/* Project Overview Section */}
      <section className="w-full bg-white">
        <div className="px-6 py-10 md:px-10 md:py-12 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-xl font-bold font-sans mb-8">Project Overview</h2>

          <div className="flex flex-col md:flex-row gap-10">
            <div className="flex-1">
              <h3 className="uppercase font-bold font-sans text-xs mb-2">OBJECTIVE</h3>
              <p className="text-sm text-gray-800 font-body">
                Create a comprehensive brand identity and e-commerce platform for MajesticQ, 
                showcasing their premium natural animal care products. The brand needed to convey 
                luxury, natural quality, and expertise in animal care, particularly focusing on 
                horse grooming products.
              </p>
            </div>
            
            <div className="flex-1">
              <h3 className="uppercase font-bold font-sans text-xs mb-2">METHODOLOGY</h3>
              <p className="text-sm text-gray-800 font-body">
                Through extensive market research and stakeholder interviews, I developed a deep understanding 
                of MajesticQ's positioning and target audience. The comprehensive development process included 
                brand identity design, e-commerce platform development, product line design, site mapping, 
                wireframing, and digital marketing strategy.
              </p>
            </div>
            
            <div className="flex-1">
              <h3 className="uppercase font-bold font-sans text-xs mb-2">BRAND STORY</h3>
              <p className="text-sm text-gray-800 font-body">
                MajesticQ combines the love of the natural world with premium animal care, turning environmental 
                consciousness into luxurious products for animal royalty. Their mission is to make animals happy, 
                healthy, and stunning while making the grooming process enjoyable for caretakers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Design Section */}
      <section className="w-full bg-gray-100">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-10">01. Brand Design</h2>
          
          <p className="text-sm text-gray-800 mb-10 max-w-3xl font-body">
            The MajesticQ brand identity was crafted to reflect the premium nature of their products while 
            emphasizing natural ingredients and expert formulations. The design language incorporates elegant 
            typography, earthy color tones, and sophisticated imagery that resonates with equestrian enthusiasts 
            and animal care professionals.
          </p>
        </div>
      </section>

      {/* Full-width image - Brand Design */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img 
          src="/images/projects/majesticq/majesticq-hero-fullproduct-design.png" 
          alt="MajesticQ Brand Design" 
          className="w-full h-auto" 
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            console.error(`Error loading image: ${target.src}`);
            target.src = '/images/projects/majesticq/majesticq-thumb.png';
            target.onerror = null;
          }}
        />
      </motion.div>

      {/* Caption for brand design image */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600 font-body">
            Each visual element was carefully chosen to communicate the brand's commitment to quality, 
            natural ingredients, and expert knowledge in animal care.
          </p>
        </div>
      </section>

      {/* E-commerce Development Section */}
      <section className="w-full bg-white">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-10">02. E-commerce Development</h2>
          
          <p className="text-sm text-gray-800 mb-10 max-w-3xl font-body">
            A robust e-commerce platform was developed for MajesticQ to showcase their premium product line 
            while providing a seamless shopping experience. The online store was built with a focus on stunning 
            product photography, detailed product descriptions, and an intuitive user interface.
          </p>
        </div>
      </section>

      {/* Full-width image - E-commerce */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <img 
          src="/images/projects/majesticq/majesticq-ecommerce-brand-development.png" 
          alt="MajesticQ E-commerce Platform" 
          className="w-full h-auto" 
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            console.error(`Error loading image: ${target.src}`);
            target.src = '/images/projects/majesticq/majesticq-thumb.png';
            target.onerror = null;
          }}
        />
      </motion.div>

      {/* Caption for e-commerce image */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600 font-body">
            The platform includes advanced filtering options, allowing customers to search products by animal type, 
            grooming need, or ingredient preferences. The checkout process was optimized for both desktop and mobile 
            experiences, ensuring a frictionless path to purchase. Key features include secure payment processing, 
            account management for repeat customers, detailed product information with usage instructions, and 
            integration with inventory management systems.
          </p>
        </div>
      </section>

      {/* Product Line Design Section */}
      <section className="w-full bg-gray-100">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-10">03. Product Line Design</h2>
          
          <p className="text-sm text-gray-800 mb-10 max-w-3xl font-body">
            I worked closely with MajesticQ's product development team to create cohesive packaging and 
            product design for their entire line of natural animal care products. The design system needed 
            to accommodate various product types while maintaining brand consistency.
          </p>
        </div>
      </section>

      {/* Full-width image - Product Line */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <img 
          src="/images/projects/majesticq/majesticq-product-view.png" 
          alt="MajesticQ Product Line Design" 
          className="w-full h-auto" 
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            console.error(`Error loading image: ${target.src}`);
            target.src = '/images/projects/majesticq/majesticq-thumb.png';
            target.onerror = null;
          }}
        />
      </motion.div>

      {/* Caption for product line image */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600 font-body">
            Each product features premium packaging with clear ingredient information, usage instructions, 
            and the MajesticQ brand story. The product line design creates a strong shelf presence, both 
            online and in physical retail environments. The product line includes shampoos, conditioners, 
            coat polishes, mane detanglers, and specialty care products, each with unique formulations but 
            unified by a consistent design language.
          </p>
        </div>
      </section>

      {/* Site Map Section */}
      <section className="w-full bg-white">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-10">04. Site Map</h2>
          
          <p className="text-sm text-gray-800 mb-10 max-w-3xl font-body">
            A comprehensive site map was developed to structure the MajesticQ e-commerce platform, 
            ensuring intuitive navigation and a logical information hierarchy. The site architecture 
            was designed to guide users through the product discovery process while highlighting the 
            brand's unique selling propositions.
          </p>
        </div>
      </section>

      {/* Full-width image - Site Map */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <img 
          src="/images/projects/majesticq/majesticq-product-categories.png" 
          alt="MajesticQ Site Map" 
          className="w-full h-auto" 
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            console.error(`Error loading image: ${target.src}`);
            target.src = '/images/projects/majesticq/majesticq-thumb.png';
            target.onerror = null;
          }}
        />
      </motion.div>

      {/* Caption for site map image */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600 font-body">
            The site map organizes products by animal type, grooming need, and product category, 
            allowing customers to quickly find the specific solutions they're looking for. Key sections 
            include the product catalog, educational resources about natural ingredients, customer 
            testimonials, and the brand story.
          </p>
        </div>
      </section>

      {/* Wireframes Section */}
      <section className="w-full bg-gray-100">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-10">05. Wireframes</h2>
          
          <p className="text-sm text-gray-800 mb-10 max-w-3xl font-body">
            Detailed wireframes were created for all key pages of the MajesticQ e-commerce platform, 
            establishing the layout and user flow before moving into the visual design phase. The wireframes 
            focused on creating an optimal user experience across desktop and mobile devices.
          </p>
        </div>
      </section>

      {/* Full-width image - Wireframes */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <img 
          src="/images/projects/majesticq/majesticq-brochure.png" 
          alt="MajesticQ Wireframes" 
          className="w-full h-auto" 
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            console.error(`Error loading image: ${target.src}`);
            target.src = '/images/projects/majesticq/majesticq-thumb.png';
            target.onerror = null;
          }}
        />
      </motion.div>

      {/* Caption for wireframes image */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600 font-body">
            The wireframes addressed key user journeys including product discovery, detailed product 
            information review, checkout process, and account management. Special attention was given 
            to creating an immersive product detail page that effectively communicates the benefits and 
            features of each MajesticQ product.
          </p>
        </div>
      </section>

      {/* Colors Section */}
      <section className="w-full bg-white">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-10">06. Colors</h2>
          
          <p className="text-sm text-gray-800 mb-10 max-w-3xl font-body">
            The color palette for MajesticQ was carefully selected to evoke the natural, premium 
            positioning of the brand. Earthy tones combined with rich, sophisticated accents create 
            a visual identity that communicates premium quality and natural ingredients.
          </p>
        </div>
      </section>

      {/* Full-width image - Colors */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <img 
          src="/images/projects/majesticq/product-view-logo.png" 
          alt="MajesticQ Color Palette" 
          className="w-full h-auto" 
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            console.error(`Error loading image: ${target.src}`);
            target.src = '/images/projects/majesticq/majesticq-thumb.png';
            target.onerror = null;
          }}
        />
      </motion.div>

      {/* Caption for colors image */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600 font-body">
            The primary palette features deep forest greens, warm browns, and subtle gold accents, 
            reflecting the natural ingredients and premium quality of the products. Secondary colors 
            provide versatility for different product categories while maintaining brand consistency.
          </p>
        </div>
      </section>

      {/* Logo Concept Section */}
      <section className="w-full bg-gray-100">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-10">07. Logo Concept</h2>
          
          <p className="text-sm text-gray-800 mb-10 max-w-3xl font-body">
            The MajesticQ logo was designed to embody the brand's commitment to premium, natural 
            animal care products. The logo needed to be versatile enough to work across various 
            applications while maintaining its distinctive character.
          </p>
        </div>
      </section>

      {/* Full-width image - Logo */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
      >
        <img 
          src="/images/projects/majesticq/majesticq-logo.png" 
          alt="MajesticQ Logo Concept" 
          className="w-full h-auto" 
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            console.error(`Error loading image: ${target.src}`);
            target.src = '/images/projects/majesticq/majesticq-thumb.png';
            target.onerror = null;
          }}
        />
      </motion.div>

      {/* Caption for logo image */}
      <section className="w-full bg-white border-t border-gray-200">
        <div className="px-12 py-6 md:px-20 md:py-8 max-w-screen-2xl mx-auto">
          <p className="text-xs text-gray-600 font-body">
            The final logo combines elegant typography with a subtle equestrian element, creating 
            a mark that is both sophisticated and approachable. The logo was designed to work across 
            multiple applications including product packaging, website, social media, and marketing materials.
          </p>
        </div>
      </section>

      {/* Typography Section */}
      <section className="w-full bg-white">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-10">08. Typography</h2>
          
          <p className="text-sm text-gray-800 mb-10 max-w-3xl font-body">
            A thoughtful typography system was developed for MajesticQ to enhance readability while 
            reinforcing the brand's premium positioning. The type hierarchy balances elegance with 
            clarity across all brand touchpoints.
          </p>
          
          <div className="mt-8">
            <h3 className="text-lg font-semibold font-sans mb-4">Primary Font: Playfair Display</h3>
            <p className="text-sm text-gray-800 mb-6 font-body">
              Used for headings and display text, Playfair Display brings sophistication and elegance 
              to the brand. Its refined serifs and distinctive character align perfectly with MajesticQ's 
              premium positioning.
            </p>
            
            <h3 className="text-lg font-semibold font-sans mb-4">Secondary Font: Montserrat</h3>
            <p className="text-sm text-gray-800 font-body">
              Montserrat serves as the workhorse font for body copy, navigation, and UI elements. 
              Its clean lines and excellent readability complement the more distinctive Playfair Display, 
              creating a balanced typographic system.
            </p>
          </div>
        </div>
      </section>

      {/* Digital Marketing & Analytics */}
      <section className="w-full bg-gray-100">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-10">09. Digital Marketing & Analytics</h2>
          
          <p className="text-sm text-gray-800 mb-10 max-w-3xl font-body">
            A comprehensive digital marketing strategy was developed to support the launch and ongoing 
            promotion of the MajesticQ brand. The strategy included targeted advertising, content marketing, 
            social media management, and email campaigns, all supported by robust analytics.
          </p>
          
          <div className="mt-8">
            <h3 className="text-lg font-semibold font-sans mb-4">Key Marketing Initiatives</h3>
            <ul className="list-disc pl-5 text-sm text-gray-800 space-y-3 font-body">
              <li>Targeted social media campaigns focusing on equestrian communities and animal care professionals</li>
              <li>Educational content series highlighting the benefits of natural ingredients in animal care</li>
              <li>Influencer partnerships with respected equestrians and veterinarians</li>
              <li>Email marketing program for customer retention and repeat purchases</li>
              <li>Analytics implementation to track user behavior and optimize conversion rates</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="w-full bg-white">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-10">Client Testimonials</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg">
              <svg className="w-8 h-8 text-gray-400 mb-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-sm text-gray-800 mb-4 font-body">
                "Working with the team on our MajesticQ brand was an exceptional experience. They truly understood our vision 
                for creating premium, natural animal care products and translated that into a cohesive brand identity and 
                e-commerce platform that has exceeded our expectations."
              </p>
              <div>
                <p className="font-medium font-sans">Sarah Johnson</p>
                <p className="text-sm text-gray-600 font-body">Founder, MajesticQ</p>
              </div>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-lg">
              <svg className="w-8 h-8 text-gray-400 mb-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-sm text-gray-800 mb-4 font-body">
                "The attention to detail in our product packaging design and e-commerce platform has been instrumental in 
                establishing MajesticQ as a premium brand in the animal care market. The strategic approach to our digital 
                marketing has helped us connect with our target audience effectively."
              </p>
              <div>
                <p className="font-medium font-sans">Michael Roberts</p>
                <p className="text-sm text-gray-600 font-body">Marketing Director, MajesticQ</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects Section */}
      <section className="w-full bg-gray-100">
        <div className="px-12 py-16 md:px-20 md:py-20 max-w-screen-2xl mx-auto">
          <h2 className="text-black text-2xl md:text-3xl font-bold font-sans mb-10">Related Projects</h2>
          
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
          <p className="text-sm text-gray-600 font-body"> 2024 MajesticQ. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default MajesticqBrandingProject;
