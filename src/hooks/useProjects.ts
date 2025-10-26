
import { useState, useEffect } from 'react';
import type { ProjectContent } from '@/types/project';

export function useProjects() {
  const [projects, setProjects] = useState<ProjectContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProjects() {
      try {
        setLoading(true);
        
        // Import projects data
        const { getProjectsData } = await import('@/data/projects');
        const projectsData = await getProjectsData();
        
        // Only include ultiro-branding and eqiro-branding
        const filteredProjects = projectsData.items.filter(
          project => project.slug === 'ultiro-branding' || project.slug === 'eqiro-branding'
        );
        
        setProjects(filteredProjects);
      } catch (error) {
        console.error('Error loading projects:', error);
        setError('Failed to load projects');
      } finally {
        setLoading(false);
      }
    }

    loadProjects();
  }, []);

  return { projects, loading, error };
}
