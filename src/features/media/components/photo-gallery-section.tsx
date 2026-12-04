import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionLayout } from '@/components/layout/section-layout';
import { Reveal } from '@/components/shared/reveal';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { TGalleryPhoto } from '../types/gallery-photo';
import { PhotoGalleryInteractive } from './photo-gallery-interactive';

type TPhotoGallerySectionProps = {
  photos: readonly TGalleryPhoto[];
};

export function PhotoGallerySection({ photos }: Readonly<TPhotoGallerySectionProps>) {
  return (
    <SectionLayout id="photo-gallery" aria-labelledby="gallery-heading">
      {/* Section Header — same centered pattern as the home page sections */}
      <Reveal className="mb-8 md:mb-10">
        <h2 id="gallery-heading" className="text-center text-balance">
          ফটোগ্যালারি
        </h2>
        <p className="mx-auto mt-2 max-w-prose text-center text-base text-muted-foreground">
          আমাদের মাঠপর্যায়ের কার্যক্রম, দলিল হস্তান্তর ও গ্রাহকদের বাস্তব মুহূর্তসমূহ
        </p>
      </Reveal>

      {/* Interactive Category Tabs + Photo Grid + Lightbox */}
      <Reveal>
        <PhotoGalleryInteractive photos={photos} />
      </Reveal>

      {/* Centered "সকল ছবি দেখুন" CTA Button */}
      <Reveal className="mt-8 flex justify-center md:mt-10">
        <Link
          href="/media/gallery"
          className={cn(
            buttonVariants({ variant: 'default', size: 'default' }),
            'min-h-11 gap-2 font-semibold'
          )}
        >
          <span>সকল ছবি দেখুন</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </Reveal>
    </SectionLayout>
  );
}
