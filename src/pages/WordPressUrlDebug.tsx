import { useState, useEffect } from 'react';
import { useWordPressPostByUrl } from '@/hooks/useWordPressContent';

export function WordPressUrlDebug() {
  const [url, setUrl] = useState('https://alaaalmallah.com/content/uncategorized/hello-world/');
  const { data: post, isLoading, error } = useWordPressPostByUrl(url);

  useEffect(() => {
    console.log('WordPressUrlDebug Component:', {
      url,
      post,
      isLoading,
      error
    });
  }, [url, post, isLoading, error]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submitting URL:', url);
  };

  return (
    <div className="p-8 bg-[#1a0033] text-white min-h-screen">
      <h1 className="text-3xl mb-6">WordPress URL Debug</h1>
      
      <form onSubmit={handleSubmit} className="mb-6">
        <input 
          type="text" 
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full p-2 text-black"
          placeholder="Enter WordPress post URL"
        />
        <button 
          type="submit" 
          className="mt-2 px-4 py-2 bg-blue-500 text-white"
        >
          Fetch Post
        </button>
      </form>

      {isLoading && <div>Loading...</div>}
      
      {error && (
        <div className="text-red-500">
          Error: {error instanceof Error ? error.message : 'Unknown error'}
        </div>
      )}

      {post && (
        <div>
          <h2 className="text-2xl font-bold mb-4" 
              dangerouslySetInnerHTML={{ __html: post.title.rendered }} 
          />
          <div 
            className="prose prose-invert"
            dangerouslySetInnerHTML={{ __html: post.content.rendered }} 
          />
          <div className="mt-4">
            <strong>URL:</strong> {post.link}
            <br />
            <strong>Date:</strong> {post.date}
          </div>
        </div>
      )}
    </div>
  );
}
