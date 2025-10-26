import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link } from 'react-router-dom';
import { PageHeader } from '../components/ui/page-header';
import { PortfolioImage } from '../components/portfolio/PortfolioDetail';
import PortfolioDetailGallery from '../components/portfolio/PortfolioDetailGallery';
import { getPortfolioImages } from '../utils/portfolio-utils';

export default function PortfolioDetailPage() {
  const { folderName } = useParams<{ folderName: string }>();
  const [loading, setLoading] = useState(true);
  const [images, setImages] = useState<PortfolioImage[]>([]);

  useEffect(() => {
    async function loadImages() {
      if (!folderName) return;
      
      setLoading(true);
      console.log(`Loading images for folder: ${folderName}`);
      try {
        const imagesData = await getPortfolioImages(folderName);
        console.log(`Loaded ${imagesData.length} images for ${folderName}:`, imagesData);
        setImages(imagesData);
      } catch (error) {
        console.error(`Error loading images for ${folderName}:`, error);
      } finally {
        setLoading(false);
      }
    }

    loadImages();
  }, [folderName]);

  if (!folderName) {
    return (
      <div className="container py-12 text-center">
        <p>Invalid portfolio category</p>
        <Link to="/portfolio" className="text-primary hover:underline mt-4 inline-block">
          Back to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{folderName.replace(/-/g, ' ')} Portfolio | My Creative Work</title>
        <meta name="description" content={`Browse through my ${folderName.replace(/-/g, ' ')} portfolio projects.`} />
      </Helmet>

      <PageHeader
        title={`${folderName.replace(/-/g, ' ')} Portfolio`}
        subtitle="A visual digital discovery exploring concepts, philosophies, and design styles curated through AI-powered experimentation — using technology to communicate ideas and unlock new creative possibilities"
      />

      <div className="container mb-8">
        <Link 
          to="/portfolio" 
          className="text-primary hover:underline inline-flex items-center px-4 py-2 bg-primary/10 rounded-md hover:bg-primary/20 transition-colors"
          onClick={(e) => {
            console.log("Back to portfolio link clicked");
            // No need for additional handler, the Link component will handle navigation
          }}
        >
          &larr; Back to all categories
        </Link>
      </div>

      {loading ? (
        <div className="container py-12 text-center">
          <p>Loading images...</p>
        </div>
      ) : images.length === 0 ? (
        <div className="container py-12 text-center">
          <p>No images found in this category.</p>
          <Link to="/portfolio" className="text-primary hover:underline mt-4 inline-block">
            Back to Portfolio
          </Link>
        </div>
      ) : (
        <PortfolioDetailGallery folderName={folderName} images={images} />
      )}
    </>
  );
}
