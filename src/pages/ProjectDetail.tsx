import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Share2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { wordpressApi } from '@/lib/wordpress-api';
import { ProjectContent } from '@/types/project';
import { parseWordPressProjectContent } from '@/utils/wordpress-project-parser';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';

const MarkdownComponents = {
  h1: ({ children }: { children: React.ReactNode }) => (
    <h1 className="text-5xl font-bold mb-8 text-white">
      {children}
    </h1>
  ),
  h2: ({ children }: { children: React.ReactNode }) => (
    <h2 className="text-4xl font-bold mt-16 mb-6 text-white">
      {children}
    </h2>
  ),
  h3: ({ children }: { children: React.ReactNode }) => (
    <h3 className="text-3xl font-semibold mt-12 mb-4 text-white">
      {children}
    </h3>
  ),
  h4: ({ children }: { children: React.ReactNode }) => (
    <h4 className="text-2xl font-semibold mt-8 mb-4 text-white">
      {children}
    </h4>
  ),
  p: ({ children, ...props }: { children: React.ReactNode }) => (
    <p className="mb-6 text-lg text-white leading-relaxed font-body" {...props}>
      {children}
    </p>
  ),
  ul: ({ children }: { children: React.ReactNode }) => (
    <ul className="list-disc pl-8 mb-8 space-y-4 text-white">
      {children}
    </ul>
  ),
  ol: ({ children }: { children: React.ReactNode }) => (
    <ol className="list-decimal pl-8 mb-8 space-y-4 text-white">
      {children}
    </ol>
  ),
  li: ({ children }: { children: React.ReactNode }) => (
    <li className="text-lg leading-relaxed text-white">
      {children}
    </li>
  ),
  a: ({ children, href }: { children: React.ReactNode; href?: string }) => (
    <Link 
      to={href || '#'} 
      className="text-white hover:text-purple-300 underline decoration-white/30 hover:decoration-purple-300/30 transition-colors"
    >
      {children}
    </Link>
  ),
};

function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState<ProjectContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProject = async () => {
      if (!slug) return;

      // Special handling for ultiro-branding project
      if (slug === 'ultiro-branding') {
        console.log("Direct loading of ultiro-branding project");
        try {
          const { getProjectsData } = await import("@/data/projects");
          const localProjectsData = await getProjectsData();
          const ultiroProject = localProjectsData.items.find(p => p.slug === 'ultiro-branding');
          
          if (ultiroProject) {
            console.log("Found ultiro project directly:", ultiroProject);
            setProject(ultiroProject);
            setIsLoading(false);
            return;
          } else {
            throw new Error("Ultiro project not found in local projects");
          }
        } catch (err) {
          console.error("Error loading ultiro project directly:", err);
          setError('Failed to load Ultiro Branding project');
          setIsLoading(false);
          return;
        }
      }
      
      try {
        setIsLoading(true);
        
        // First try to get from WordPress
        try {
          const data = await wordpressApi.getPageBySlug(slug);
          if (data) {
            const parsedProject = parseWordPressProjectContent(data);
            if (parsedProject) {
              setProject(parsedProject);
              return;
            }
          }
        } catch (wpError) {
          console.warn("WordPress project fetch failed:", wpError);
        }
        
        // If WordPress fails or returns no data, try markdown
        try {
          const { getProjectsData } = await import("@/data/projects");
          const localProjectsData = await getProjectsData();
          console.log("Looking for markdown project with slug:", slug);
          console.log("Available markdown projects:", localProjectsData.items.map(p => p.slug));
          
          const markdownProject = localProjectsData.items.find(p => p.slug === slug);
          
          if (markdownProject) {
            console.log("Found markdown project:", markdownProject.title);
            setProject(markdownProject);
            return;
          } else {
            console.warn("No markdown project found with slug:", slug);
          }
        } catch (mdError) {
          console.error("Markdown project fetch failed:", mdError);
          console.error(mdError);
        }
        
        // If we get here, we couldn't find the project
        throw new Error('Project not found in any source');
        
      } catch (err) {
        setError('Failed to fetch project details');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProject();
  }, [slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#1a0033] flex items-center justify-center">
        <div className="text-white/60">Loading project...</div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen bg-[#1a0033] flex items-center justify-center">
        <div className="text-center max-w-2xl px-4">
          <div className="text-3xl text-white mb-4">
            Error: {error || 'Project not found'}
          </div>
          <div className="text-purple-300 mb-6">
            The project with slug "{slug}" could not be found or loaded properly.
          </div>
          <div className="text-white/60 mb-8 text-left">
            <p className="mb-2">Possible reasons:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>The project file may not exist</li>
              <li>The project slug in the URL might be incorrect</li>
              <li>There could be an issue with the image paths</li>
              <li>The markdown content might have formatting errors</li>
            </ul>
          </div>
          <Link to="/projects" className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg">
            Return to Projects
          </Link>
        </div>
      </div>
    );
  }

  // Extract the first image URL from the content if available
  const getFirstImageUrl = (content: string) => {
    const imgMatch = content.match(/<img[^>]+src="([^">]+)"/);
    return imgMatch ? imgMatch[1] : null;
  };

  const featuredImage = project.featuredImage;
  const firstContentImage = getFirstImageUrl(project.content);
  const imageUrl = featuredImage || firstContentImage || '/default-project-image.jpg';

  // Strip HTML tags for description
  const stripHtml = (html: string) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  const description = stripHtml(project.excerpt || project.content).slice(0, 160) + '...';

  return (
    <>
      <Helmet>
        <title>{project.title} | Projects | Alaa Almallah</title>
        <meta name="description" content={description} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="article" />
        <meta property="og:url" content={window.location.href} />
        <meta property="og:title" content={project.title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={imageUrl} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={window.location.href} />
        <meta name="twitter:title" content={project.title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={imageUrl} />

        {/* Project specific meta tags */}
        {project.technologies?.map((tech) => (
          <meta property="article:tag" content={tech} key={tech} />
        ))}
        {project.githubUrl && (
          <meta property="project:repository" content={project.githubUrl} />
        )}
        {project.liveUrl && (
          <meta property="project:demo" content={project.liveUrl} />
        )}
      </Helmet>

      <div className="min-h-screen bg-[#1a0033]">
        {/* Navigation Bar */}
        <nav className="sticky top-0 z-50 bg-[#1a0033]/80 backdrop-blur-sm border-b border-white/10">
          <div className="container max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link
                to="/projects"
                className="inline-flex items-center text-white hover:text-purple-300 transition-colors"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Projects
              </Link>
              <button
                onClick={() => {
                  navigator.share({
                    title: project.title,
                    url: window.location.href,
                  });
                }}
                className="p-2 text-white hover:text-purple-300 transition-colors"
              >
                <Share2 className="h-5 w-5" />
              </button>
            </div>
          </div>
        </nav>

        <div className="container mx-auto px-4 py-12 max-w-6xl">
          {project.heroImage && (
            <img 
              src={project.heroImage} 
              alt={project.title} 
              className="w-full h-[400px] object-cover rounded-xl mb-8"
            />
          )}

          {project.video && (
            <div className="w-full mb-8 rounded-xl overflow-hidden">
              {project.video.includes('iframe') ? (
                <div className="relative pb-[56.25%] h-0">
                  <iframe
                    src={project.video}
                    className="absolute top-0 left-0 w-full h-full"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <video
                  src={project.video}
                  controls
                  className="w-full rounded-xl"
                  playsInline
                >
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
          )}

          <h1 className="text-5xl font-bold mb-8 text-white">
            {project.title}
          </h1>

          <div className="flex items-center space-x-4 mb-8">
            {project.technologies && (
              <div className="flex flex-wrap gap-2">
                {project.technologies.map(tech => (
                  <span 
                    key={tech} 
                    className="px-3 py-1 bg-white/10 text-white rounded-full text-sm border border-white/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>

          {project.tags && project.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tags.map(tag => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm border border-purple-500/30"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div className="prose prose-invert max-w-none mb-8">
            <ReactMarkdown components={MarkdownComponents}>{project.description}</ReactMarkdown>
          </div>

          <div className="flex space-x-6 mb-12">
            {project.githubUrl && (
              <a 
                href={project.githubUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center space-x-2 text-white hover:text-purple-300 transition-colors"
              >
                <FaGithub className="w-5 h-5" /> <span>GitHub Repository</span>
              </a>
            )}

            {project.liveUrl && (
              <a 
                href={project.liveUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center space-x-2 text-white hover:text-purple-300 transition-colors"
              >
                <FaExternalLinkAlt className="w-5 h-5" /> <span>Live Project</span>
              </a>
            )}
          </div>

          {project.gallery && project.gallery.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {project.gallery.map((image, index) => (
                <div key={index} className="rounded-xl overflow-hidden border border-white/10">
                  <img 
                    src={image.url} 
                    alt={image.caption || `Project Gallery Image ${index + 1}`}
                    className="w-full h-64 object-cover transition-transform hover:scale-105 duration-300"
                  />
                  {image.caption && (
                    <div className="p-4 bg-white/5">
                      <p className="text-sm text-white/80">{image.caption}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default ProjectDetail;
