'use client';

import Image from 'next/image';
import { ArrowUpRight, Play } from 'lucide-react';
import { cva } from 'class-variance-authority';
import { SocialIcon } from '@/components/shared/social-icon';
import type { TPodcast } from '../types/podcast';

/**
 * `marquee` — fixed size for the scrolling strip on /media.
 * `featured` — fills its column (Home page media overview) with larger text.
 */
type TPodcastCardSize = 'marquee' | 'featured';

const podcastCardVariants = cva(
  'group/card relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-card text-left shadow-xs transition-all duration-300 hover:border-primary/50 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
  {
    variants: {
      size: {
        marquee: 'h-[280px] w-[290px] shrink-0 md:h-[312px] md:w-[340px]',
        featured: 'w-full',
      },
    },
    defaultVariants: { size: 'marquee' },
  }
);

const podcastCardBodyVariants = cva('flex flex-1 flex-col justify-between', {
  variants: {
    size: {
      marquee: 'gap-2 p-3.5',
      featured: 'gap-4 p-4 md:p-5',
    },
  },
  defaultVariants: { size: 'marquee' },
});

const podcastCardTitleVariants = cva(
  'line-clamp-2 leading-snug font-bold text-foreground transition-colors group-hover/card:text-primary',
  {
    variants: {
      size: {
        marquee: 'text-xs md:text-sm',
        featured: 'text-base md:text-lg',
      },
    },
    defaultVariants: { size: 'marquee' },
  }
);

const podcastCardPrimaryMetaVariants = cva('truncate font-semibold text-foreground', {
  variants: {
    size: {
      marquee: 'text-xs leading-4',
      featured: 'text-sm md:text-base',
    },
  },
  defaultVariants: { size: 'marquee' },
});

const podcastCardSecondaryMetaVariants = cva('truncate font-medium text-muted-foreground', {
  variants: {
    size: {
      marquee: 'text-[11px] leading-4',
      featured: 'text-sm',
    },
  },
  defaultVariants: { size: 'marquee' },
});

const IMAGE_SIZES: Record<TPodcastCardSize, string> = {
  marquee: '(max-width: 767px) 290px, 340px',
  featured: '(min-width: 1024px) 58vw, 100vw',
};

type TPodcastCardProps = {
  podcast: TPodcast;
  onSelect: (podcast: TPodcast) => void;
  size?: TPodcastCardSize;
};

export function PodcastCard({ podcast, onSelect, size = 'marquee' }: Readonly<TPodcastCardProps>) {
  const metaItems = [podcast.clientName, podcast.clientDesignation, podcast.projectName]
    .map((item) => item?.trim())
    .filter((item): item is string => Boolean(item));

  const primaryMeta = metaItems[0] ?? 'নজরুল সিটি পডকাস্ট';
  const secondaryMeta = metaItems.slice(1).join(' · ');

  function handleClick() {
    onSelect(podcast);
  }

  return (
    <button type="button" onClick={handleClick} className={podcastCardVariants({ size })}>
      {/* 16:9  Thumbnail Container */}
      <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-muted">
        <Image
          src={podcast.thumbnailUrl}
          alt={podcast.title}
          fill
          sizes={IMAGE_SIZES[size]}
          className="object-cover transition-transform duration-500 group-hover/card:scale-105"
        />

        {/*  Glassmorphic Play Button  */}
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <span className="flex size-11 items-center justify-center rounded-full bg-primary/80 text-white shadow-md transition-all duration-300 group-hover/card:scale-110 group-hover/card:border-primary group-hover/card:bg-primary sm:size-13">
            <Play className="size-4.5 translate-x-0.5 fill-current sm:size-5" aria-hidden="true" />
          </span>
        </div>

        {/* Bottom Left: YouTube Icon Badge */}
        <div
          aria-hidden="true"
          className="absolute bottom-1 left-2.5 z-10 inline-flex items-center justify-center rounded-md text-primary select-none"
        >
          <SocialIcon name="youtube" className="size-8" />
        </div>

        {/* Video Duration Pill Badge */}
        <div className="absolute right-2.5 bottom-2.5 z-10 rounded-md bg-black/80 px-2 py-0.5 font-mono text-xs font-semibold text-white backdrop-blur-xs select-none">
          {podcast.duration}
        </div>
      </div>

      {/* Card Content Footer — Title on top, 2-line metadata anchored at bottom */}
      <div className={podcastCardBodyVariants({ size })}>
        {/* Title (max 2 lines) */}
        <h3 className={podcastCardTitleVariants({ size })}>{podcast.title}</h3>

        {/* Bottom Footer: fixed min-height so the top divider aligns across 1-line and 2-line cards */}
        <div className="flex min-h-10 items-center justify-between gap-2 border-t border-border/60 pt-2">
          <div className="min-w-0 flex-1">
            <p className={podcastCardPrimaryMetaVariants({ size })}>{primaryMeta}</p>
            {secondaryMeta ? (
              <p className={podcastCardSecondaryMetaVariants({ size })}>{secondaryMeta}</p>
            ) : null}
          </div>
          <ArrowUpRight
            className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover/card:text-primary"
            aria-hidden="true"
          />
        </div>
      </div>
    </button>
  );
}
