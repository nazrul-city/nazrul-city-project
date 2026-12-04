'use client';

import { useState } from 'react';
import { Reveal } from '@/components/shared/reveal';
import { getStaggerClass } from '@/utils/stagger-class';
import type { TFacebookReel } from '../types/facebook-reel';
import { ReelCard } from './reel-card';
import { ReelVideoModal } from './reel-video-modal';

type TReelsInteractiveGridProps = {
  reels: readonly TFacebookReel[];
};

export function ReelsInteractiveGrid({ reels }: Readonly<TReelsInteractiveGridProps>) {
  const [selectedReel, setSelectedReel] = useState<TFacebookReel | null>(null);

  function handleSelectReel(reel: TFacebookReel) {
    setSelectedReel(reel);
  }

  function handleCloseModal() {
    setSelectedReel(null);
  }

  return (
    <>
      {/* group/reels lets siblings dim when any one card is hovered.
          [@media(hover:hover)] ensures the effect only fires on pointer devices — never on touch. */}
      <div className="group/reels grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-5">
        {reels.map((reel, index) => (
          <div
            key={reel.id}
            className="transition-opacity duration-300 [@media(hover:hover)]:group-hover/reels:opacity-30 [@media(hover:hover)]:hover:opacity-100!"
          >
            {/* Reveal sits inside the dimming wrapper so the two opacity effects never fight. */}
            <Reveal className={getStaggerClass(index)}>
              <ReelCard reel={reel} onSelect={handleSelectReel} />
            </Reveal>
          </div>
        ))}
      </div>

      {/* Interactive Video Playback Modal */}
      <ReelVideoModal reel={selectedReel} onClose={handleCloseModal} />
    </>
  );
}
