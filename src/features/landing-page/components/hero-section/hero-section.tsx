import Image from 'next/image';
import { Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { BorderBeam } from '@/components/ui/border-beam';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  FeaturedHeroCard,
  type TFeaturedHeroCardProps,
} from '@/features/landing-page/components/hero-section/featured-hero-card';
import { HeroCtaButton } from './hero-cta-button';
import { HeroStats, type THeroStatItem } from './hero-stats';
import { Marquee } from '@/components/shared/marquee';
import type { TSiteNotice } from '@/features/site-notice/queries';

export type THeroPropertyCard = TFeaturedHeroCardProps;

/** Size and motion shared by both hero buttons, so they always match. */
const HERO_BUTTON_CLASS =
  'h-11 gap-1.5 rounded-lg px-4 text-sm font-semibold transition-transform duration-200 hover:scale-102 active:scale-98 md:h-13 md:gap-2 md:rounded-xl md:px-6 md:text-base';

export type THeroSectionProps = {
  backgroundImageSrc?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
  /** Number dialled by the secondary "call" button. The button is hidden when empty. */
  callPhone?: string;
  propertyCard?: THeroPropertyCard | null;
  marqueeNotice?: TSiteNotice | null;
  stats?: readonly THeroStatItem[];
  showStats?: boolean;
  className?: string;
};

export function HeroSection({
  backgroundImageSrc = '/images/landing-page/hero-bg.jpeg',
  eyebrow = 'প্লট, ফ্ল্যাট ও জমি',
  title = 'এমন একটি জায়গা খুঁজে নিন যা বাড়ির মতো মনে হয়।',
  description = 'স্বচ্ছ মূল্য নির্ধারণ, যাচাইকৃত দলিল এবং প্রথম পরিদর্শন থেকে হস্তান্তর পর্যন্ত একটি নির্বিঘ্ন প্রক্রিয়া। আত্মবিশ্বাসের সাথে প্রধান আবাসিক প্লট এবং প্রিমিয়াম ইউনিটে বিনিয়োগ করুন।',
  ctaText = 'জমি, প্লট ও ফ্ল্যাট দেখুন',
  ctaHref = '#services',
  callPhone,
  propertyCard = null,
  marqueeNotice = null,
  stats,
  showStats = true,
  className,
}: THeroSectionProps) {
  const showMarquee =
    marqueeNotice !== null && marqueeNotice.isEnabled && marqueeNotice.message.trim().length > 0;

  return (
    <div className="relative">
      <section
        id="hero"
        aria-labelledby="hero-heading"
        className={cn(
          'relative flex min-h-[88vh] w-full items-center overflow-hidden bg-background pb-12 md:min-h-[92vh] md:pb-16 lg:min-h-[96vh] lg:pb-20',
          className
        )}
      >
        <Image
          src={backgroundImageSrc}
          alt="Nazrul City Properties Overview"
          fill
          priority
          sizes="100vw"
          className="scale-100 object-cover object-center blur-xs md:object-right"
        />

        <div
          className="absolute inset-0 bg-foreground/50 dark:bg-background/70"
          aria-hidden="true"
        />

        {showMarquee ? (
          <div className="absolute top-18 right-0 left-0 z-10 border-b border-border/20 bg-background/30 py-2.5 backdrop-blur-sm">
            <Marquee
              speed={50}
              gap={100}
              pauseOnHover
              className="text-xs font-semibold tracking-wider text-primary uppercase md:text-sm"
            >
              <p>{marqueeNotice.message.trim()}</p>
            </Marquee>
          </div>
        ) : null}

        <div className="relative mx-auto flex w-full max-w-6xl flex-col justify-between gap-10 px-4 pt-32 pb-20 md:flex-row md:items-end md:gap-8 md:px-6 md:pt-36 md:pb-24 lg:px-8 lg:pt-40 lg:pb-28">
          <div className="flex max-w-2xl flex-col items-start gap-5 md:max-w-xl lg:max-w-2xl">
            {eyebrow ? (
              <div className="relative inline-flex animate-fade-up items-center justify-center overflow-hidden rounded-full p-0.75 shadow-xs">
                <BorderBeam />
                <div className="relative inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/90 px-3.5 py-1 text-xs font-medium text-foreground backdrop-blur-md">
                  <span className="font-semibold">{eyebrow}</span>
                </div>
              </div>
            ) : null}

            <h1
              id="hero-heading"
              className="font-heading text-3xl leading-[1.12] font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl"
            >
              {title}
            </h1>

            {description ? (
              <p className="max-w-xl animate-fade-up text-base leading-relaxed text-foreground text-white stagger-1 md:text-lg">
                {description}
              </p>
            ) : null}

            <div className="flex animate-fade-up flex-wrap gap-3 pt-2 stagger-2">
              <HeroCtaButton
                href={ctaHref}
                className={cn(buttonVariants(), HERO_BUTTON_CLASS, 'group shadow-md md:shadow-lg')}
              >
                <span>{ctaText}</span>
              </HeroCtaButton>

              {callPhone ? (
                <a
                  href={`tel:${callPhone}`}
                  aria-label={`কল করুন ${callPhone}`}
                  className={cn(buttonVariants({ variant: 'outline' }), HERO_BUTTON_CLASS)}
                >
                  <Phone className="size-4 md:size-5" aria-hidden="true" />
                  <span>কল করুন</span>
                </a>
              ) : null}
            </div>
          </div>

          {propertyCard ? <FeaturedHeroCard {...propertyCard} /> : null}
        </div>
      </section>

      {showStats ? (
        <div className="relative z-10 mx-auto -mt-10 max-w-6xl animate-fade-up px-4 stagger-4 md:-mt-14 md:px-6 lg:-mt-16 lg:px-8">
          <HeroStats stats={stats} />
        </div>
      ) : null}
    </div>
  );
}
