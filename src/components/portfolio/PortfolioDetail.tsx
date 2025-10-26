// @ts-nocheck
/** @jsxImportSource react */
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getPortfolioImages } from '@/utils/portfolio-utils';
import { fixImageUrlWithFallback } from '../../utils/image-utils';
import PortfolioDetailGallery from './PortfolioDetailGallery';

export interface PortfolioImage {
  url: string;
  caption?: string;
  width?: number;
  height?: number;
}

const PortfolioDetail = () => {
  const { folderName } = useParams<{ folderName: string }>();
  const [images, setImages] = useState<PortfolioImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (folderName) {
      setLoading(true);
      setError(null);
      
      try {
        // Normalize folder name to match the case in the file system
        // This is important for case-sensitive file systems
        let normalizedFolderName = folderName;
        
        // Special case handling for "art" folder which is capitalized in the file system
        if (folderName.toLowerCase() === 'art') {
          normalizedFolderName = 'Art';
        }
        
        console.log(`Loading images for folder: ${normalizedFolderName}`);
        const folderImages = getPortfolioImages(normalizedFolderName);
        
        // Log for debugging
        console.log(`Loaded ${folderImages.length} images for folder: ${normalizedFolderName}`);
        
        // Add proper error handling for each image
        const processedImages = folderImages.map(img => ({
          ...img,
          url: fixImageUrlWithFallback(img.url, '/placeholder.svg')
        }));
        
        setImages(processedImages);
        setLoading(false);
      } catch (err) {
        console.error('Error loading portfolio images:', err);
        setError('Failed to load images. Please try again later.');
        setLoading(false);
      }
    }
  }, [folderName]);

  if (!folderName) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">Portfolio</h1>
        <p>No folder selected. Please go back to the portfolio page.</p>
        <Link to="/portfolio" className="text-primary hover:underline mt-4 inline-block">
          Back to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex items-center mb-8">
        <Link 
          to="/portfolio" 
          className="flex items-center text-primary hover:text-primary/80 transition-colors mr-4"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Portfolio
        </Link>
        <h1 className="text-3xl font-bold">{folderName}</h1>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      ) : error ? (
        <div className="bg-destructive/10 text-destructive p-4 rounded-lg mb-8">
          <p>{error}</p>
        </div>
      ) : images.length === 0 ? (
        <div className="bg-muted p-4 rounded-lg mb-8">
          <p>No images found in this folder.</p>
        </div>
      ) : (
        <PortfolioDetailGallery images={images} title={`${folderName} Gallery`} />
      )}
    </div>
  );
};

export default PortfolioDetail;