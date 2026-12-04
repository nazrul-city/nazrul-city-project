import { ExternalLink } from 'lucide-react';
import { SectionLayout } from '@/components/layout/section-layout';
import { Reveal } from '@/components/shared/reveal';
import { SocialIcon } from '@/components/shared/social-icon';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { FACEBOOK_REELS_PAGE_URL } from '../constants';
import type { TFacebookReel } from '../types/facebook-reel';
import { ReelsInteractiveGrid } from './reels-interactive-grid';

type TFacebookReelsSectionProps = {
  reels: readonly TFacebookReel[];
};

export function FacebookReelsSection({ reels }: Readonly<TFacebookReelsSectionProps>) {
  return (
    <SectionLayout id="facebook-reels" aria-labelledby="reels-heading" needTopPadding>
      {/* Section Header — same centered pattern as the home page sections */}
      <Reveal className="mb-8 md:mb-10">
        <h2 id="reels-heading" className="text-center text-balance">
          শীর্ষ ৫টি ফেসবুক রিলস
        </h2>
        <p className="mx-auto mt-2 max-w-prose text-center text-base text-muted-foreground">
          আমাদের সর্বাধিক দেখা ৫টি রিলস
        </p>
      </Reveal>

      {/* Grid of Reels */}
      {reels.length === 0 ? (
        <Reveal className="flex flex-col items-center justify-center rounded-md border border-dashed border-border py-12 text-center text-muted-foreground">
          <p className="text-base">শীঘ্রই আমাদের জনপ্রিয় রিলস যুক্ত করা হবে।</p>
        </Reveal>
      ) : (
        <ReelsInteractiveGrid reels={reels} />
      )}

      {/* Bottom CTA to Facebook Reels Page */}
      <Reveal className="mt-8 flex justify-center md:mt-10">
        <a
          href={FACEBOOK_REELS_PAGE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: 'default', size: 'default' }),
            'min-h-11 gap-2 font-semibold'
          )}
        >
          <SocialIcon name="facebook" className="size-4" />
          <span>আরও রিলস দেখুন</span>
          <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
        </a>
      </Reveal>
    </SectionLayout>
  );
}
