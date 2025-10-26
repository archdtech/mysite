import { motion } from "framer-motion";
import { ImageWithFallback } from "@/components/shared/ImageWithFallback";
import type { GalleryImage } from "@/types/project";

interface ProjectGalleryProps {
  gallery: GalleryImage[];
  onImageClick: (image: GalleryImage, index: number) => void;
}

export function ProjectGallery({ gallery, onImageClick }: ProjectGalleryProps) {
  return (
    <div className="container py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {gallery?.map((image, index) => (
          <motion.div
            key={image.url}
            layoutId={`gallery-${index}`}
            className="relative aspect-[4/3] cursor-pointer group"
            onClick={() => onImageClick(image, index)}
          >
            <ImageWithFallback
              src={image.url}
              alt={image.caption || `Gallery image ${index + 1}`}
              className="rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
              useThumbnail
              aspectRatio="4/3"
              objectFit="cover"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-end p-4">
              <p className="text-white text-sm">{image.caption}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
