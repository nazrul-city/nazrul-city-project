'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import type { TGalleryPhoto } from '../types/gallery-photo';
import { PhotoCard } from './photo-card';
import { PhotoLightbox } from './photo-lightbox';

type TGalleryPhotoGridProps = {
  photos: readonly TGalleryPhoto[];
  /** Overrides the column layout, e.g. the 2×2 grid on the Home page. */
  gridClassName?: string;
};

export function GalleryPhotoGrid({ photos, gridClassName }: Readonly<TGalleryPhotoGridProps>) {
  const [activePhoto, setActivePhoto] = useState<TGalleryPhoto | null>(null);

  function handleSelectPhoto(photo: TGalleryPhoto) {
    setActivePhoto(photo);
  }

  function handleCloseLightbox() {
    setActivePhoto(null);
  }

  function handleNavigateLightbox(nextPhoto: TGalleryPhoto) {
    setActivePhoto(nextPhoto);
  }

  return (
    <>
      <div
        className={cn(
          'grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4',
          gridClassName
        )}
      >
        {photos.map((photo) => (
          <PhotoCard key={photo.id} photo={photo} onSelect={handleSelectPhoto} />
        ))}
      </div>

      {/* Lightbox Modal */}
      <PhotoLightbox
        photo={activePhoto}
        photos={photos}
        onClose={handleCloseLightbox}
        onNavigate={handleNavigateLightbox}
      />
    </>
  );
}
