import { useEffect, useState } from 'react';
import { wordpressApi, WordPressPage } from '@/lib/wordpress-api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function Projects() {
  const [projects, setProjects] = useState<WordPressPage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setIsLoading(true);
        const data = await wordpressApi.getProjects();
        setProjects(data);
      } catch (err) {
        setError('Failed to fetch projects');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (isLoading) {
    return <div>Loading projects...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <Card key={project.id}>
          <CardHeader>
            <CardTitle>{project.title.rendered}</CardTitle>
          </CardHeader>
          <CardContent>
            <div 
              dangerouslySetInnerHTML={{ __html: project.content.rendered }}
              className="prose dark:prose-invert"
            />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
