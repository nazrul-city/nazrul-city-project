import type { TFeaturedProjectFact } from '@/features/landing-page/types/featured-project';
import { cn } from '@/lib/utils';

type TFeaturedProjectFactsProps = {
  price: TFeaturedProjectFact | null;
  facts: readonly TFeaturedProjectFact[];
  className?: string;
};

/**
 * Key numbers in the hero-stat style: big value, small label underneath.
 * The price takes a full row and is the largest, in red, so the eye lands on it first;
 * the other facts share two columns below it.
 */
export function FeaturedProjectFacts({
  price,
  facts,
  className,
}: Readonly<TFeaturedProjectFactsProps>) {
  if (!price && facts.length === 0) {
    return null;
  }

  return (
    <dl className={cn('grid grid-cols-2 gap-x-4 gap-y-4 border-t border-border pt-5', className)}>
      {price ? <FeaturedProjectFactItem fact={price} isPrice /> : null}
      {facts.map((fact) => (
        <FeaturedProjectFactItem key={fact.id} fact={fact} />
      ))}
    </dl>
  );
}

type TFeaturedProjectFactItemProps = {
  fact: TFeaturedProjectFact;
  isPrice?: boolean;
};

function FeaturedProjectFactItem({
  fact,
  isPrice = false,
}: Readonly<TFeaturedProjectFactItemProps>) {
  return (
    // dt must come before dd for screen readers; flex-col-reverse still shows the value on top.
    <div className={cn('flex min-w-0 flex-col-reverse justify-end gap-1', isPrice && 'col-span-2')}>
      <dt className="text-sm text-muted-foreground">{fact.label}</dt>
      <dd
        className={cn(
          'font-heading font-bold tracking-tight text-balance',
          isPrice ? 'text-2xl text-primary md:text-3xl' : 'text-xl text-foreground'
        )}
      >
        {fact.value}
      </dd>
    </div>
  );
}
