import 'server-only';

import {
  HOME_SERVICE_DEFAULTS,
  HOME_SERVICE_KINDS,
  HOME_SERVICE_META,
} from '@/features/home-services/constants';
import type { THomeServiceFormValues } from '@/features/home-services/components/home-service-form-schema';
import type {
  THomeService,
  THomeServiceContent,
  THomeServiceKind,
} from '@/features/home-services/types/home-service';
import { logger } from '@/lib/logger';
import { prisma } from '@/lib/prisma';

type TContentByKind = Record<THomeServiceKind, THomeServiceContent>;

/** Saved rows by kind; a missing row falls back to the seeded default. */
async function readContentByKind(): Promise<TContentByKind> {
  const rows = await prisma.homeService.findMany({
    select: {
      kind: true,
      title: true,
      description: true,
      imageUrl: true,
      imageAlt: true,
      ctaText: true,
    },
  });

  const content: TContentByKind = { ...HOME_SERVICE_DEFAULTS };

  for (const { kind, ...row } of rows) {
    content[kind] = row;
  }

  return content;
}

function buildServices(content: TContentByKind): readonly THomeService[] {
  return HOME_SERVICE_KINDS.map((kind) => ({
    ...content[kind],
    kind,
    href: HOME_SERVICE_META[kind].href,
  }));
}

/**
 * Always the two services (plot, then flat) for the home page cards.
 * If the database fails, the seeded defaults are shown.
 */
export async function getHomeServices(): Promise<readonly THomeService[]> {
  try {
    return buildServices(await readContentByKind());
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    logger.error(`home services query failed: ${message}`);
    return buildServices(HOME_SERVICE_DEFAULTS);
  }
}

/** Current values for the two admin forms. */
export async function getHomeServiceFormValues(): Promise<
  Record<THomeServiceKind, THomeServiceFormValues>
> {
  const content = await readContentByKind();

  return { PLOT: { ...content.PLOT }, FLAT: { ...content.FLAT } };
}
