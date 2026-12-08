import { ExternalLink } from 'lucide-react';
import { SectionLayout } from '@/components/layout/section-layout';
import { Reveal } from '@/components/shared/reveal';
import { SocialIcon } from '@/components/shared/social-icon';
import { buttonVariants } from '@/components/ui/button';
import { SITE_CONFIG } from '@/config/site';
import { cn } from '@/lib/utils';
import type { TPodcast } from '../types/podcast';
import { PodcastMarqueeInteractive } from './podcast-marquee-interactive';

type TPodcastSectionProps = {
  podcasts: readonly TPodcast[];
};

export function PodcastSection({ podcasts }: Readonly<TPodcastSectionProps>) {
  return (
    <SectionLayout id="client-podcasts" aria-labelledby="podcasts-heading">
      {/* Section Header — same centered pattern as the home page sections */}
      <Reveal className="mb-8 md:mb-10">
        <h2 id="podcasts-heading" className="text-center text-balance">
          গ্রাহক সাক্ষাৎকার ও পডকাস্ট
        </h2>
        <p className="mx-auto mt-2 max-w-prose text-center text-base text-muted-foreground">
          নজরুল সিটিতে প্লট ও ফ্ল্যাট ক্রেতাদের বাস্তব অভিজ্ঞতা এবং বিশেষ আলোচনা
        </p>
      </Reveal>

      {/* Marquee or Empty State */}
      <Reveal>
        {podcasts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-border py-12 text-center text-muted-foreground">
            <p className="text-base">শীঘ্রই আমাদের পডকাস্ট ও গ্রাহক সাক্ষাৎকার যুক্ত করা হবে।</p>
          </div>
        ) : (
          <PodcastMarqueeInteractive podcasts={podcasts} />
        )}
      </Reveal>

      {/* Bottom CTA to Official YouTube Channel */}
      <Reveal className="mt-8 flex justify-center md:mt-10">
        <a
          href={SITE_CONFIG.social.youtube}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: 'default', size: 'default' }),
            'min-h-11 gap-2 font-semibold'
          )}
        >
          <SocialIcon name="youtube" className="size-4" />
          <span> আরও সাক্ষাৎকার দেখুন</span>
          <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
        </a>
      </Reveal>
    </SectionLayout>
  );
}
