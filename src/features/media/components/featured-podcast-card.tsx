'use client';

import { useState } from 'react';
import type { TPodcast } from '../types/podcast';
import { PodcastCard } from './podcast-card';
import { PodcastVideoModal } from './podcast-video-modal';

type TFeaturedPodcastCardProps = {
  podcast: TPodcast;
};

/**
 * Home page media overview video. Same `PodcastCard` design as /media, in its
 * full-width `featured` size. This small client wrapper only owns the modal state,
 * so the section around it can stay a Server Component.
 */
export function FeaturedPodcastCard({ podcast }: Readonly<TFeaturedPodcastCardProps>) {
  const [selectedPodcast, setSelectedPodcast] = useState<TPodcast | null>(null);

  function handleClose() {
    setSelectedPodcast(null);
  }

  return (
    <>
      <PodcastCard podcast={podcast} onSelect={setSelectedPodcast} size="featured" />
      <PodcastVideoModal podcast={selectedPodcast} onClose={handleClose} />
    </>
  );
}
