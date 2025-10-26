import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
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

      try {
        setIsLoading(true);
        const data = await wordpressApi.getPageBySlug(slug);
        const parsedProject = parseWordPressProjectContent(data);

        if (!parsedProject) {
          throw new Error('Unable to parse project details');
        }

        setProject(parsedProject);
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
        <div className="text-center">
          <div className="text-xl text-white mb-4">
            Error: {error || 'Project not found'}
          </div>
        </div>
      </div>
    );
  }

  return (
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
  );
}

export default ProjectDetail;
