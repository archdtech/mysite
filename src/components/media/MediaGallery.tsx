import React from 'react';
import Image from 'next/image';
import { MediaAsset, MediaGalleryProps } from '@/lib/media/types';
import { getSrcSet, getImageSizes } from '@/lib/media/utils';
import clsx from 'clsx';

const MediaGallery: React.FC<MediaGalleryProps> = ({
  assets,
  layout,
  className,
  priority = false,
  loading = 'lazy'
}) => {
  const containerClasses = clsx(
    'w-full',
    {
      'grid gap-4': ['double', 'triple', 'grid'].includes(layout),
      'grid-cols-1 md:grid-cols-2': layout === 'double',
      'grid-cols-1 md:grid-cols-2 lg:grid-cols-3': layout === 'triple',
      'grid-cols-2 md:grid-cols-3 lg:grid-cols-4': layout === 'grid',
      'columns-1 md:columns-2 lg:columns-3 gap-4': layout === 'masonry'
    },
    className
  );

  const renderImage = (asset: MediaAsset, index: number) => {
    if (asset.type === 'video') {
      return (
        <div key={asset.id} className="relative aspect-video">
          <video
            src={asset.src}
            poster={asset.thumbnailUrl}
            controls
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      );
    }

    const sizes = getImageSizes(layout);

    return (
      <div
        key={asset.id}
        className={clsx(
          'relative overflow-hidden rounded-lg group',
          layout === 'masonry' ? 'mb-4' : ''
        )}
        style={{
          aspectRatio: asset.width / asset.height
        }}
      >
        <Image
          src={asset.src}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          priority={priority && index === 0}
          loading={loading}
          sizes={sizes}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          placeholder={asset.blurDataUrl ? 'blur' : 'empty'}
          blurDataURL={asset.blurDataUrl}
        />
        {asset.caption && (
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
            <p className="text-white p-4 text-sm">{asset.caption}</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={containerClasses}>
      {assets.map((asset, index) => renderImage(asset, index))}
    </div>
  );
};

export default MediaGallery;
