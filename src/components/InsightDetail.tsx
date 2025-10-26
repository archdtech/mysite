import { useParams } from 'react-router-dom';
import { useWordPressPostBySlug } from '@/hooks/useWordPressContent';
import { formatDate } from '@/lib/utils';
import { CalendarDays } from 'lucide-react';

export function InsightDetail() {
  const { category, slug } = useParams();
  const { 
    data: post, 
    isLoading: isWordPressLoading, 
    error: wordPressError 
  } = useWordPressPostBySlug(slug || '');

  if (isWordPressLoading) {
    return (
      <div className="min-h-screen py-20 flex items-center justify-center bg-[#1a0033]">
        <div className="text-muted-foreground">Loading insight...</div>
      </div>
    );
  }

  if (wordPressError || !post) {
    return (
      <div className="min-h-screen py-20 flex items-center justify-center bg-[#1a0033]">
        <div className="text-destructive">
          {wordPressError ? `Error: ${wordPressError.message}` : 'Insight not found'}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1a0033] py-20">
      <article className="container max-w-4xl mx-auto px-4">
        <header className="mb-12">
          <h1 
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />
          <div className="flex items-center text-muted-foreground text-sm">
            <CalendarDays className="w-4 h-4 mr-2" />
            {formatDate(post.date)}
          </div>
          {post.category_names?.[0] && (
            <div className="text-muted-foreground text-sm">
              {post.category_names[0]}
            </div>
          )}
        </header>

        <div 
          className="prose dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content.rendered }}
        />
      </article>
    </div>
  );
}
