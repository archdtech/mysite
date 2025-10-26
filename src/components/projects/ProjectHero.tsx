import { Link } from "react-router-dom";
import { ArrowLeft, CalendarDays, Github, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectImage } from "./ProjectImage";
import type { ProjectContent } from "@/types/project";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

interface ProjectHeroProps {
  project: ProjectContent;
}

export function ProjectHero({ project }: ProjectHeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-content", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.2
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef} className="relative h-[60vh] min-h-[400px] w-full overflow-hidden bg-[#1a0033]">
      <div className="absolute inset-0">
        <ProjectImage
          src={project.heroImage || project.thumbnail}
          alt={project.title}
          className="w-full h-full"
          preload
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a0033] via-[#1a0033]/80 to-[#1a0033]/20" />
      </div>
      <div className="container relative h-full max-w-[1200px]">
        <div className="hero-content absolute bottom-0 left-0 right-0 p-8 space-y-6">
          <Button variant="outline" size="sm" asChild className="bg-purple-900/20 border-purple-700/30 text-purple-200/80 hover:text-purple-200">
            <Link to="/projects" className="flex items-center">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Projects
            </Link>
          </Button>

          <div className="space-y-4">
            <div className="flex items-center gap-4 flex-wrap">
              <Badge className="bg-purple-600 text-white">
                {project.category}
              </Badge>
              <div className="flex items-center text-sm text-purple-200/80">
                <CalendarDays className="w-4 h-4 mr-1" />
                {project.date}
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-purple-200 text-transparent bg-clip-text">
              {project.title}
            </h1>

            <p className="text-xl text-purple-200/80 max-w-2xl font-body">
              {project.description}
            </p>

            <div className="flex gap-4 pt-4">
              {project.github && (
                <Button asChild className="bg-purple-600 hover:bg-purple-700">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    View Source
                  </a>
                </Button>
              )}
              {project.demo && (
                <Button variant="outline" asChild className="border-purple-700/30 text-purple-200 hover:text-purple-200">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
