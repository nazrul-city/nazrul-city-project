'use client';

import { useState } from 'react';
import { Reveal } from '@/components/shared/reveal';
import { cn } from '@/lib/utils';
import { getStaggerClass } from '@/utils/stagger-class';
import type { TGalleryPhoto } from '../types/gallery-photo';
import { PhotoCard } from './photo-card';
import { PhotoLightbox } from './photo-lightbox';

type TGalleryPhotoGridProps = {
  photos: readonly TGalleryPhoto[];
  /** Overrides the column layout, e.g. the 2×2 grid on the Home page. */
  gridClassName?: string;
  /**
   * Each photo fades up on its own when scrolled into view (the full gallery page).
   * Off by default: sections that already reveal the grid as one block would animate twice.
   */
  shouldRevealPhotos?: boolean;
};

/** Photos per row on desktop: the delay restarts on every row, so lower rows never wait long. */
const PHOTOS_PER_ROW = 4;

export function GalleryPhotoGrid({
  photos,
  gridClassName,
  shouldRevealPhotos = false,
}: Readonly<TGalleryPhotoGridProps>) {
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
        {photos.map((photo, index) =>
          shouldRevealPhotos ? (
            <Reveal key={photo.id} className={getStaggerClass(index % PHOTOS_PER_ROW)}>
              <PhotoCard photo={photo} onSelect={handleSelectPhoto} />
            </Reveal>
          ) : (
            <PhotoCard key={photo.id} photo={photo} onSelect={handleSelectPhoto} />
          )
        )}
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
