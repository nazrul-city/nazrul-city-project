import { ArrowRight, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { Marquee } from '@/components/shared/marquee';
import { Reveal } from '@/components/shared/reveal';
import { BorderBeam } from '@/components/ui/border-beam';
import { buttonVariants } from '@/components/ui/button';
import { HERO_LOCATION } from '@/features/landing-page/constants/hero';
import type { TSiteNotice } from '@/features/site-notice/queries';
import { cn } from '@/lib/utils';
import { HeroCtaButton } from './hero-cta-button';
import { HeroGateIllustration } from './hero-gate-illustration';
import { HeroStats, type THeroStatItem } from './hero-stats';

/** Size and motion shared by both hero buttons, so they always match. */
const HERO_BUTTON_CLASS =
  'h-11 gap-1.5 rounded-lg px-4 text-sm font-semibold transition-transform duration-200 hover:scale-102 active:scale-98 md:h-13 md:gap-2 md:rounded-xl md:px-6 md:text-base';

const DEFAULT_TITLE = (
  <>
    এমন একটি জায়গা খুঁজে নিন, <span className="block text-primary">যা বাড়ির মতো মনে হয়।</span>
  </>
);

export type THeroSectionProps = {
  eyebrow?: string;
  title?: ReactNode;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
  /** Number dialled by the secondary "call" button. The button is hidden when empty. */
  callPhone?: string;
  marqueeNotice?: TSiteNotice | null;
  stats?: readonly THeroStatItem[];
  showStats?: boolean;
  className?: string;
};

export function HeroSection({
  eyebrow = 'প্লট, ফ্ল্যাট ও জমি',
  title = DEFAULT_TITLE,
  description = 'স্বচ্ছ মূল্য নির্ধারণ, যাচাইকৃত দলিল এবং প্রথম পরিদর্শন থেকে হস্তান্তর পর্যন্ত একটি নির্বিঘ্ন প্রক্রিয়া। আত্মবিশ্বাসের সাথে প্রধান আবাসিক প্লট এবং প্রিমিয়াম ইউনিটে বিনিয়োগ করুন।',
  ctaText = 'জমি, প্লট ও ফ্ল্যাট দেখুন',
  ctaHref = '#services',
  callPhone,
  marqueeNotice = null,
  stats,
  showStats = true,
  className,
}: Readonly<THeroSectionProps>) {
  const showMarquee =
    marqueeNotice !== null && marqueeNotice.isEnabled && marqueeNotice.message.trim().length > 0;

  return (
    // pt-18 keeps the content clear of the fixed navbar (h-18).
    // At least 90% of the screen tall; my-auto on the content centers it in the space left.
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className={cn('flex min-h-[90dvh] w-full flex-col bg-background pt-18', className)}
    >
      {showMarquee ? (
        <div className="border-b border-border/50 bg-muted/50 py-2.5">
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

      <div className="mx-auto my-auto grid w-full max-w-6xl gap-10 px-4 py-10 md:px-6 md:py-14 lg:grid-cols-[3fr_2fr] lg:items-center lg:gap-12 lg:px-8 lg:py-16">
        <div className="contents lg:flex lg:flex-col lg:items-start lg:gap-5">
          <div className="flex flex-col items-start gap-5">
            {eyebrow ? (
              <p className="relative inline-flex animate-fade-up overflow-hidden rounded-full bg-primary/20 p-0.5 text-xs font-semibold text-accent-foreground">
                <BorderBeam />
                <span className="relative inline-flex items-center gap-2 rounded-full bg-accent py-1 pr-3.5 pl-1">
                  <span className="rounded-full bg-primary px-2.5 py-0.5 text-primary-foreground">
                    {HERO_LOCATION}
                  </span>
                  <span>{eyebrow}</span>
                </span>
              </p>
            ) : null}

            {/* No entrance animation: the heading is the first thing to paint (LCP). */}
            <h1 id="hero-heading" className="text-balance">
              {title}
            </h1>

            {description ? (
              <p className="max-w-xl animate-fade-up text-base leading-relaxed text-muted-foreground stagger-1 md:text-lg">
                {description}
              </p>
            ) : null}

            <div className="flex animate-fade-up flex-wrap gap-3 pt-2 stagger-2">
              <HeroCtaButton
                href={ctaHref}
                className={cn(buttonVariants(), HERO_BUTTON_CLASS, 'group shadow-md')}
              >
                <span>{ctaText}</span>
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5 md:size-5"
                  aria-hidden="true"
                />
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

          {showStats ? (
            <HeroStats
              stats={stats}
              className="order-3 animate-fade-up border-t border-border pt-6 stagger-3 lg:order-none lg:mt-3"
            />
          ) : null}
        </div>

        {/* Reveal holds the gate animation until the scene scrolls into view (phones). */}
        <Reveal className="order-2 lg:order-none">
          <div className="aspect-3/2 w-full animate-fade-up overflow-hidden rounded-3xl border border-border bg-illustration-backdrop shadow-xs stagger-2 lg:aspect-4/3">
            <HeroGateIllustration className="size-full" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
