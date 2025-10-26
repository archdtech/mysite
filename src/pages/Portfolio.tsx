import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { PageHeader } from '../components/ui/page-header';
import { getPortfolioFolders } from '../utils/portfolio-utils';
import { PortfolioGalleryMain } from '../components/portfolio/PortfolioGallery';

export default function Portfolio() {
  const [portfolioFolders, setPortfolioFolders] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadFolders() {
      setIsLoading(true);
      try {
        const folders = await getPortfolioFolders();
        console.log("Loaded portfolio folders:", folders);
        // Display all available folders without filtering
        setPortfolioFolders(folders);
      } catch (error) {
        console.error("Error loading portfolio folders:", error);
      } finally {
        setIsLoading(false);
      }
    }

    loadFolders();
  }, []);

  return (
    <>
      <Helmet>
        <title>Portfolio | My Website</title>
        <meta name="description" content="Browse through my creative portfolio work" />
      </Helmet>

      <PageHeader
        title="Portfolio"
        subtitle="A visual digital discovery exploring concepts, philosophies, and design styles curated through AI-powered experimentation — using technology to communicate ideas and unlock new creative possibilities"
      />

      <div className="container py-16 max-w-[80%] mx-auto">
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-14 w-14 border-t-2 border-b-2 border-primary mb-4"></div>
              <p className="text-foreground/70">Loading portfolio...</p>
            </div>
          </div>
        ) : portfolioFolders.length > 0 ? (
          <div className="space-y-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Creative Projects</h2>
              <p className="text-foreground/80 text-lg">
                Explore my portfolio of design work across various categories. Click on any project to view the full gallery.
              </p>
            </div>
            <PortfolioGalleryMain 
              folders={portfolioFolders} 
              navigateToDetailPage={true}
              showFolders={true}
            />
          </div>
        ) : (
          <div className="text-center py-16 px-6 bg-card/30 rounded-xl border border-border/20 max-w-3xl mx-auto">
            <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <svg className="w-10 h-10 text-primary/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-3">No Portfolio Projects Found</h2>
            <p className="text-foreground/70 text-lg max-w-lg mx-auto mb-6">
              We couldn't find any portfolio projects to display. Please check back later as new projects are added regularly.
            </p>
          </div>
        )}
      </div>
    </>
  );
}