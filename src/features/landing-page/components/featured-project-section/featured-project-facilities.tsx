import { CheckIcon } from 'lucide-react';
import { toBengaliDigits } from '@/utils/to-bengali-digits';
import { cn } from '@/lib/utils';

type TFeaturedProjectFacilitiesProps = {
  facilities: readonly string[];
  moreFacilityCount: number;
  className?: string;
};

/**
 * What the buyer gets with the plot/flat (road, power, security…).
 * A check list like the project detail page: admin writes full sentences, which read badly as chips.
 */
export function FeaturedProjectFacilities({
  facilities,
  moreFacilityCount,
  className,
}: Readonly<TFeaturedProjectFacilitiesProps>) {
  if (facilities.length === 0) {
    return null;
  }

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <ul aria-label="সুবিধা" className="grid list-none gap-x-6 gap-y-2 md:grid-cols-2">
        {facilities.map((facility) => (
          <li key={facility} className="flex items-start gap-2 text-base text-foreground">
            <CheckIcon aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
            {facility}
          </li>
        ))}
      </ul>
      {moreFacilityCount > 0 ? (
        <p className="pl-6 text-sm text-muted-foreground">
          আরও {toBengaliDigits(moreFacilityCount)}টি সুবিধা
        </p>
      ) : null}
    </div>
  );
}
