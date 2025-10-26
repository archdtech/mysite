import { useState, useEffect } from 'react';
import { wordpressApi } from '@/lib/wordpress-api';

export function WordPressDebug() {
  const [projects, setProjects] = useState<any[]>([]);
  const [insights, setInsights] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch projects
        const projectsData = await wordpressApi.getProjects();
        setProjects(projectsData);

        // Fetch insights
        const insightsData = await wordpressApi.getInsights();
        setInsights(insightsData);

      } catch (err) {
        console.error('Debug fetch error:', err);
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Loading WordPress content...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="p-8 bg-[#1a0033] text-white">
      <h1 className="text-3xl mb-6">WordPress Content Debug</h1>
      
      <section className="mb-8">
        <h2 className="text-2xl mb-4">Projects ({projects.length})</h2>
        <ul>
          {projects.map(project => (
            <li key={project.id} className="mb-2">
              <strong>{project.title.rendered}</strong> 
              <span className="ml-2 text-sm text-gray-400">Slug: {project.slug}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl mb-4">Insights ({insights.length})</h2>
        <ul>
          {insights.map(insight => (
            <li key={insight.id} className="mb-2">
              <strong>{insight.title.rendered}</strong>
              <span className="ml-2 text-sm text-gray-400">Slug: {insight.slug}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
