import {
  ArrowRight,
  Building2Icon,
  GiftIcon,
  LandPlotIcon,
  MapPinIcon,
  Phone,
  WalletIcon,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { SectionLayout } from '@/components/layout';
import { Reveal } from '@/components/shared/reveal';
import { buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FEATURED_PROJECT_SECTION } from '@/features/landing-page/constants/featured-project';
import type { TFeaturedProject } from '@/features/landing-page/types/featured-project';
import { cn } from '@/lib/utils';
import { FeaturedProjectFacilities } from './featured-project-facilities';
import { FeaturedProjectFacts } from './featured-project-facts';

type TFeaturedProjectSectionProps = {
  project: TFeaturedProject | null;
  /** Number for the secondary "call" button. The button is hidden when empty. */
  callPhone?: string;
};

/**
 * Home spotlight for the one project marked Featured in admin. Hidden when nothing is featured.
 * It is the first section after the hero, so it owns the top padding (services drops its own).
 */
export function FeaturedProjectSection({
  project,
  callPhone,
}: Readonly<TFeaturedProjectSectionProps>) {
  if (!project) {
    return null;
  }

  return (
    <SectionLayout
      id="featured-project"
      aria-labelledby="featured-project-heading"
      className="pt-16 md:pt-20"
    >
      <Reveal>
        <h2 id="featured-project-heading" className="text-center text-balance">
          {FEATURED_PROJECT_SECTION.title}
        </h2>
        <p className="mx-auto mt-2 max-w-prose text-center text-base text-muted-foreground">
          {FEATURED_PROJECT_SECTION.description}
        </p>
      </Reveal>

      <Reveal className="mt-8 md:mt-10">
        <FeaturedProjectCard project={project} callPhone={callPhone} />
      </Reveal>
    </SectionLayout>
  );
}

type TFeaturedProjectCardProps = {
  project: TFeaturedProject;
  callPhone?: string;
};

/**
 * Same card look as the services cards below (padded photo, rounded-md, shadow-md).
 * Phone: photo → details → facilities → facts → buttons (one column, buttons last).
 * Desktop: photo + facilities on the left; details, facts and buttons on the right,
 * so the price sits right above the action it leads to.
 * The right-column wrapper is `contents` on phones, so `order` can slot the facilities
 * between details and facts there (same pattern as the hero).
 */
function FeaturedProjectCard({ project, callPhone }: Readonly<TFeaturedProjectCardProps>) {
  return (
    <Card className="gap-0 rounded-md border border-border/50 py-0 shadow-md ring-0">
      <article className="grid gap-5 p-4 md:gap-6 md:p-6 lg:grid-cols-[3fr_2fr] lg:gap-x-8">
        <FeaturedProjectImage project={project} />

        <div className="contents lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:flex lg:min-w-0 lg:flex-col lg:gap-5">
          <FeaturedProjectDetails project={project} />
          <FeaturedProjectFacts
            price={project.price}
            facts={project.facts}
            className="order-1 lg:order-none lg:mt-auto"
          />
          <FeaturedProjectActions
            name={project.name}
            href={project.href}
            callPhone={callPhone}
            className="order-1 lg:order-none"
          />
        </div>

        <FeaturedProjectFacilities
          facilities={project.facilities}
          moreFacilityCount={project.moreFacilityCount}
          className="lg:col-start-1 lg:row-start-2"
        />
      </article>
    </Card>
  );
}

type TFeaturedProjectDetailsProps = {
  project: TFeaturedProject;
};

function FeaturedProjectDetails({ project }: Readonly<TFeaturedProjectDetailsProps>) {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <h3 className="text-balance">{project.name}</h3>
        <p className="flex items-center gap-1.5 text-base text-muted-foreground">
          <MapPinIcon aria-hidden="true" className="size-4 shrink-0 text-primary" />
          {project.district}
        </p>
      </div>

      {project.shortIntro ? (
        <p className="text-base leading-relaxed text-muted-foreground">{project.shortIntro}</p>
      ) : null}

      {project.installmentFacility ? (
        <p className="flex items-start gap-2 text-base text-foreground">
          <WalletIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
          <span>{project.installmentFacility}</span>
        </p>
      ) : null}

      {project.specialOffer ? (
        <p className="flex items-start gap-2 rounded-md bg-accent p-3 text-sm font-medium text-accent-foreground">
          <GiftIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{project.specialOffer}</span>
        </p>
      ) : null}
    </div>
  );
}

type TFeaturedProjectActionsProps = {
  name: string;
  href: string;
  callPhone?: string;
  className?: string;
};

/** One primary action (details) and a quieter outline "call" next to it, as in the hero. */
function FeaturedProjectActions({
  name,
  href,
  callPhone,
  className,
}: Readonly<TFeaturedProjectActionsProps>) {
  return (
    <div className={cn('flex flex-wrap gap-3', className)}>
      <Link
        href={href}
        aria-label={`${name}: বিস্তারিত দেখুন`}
        className={cn(buttonVariants(), 'group min-h-11 gap-1.5')}
      >
        বিস্তারিত দেখুন
        <ArrowRight
          aria-hidden="true"
          className="transition-transform group-hover:translate-x-0.5"
        />
      </Link>

      {callPhone ? (
        <a
          href={`tel:${callPhone}`}
          aria-label={`কল করুন ${callPhone}`}
          className={cn(buttonVariants({ variant: 'outline' }), 'min-h-11 gap-1.5')}
        >
          <Phone aria-hidden="true" />
          কল করুন
        </a>
      ) : null}
    </div>
  );
}

type TFeaturedProjectImageProps = {
  project: TFeaturedProject;
};

/** Fixed 16:9 frame: uploads are often flyers with text, so the photo is never cropped oddly. */
function FeaturedProjectImage({ project }: Readonly<TFeaturedProjectImageProps>) {
  const KindIcon = project.kind === 'plot' ? LandPlotIcon : Building2Icon;

  return (
    <div className="relative aspect-video overflow-hidden rounded-md bg-muted lg:col-start-1 lg:row-start-1 lg:self-start">
      {project.imageUrl ? (
        <Image
          src={project.imageUrl}
          alt={`${project.name} প্রকল্পের ছবি`}
          fill
          sizes="(min-width: 1024px) 40rem, 100vw"
          className="object-cover"
        />
      ) : (
        <div className="flex size-full items-center justify-center text-muted-foreground">
          <KindIcon aria-hidden="true" className="size-12" />
        </div>
      )}
      <p className="pointer-events-none absolute top-3 left-3 rounded-full bg-primary/50 px-3 py-1 text-base font-medium text-primary-foreground backdrop-blur-sm">
        {project.kindLabel} · {project.statusLabel}
      </p>
    </div>
  );
}
