import { HERO_STATS_DEFAULTS } from '@/features/hero-stats/constants';
import { readYearsSinceFounding } from '@/features/hero-stats/utils/read-years-since-founding';
import type { THeroStatsValues } from '@/features/hero-stats/queries';
import { parseStatNumber } from '@/features/landing-page/utils/stat-number';
import { cn } from '@/lib/utils';
import { HeroStatCount } from './hero-stat-count';

export type THeroStatItem = {
  id: string;
  label: string;
  value: string;
};

export type THeroStatsProps = {
  stats?: readonly THeroStatItem[];
  className?: string;
};

type TBuildHeroStatItemsInput = THeroStatsValues & {
  yearsSinceFounding?: string;
};

/** Builds the four homepage hero tiles from DB values + computed years. */
export function buildHeroStatItems({
  plotsSold,
  happyClients,
  propertiesListed,
  yearsSinceFounding = readYearsSinceFounding(),
}: TBuildHeroStatItemsInput): readonly THeroStatItem[] {
  return [
    {
      id: 'plots-sold',
      label: 'বিক্রিত প্লট',
      value: plotsSold,
    },
    {
      id: 'happy-clients',
      label: 'সন্তুষ্ট গ্রাহক',
      value: happyClients,
    },
    {
      id: 'properties-listed',
      label: 'তালিকাভুক্ত সম্পত্তি',
      value: propertiesListed,
    },
    {
      id: 'experiences',
      label: 'বছরের অভিজ্ঞতা',
      value: yearsSinceFounding,
    },
  ] as const;
}

/** Fallback if a caller omits `stats` (prefer building from the page). */
export const DEFAULT_HERO_STATS: readonly THeroStatItem[] = buildHeroStatItems({
  plotsSold: HERO_STATS_DEFAULTS.plotsSold,
  happyClients: HERO_STATS_DEFAULTS.happyClients,
  propertiesListed: HERO_STATS_DEFAULTS.propertiesListed,
});

/** The four trust numbers under the hero buttons: value on top, label below. */
export function HeroStats({ stats = DEFAULT_HERO_STATS, className }: Readonly<THeroStatsProps>) {
  return (
    <dl className={cn('grid w-full grid-cols-2 gap-x-4 gap-y-5 md:grid-cols-4', className)}>
      {stats.map((stat) => (
        <HeroStatItem key={stat.id} stat={stat} />
      ))}
    </dl>
  );
}

type THeroStatItemProps = {
  stat: THeroStatItem;
};

function HeroStatItem({ stat }: Readonly<THeroStatItemProps>) {
  // Text without a number (e.g. "অনেক") cannot count, so it shows as written.
  const statNumber = parseStatNumber(stat.value);

  return (
    // flex-col-reverse: the number shows first, but a screen reader still hears the label first.
    // justify-end pins the numbers to the top, so they line up even when a label wraps.
    <div className="flex flex-col-reverse justify-end gap-1">
      <dt className="text-sm text-muted-foreground">{stat.label}</dt>
      <dd className="font-heading text-2xl font-bold tracking-tight text-foreground md:text-3xl">
        {statNumber ? <HeroStatCount value={stat.value} statNumber={statNumber} /> : stat.value}
      </dd>
    </div>
  );
}
