'use client';

import { HERO_STAT_COUNT_DURATION_MS } from '@/features/landing-page/constants/hero';
import { useCountUpOnView } from '@/features/landing-page/hooks/use-count-up-on-view';
import { formatStatNumber, type TStatNumber } from '@/features/landing-page/utils/stat-number';

type THeroStatCountProps = {
  /** The stat exactly as the admin wrote it, e.g. "২৫০+". */
  value: string;
  statNumber: TStatNumber;
};

/** A hero stat number that counts up from 0 the first time it appears on screen. */
export function HeroStatCount({ value, statNumber }: Readonly<THeroStatCountProps>) {
  const { elementRef, current } = useCountUpOnView<HTMLSpanElement>(
    statNumber.target,
    HERO_STAT_COUNT_DURATION_MS
  );

  return (
    <span ref={elementRef}>
      {/* Screen readers hear the final value once, not every step of the count. */}
      <span aria-hidden="true">
        {statNumber.prefix}
        {formatStatNumber(current, statNumber)}
        {statNumber.suffix}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
