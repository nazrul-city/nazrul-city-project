import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionLayout } from '@/components/layout';
import { Reveal } from '@/components/shared/reveal';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { TGalleryPhoto } from '../types/gallery-photo';
import type { TPodcast } from '../types/podcast';
import { FeaturedPodcastCard } from './featured-podcast-card';
import { GalleryPhotoGrid } from './gallery-photo-grid';

type TMediaOverviewSectionProps = {
  featuredPodcast: TPodcast | null;
  photos: readonly TGalleryPhoto[];
};

/** Home page preview of /media: one featured interview beside the latest photos. */
export function MediaOverviewSection({
  featuredPodcast,
  photos,
}: Readonly<TMediaOverviewSectionProps>) {
  const hasPhotos = photos.length > 0;

  if (!featuredPodcast && !hasPhotos) {
    return null;
  }

  const hasBoth = Boolean(featuredPodcast) && hasPhotos;

  return (
    <SectionLayout id="media-overview" aria-labelledby="media-overview-heading">
      <Reveal>
        <h2 id="media-overview-heading" className="text-center text-balance">
          মিডিয়া ও কার্যক্রম
        </h2>
        <p className="mx-auto mt-2 max-w-prose text-center text-base text-muted-foreground">
          আমাদের প্রকল্পের বাস্তব মুহূর্ত আর সন্তুষ্ট গ্রাহকদের অভিজ্ঞতা — নিজের চোখে দেখুন।
        </p>
      </Reveal>

      <div
        className={cn(
          'mt-8 grid gap-4 md:mt-10 md:gap-6',
          hasBoth && 'lg:grid-cols-12 lg:items-start'
        )}
      >
        {featuredPodcast ? (
          <Reveal className={cn(hasBoth ? 'lg:col-span-7' : 'mx-auto w-full max-w-3xl')}>
            <FeaturedPodcastCard podcast={featuredPodcast} />
          </Reveal>
        ) : null}

        {hasPhotos ? (
          <Reveal className={cn(hasBoth && 'lg:col-span-5')}>
            <GalleryPhotoGrid
              photos={photos}
              gridClassName={cn('md:grid-cols-3', hasBoth ? 'lg:grid-cols-2' : 'lg:grid-cols-3')}
            />
          </Reveal>
        ) : null}
      </div>

      <Reveal className="mt-8 flex justify-center md:mt-10">
        <Link
          href="/media"
          className={cn(buttonVariants({ variant: 'default' }), 'min-h-11 gap-2 font-semibold')}
        >
          <span>সব মিডিয়া দেখুন</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </Reveal>
    </SectionLayout>
  );
}
