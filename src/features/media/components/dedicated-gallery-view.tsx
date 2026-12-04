import { Reveal } from '@/components/shared/reveal';
import type { TCategoryFilter, TGalleryPhoto } from '../types/gallery-photo';
import { GalleryCategorySelect } from './gallery-category-select';
import { GalleryPagination } from './gallery-pagination';
import { GalleryPhotoGrid } from './gallery-photo-grid';

type TDedicatedGalleryViewProps = {
  photos: readonly TGalleryPhoto[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
  currentCategory: TCategoryFilter;
  limit: number;
};

export function DedicatedGalleryView({
  photos,
  totalCount,
  totalPages,
  currentPage,
  currentCategory,
  limit,
}: Readonly<TDedicatedGalleryViewProps>) {
  return (
    <div className="flex flex-col">
      {/* Category Filter Select & Count Row */}
      <div className="mb-6 flex animate-fade-up flex-col gap-4 stagger-2 md:mb-8 md:flex-row md:items-center md:justify-between">
        <GalleryCategorySelect currentCategory={currentCategory} />

        {/* Results Count Summary  */}
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span>মোট {totalCount}টি ছবি</span>
          {totalPages > 1 ? (
            <>
              <span>·</span>
              <span>
                পৃষ্ঠা {currentPage} / {totalPages}
              </span>
            </>
          ) : null}
        </div>
      </div>

      {/* Grid of Photos */}
      {photos.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-border py-12 text-center text-muted-foreground">
          <p className="text-base">এই ক্যাটাগরিতে এখনও কোনো ছবি যুক্ত করা হয়নি।</p>
        </div>
      ) : (
        <GalleryPhotoGrid photos={photos} shouldRevealPhotos />
      )}

      {/* Pagination Controls  */}
      <Reveal>
        <GalleryPagination
          currentPage={currentPage}
          totalPages={totalPages}
          category={currentCategory}
          limit={limit}
          basePath="/media/gallery"
        />
      </Reveal>
    </div>
  );
}
