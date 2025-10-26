import { useQuery } from '@tanstack/react-query';
import { wordpressApi } from '@/lib/wordpress-api';

export function useWordPressProjects() {
  return useQuery({
    queryKey: ['wordpress-projects'],
    queryFn: () => wordpressApi.getProjects(),
    onSuccess: (data) => {
      console.log('Projects fetched:', data);
    },
    onError: (error) => {
      console.error('Error fetching projects:', error);
    }
  });
}

export function useWordPressProject(slug: string) {
  return useQuery({
    queryKey: ['wordpress-project', slug],
    queryFn: () => wordpressApi.getPageBySlug(slug),
    enabled: !!slug,
    onSuccess: (data) => {
      console.log('Project fetched:', data);
    },
    onError: (error) => {
      console.error('Error fetching project:', error);
    }
  });
}

export function useWordPressInsights() {
  return useQuery({
    queryKey: ['wordpress-insights'],
    queryFn: () => wordpressApi.getInsights(),
    onSuccess: (data) => {
      console.log('Insights fetched:', data);
    },
    onError: (error) => {
      console.error('Error fetching insights:', error);
    }
  });
}

export function useWordPressPostBySlug(slug: string) {
  return useQuery({
    queryKey: ['wordpress-post', slug],
    queryFn: () => {
      console.log('Fetching WordPress post by slug:', slug);
      return wordpressApi.getPostBySlug(slug);
    },
    enabled: !!slug,
    onSuccess: (data) => {
      console.log('WordPress post fetched successfully:', data);
    },
    onError: (error) => {
      console.error('Error fetching WordPress post:', error);
    }
  });
}

export function useWordPressInsight(slug: string) {
  return useQuery({
    queryKey: ['wordpress-insight', slug],
    queryFn: () => wordpressApi.getPostBySlug(slug),
    enabled: !!slug,
    onSuccess: (data) => {
      console.log('Insight fetched:', data);
    },
    onError: (error) => {
      console.error('Error fetching insight:', error);
    }
  });
}

export function useWordPressPostByUrl(url: string) {
  return useQuery({
    queryKey: ['wordpress-post-by-url', url],
    queryFn: () => {
      console.log('useWordPressPostByUrl - Fetching URL:', url);
      return wordpressApi.getPostByUrl(url);
    },
    enabled: !!url,
    onSuccess: (data) => {
      console.log('useWordPressPostByUrl - Success:', data);
    },
    onError: (error) => {
      console.error('useWordPressPostByUrl - Error:', error);
    }
  });
}
