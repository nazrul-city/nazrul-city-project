import 'server-only';

import { FLAT_CONSTRUCTION_OPTIONS, FLAT_STATUS_OPTIONS } from '@/features/flat-projects';
import { PLOT_STATUS_OPTIONS } from '@/features/land-projects';
import { FEATURED_PROJECT_FACILITY_LIMIT } from '@/features/landing-page/constants/featured-project';
import type {
  TFeaturedProject,
  TFeaturedProjectFact,
} from '@/features/landing-page/types/featured-project';
import { logger } from '@/lib/logger';
import { prisma } from '@/lib/prisma';

type TFeaturedCandidate = {
  project: TFeaturedProject;
  updatedAt: Date;
};

type TOption<TValue extends string> = {
  value: TValue;
  label: string;
};

/** First image only: the spotlight shows one photo. */
const FIRST_IMAGE = {
  orderBy: { sortOrder: 'asc' },
  take: 1,
  select: { imageUrl: true },
} as const;

/** Admin labels read "বুকিং চলছে (Available)"; the public card shows only the Bangla part. */
const ENGLISH_HINT_PATTERN = /\s*\([^)]*\)\s*$/u;

function readBanglaLabel<TValue extends string>(
  options: readonly TOption<TValue>[],
  value: TValue
): string {
  const label = options.find((option) => option.value === value)?.label ?? value;
  return label.replace(ENGLISH_HINT_PATTERN, '');
}

/** Null when the admin left the value empty, so the fact is hidden. */
function readFilledFact(fact: TFeaturedProjectFact): TFeaturedProjectFact | null {
  const value = fact.value.trim();
  return value.length > 0 ? { ...fact, value } : null;
}

function keepFilledFacts(facts: readonly TFeaturedProjectFact[]): TFeaturedProjectFact[] {
  return facts.map(readFilledFact).filter((fact): fact is TFeaturedProjectFact => fact !== null);
}

/** First few facilities for the chips, plus how many were left out. */
function readFacilityPreview(facilities: readonly string[]) {
  const filled = facilities.map((facility) => facility.trim()).filter(Boolean);

  return {
    facilities: filled.slice(0, FEATURED_PROJECT_FACILITY_LIMIT),
    moreFacilityCount: Math.max(0, filled.length - FEATURED_PROJECT_FACILITY_LIMIT),
  };
}

async function findFeaturedPlot(): Promise<TFeaturedCandidate | null> {
  const plot = await prisma.plot.findFirst({
    where: { published: true, isFeatured: true },
    orderBy: { updatedAt: 'desc' },
    select: {
      name: true,
      slug: true,
      district: true,
      shortIntro: true,
      specialOffer: true,
      installmentFacility: true,
      shotangshoPrice: true,
      landAreaSize: true,
      facilities: true,
      status: true,
      updatedAt: true,
      images: FIRST_IMAGE,
    },
  });

  if (!plot) {
    return null;
  }

  return {
    updatedAt: plot.updatedAt,
    project: {
      kind: 'plot',
      kindLabel: 'প্লট',
      statusLabel: readBanglaLabel(PLOT_STATUS_OPTIONS, plot.status),
      name: plot.name,
      href: `/plots/${plot.slug}`,
      district: plot.district,
      shortIntro: plot.shortIntro.trim(),
      specialOffer: plot.specialOffer.trim(),
      installmentFacility: plot.installmentFacility?.trim() ?? '',
      imageUrl: plot.images[0]?.imageUrl ?? null,
      price: readFilledFact({ id: 'price', label: 'প্রতি শতাংশ', value: plot.shotangshoPrice }),
      // Buyers purchase a plot, not the whole land: label it as the project's total size.
      facts: keepFilledFacts([
        { id: 'project-size', label: 'প্রকল্পের মোট আয়তন', value: plot.landAreaSize },
      ]),
      ...readFacilityPreview(plot.facilities),
    },
  };
}

async function findFeaturedFlat(): Promise<TFeaturedCandidate | null> {
  const flat = await prisma.flat.findFirst({
    where: { published: true, isFeatured: true },
    orderBy: { updatedAt: 'desc' },
    select: {
      name: true,
      slug: true,
      district: true,
      shortIntro: true,
      specialOffer: true,
      installmentFacility: true,
      pricePerSqft: true,
      constructionStatus: true,
      handoverDate: true,
      facilities: true,
      status: true,
      updatedAt: true,
      images: FIRST_IMAGE,
    },
  });

  if (!flat) {
    return null;
  }

  return {
    updatedAt: flat.updatedAt,
    project: {
      kind: 'flat',
      kindLabel: 'ফ্ল্যাট',
      statusLabel: readBanglaLabel(FLAT_STATUS_OPTIONS, flat.status),
      name: flat.name,
      href: `/flats/${flat.slug}`,
      district: flat.district,
      shortIntro: flat.shortIntro.trim(),
      specialOffer: flat.specialOffer.trim(),
      installmentFacility: flat.installmentFacility?.trim() ?? '',
      imageUrl: flat.images[0]?.imageUrl ?? null,
      price: readFilledFact({ id: 'price', label: 'প্রতি বর্গফুট', value: flat.pricePerSqft }),
      facts: keepFilledFacts([
        {
          id: 'construction',
          label: 'নির্মাণের অবস্থা',
          value: readBanglaLabel(FLAT_CONSTRUCTION_OPTIONS, flat.constructionStatus),
        },
        { id: 'handover', label: 'হস্তান্তর', value: flat.handoverDate },
      ]),
      ...readFacilityPreview(flat.facilities),
    },
  };
}

/**
 * The published project marked Featured in admin (plot or flat), for the home spotlight.
 * Admin keeps only one featured project at a time; if both a plot and a flat are
 * somehow featured, the most recently updated one wins.
 * Returns null when nothing is featured, so the section hides itself.
 */
export async function getFeaturedProject(): Promise<TFeaturedProject | null> {
  try {
    const [plot, flat] = await Promise.all([findFeaturedPlot(), findFeaturedFlat()]);

    if (plot && flat) {
      return plot.updatedAt >= flat.updatedAt ? plot.project : flat.project;
    }

    return (plot ?? flat)?.project ?? null;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    logger.error(`featured project query failed: ${message}`);
    return null;
  }
}
