import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectImage } from "./ProjectImage";
import type { GalleryImage } from "@/types/project";

interface ProjectLightboxProps {
  selectedImage: GalleryImage | null;
  currentImageIndex: number;
  gallery: GalleryImage[];
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onThumbnailClick: (image: GalleryImage, index: number) => void;
}

export function ProjectLightbox({
  selectedImage,
  currentImageIndex,
  gallery,
  onClose,
  onPrev,
  onNext,
  onThumbnailClick,
}: ProjectLightboxProps) {
  if (!selectedImage) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
        onClick={onClose}
      >
        <div className="container max-w-7xl mx-auto px-4 relative">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white"
            onClick={onClose}
          >
            <X className="w-6 h-6" />
          </Button>
          <div className="flex flex-col items-center justify-between h-full">
            <div className="flex items-center justify-between w-full">
              <Button
                variant="ghost"
                size="icon"
                className="text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  onPrev();
                }}
              >
                <ChevronLeft className="w-8 h-8" />
              </Button>
              <div className="relative max-h-[70vh]">
                <ProjectImage
                  src={selectedImage.url}
                  alt={selectedImage.caption}
                  className="max-h-[70vh] w-auto"
                  preload
                />
                <p className="text-white text-center mt-4">{selectedImage.caption}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  onNext();
                }}
              >
                <ChevronRight className="w-8 h-8" />
              </Button>
            </div>

            {/* Thumbnails Strip */}
            <div 
              className="flex gap-2 mt-4 overflow-x-auto pb-2 max-w-full"
              onClick={e => e.stopPropagation()}
            >
              {gallery?.map((image, index) => (
                <motion.div
                  key={image.url}
                  className={`relative flex-shrink-0 cursor-pointer transition-all duration-200 ${
                    currentImageIndex === index 
                      ? 'ring-2 ring-purple-500 ring-offset-2 ring-offset-black' 
                      : 'opacity-50 hover:opacity-100'
                  }`}
                  onClick={() => onThumbnailClick(image, index)}
                >
                  <ProjectImage
                    src={image.url}
                    alt={image.caption}
                    className="h-20 w-auto"
                    useThumbnail
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
