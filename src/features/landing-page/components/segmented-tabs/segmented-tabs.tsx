'use client';

import { Tabs } from '@base-ui/react/tabs';
import type { ReactNode } from 'react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export type TSegmentedTab = {
  value: string;
  label: string;
  icon?: ReactNode;
};

/**
 * Tabs keep a transparent background: the sliding Tabs.Indicator behind them
 * paints the active colour, so the highlight can move instead of jumping.
 */
function getSegmentedTabClassName(state: { active: boolean }) {
  return cn(
    buttonVariants({ variant: 'outline', size: 'default' }),
    'relative w-full bg-transparent dark:bg-transparent',
    state.active &&
      'border-transparent text-background hover:bg-transparent hover:text-background dark:hover:bg-transparent'
  );
}

type TSegmentedTabsListProps = {
  tabs: readonly TSegmentedTab[];
  ariaLabel: string;
  className?: string;
};

/** Equal-width tab buttons with a sliding active colour. Use inside `Tabs.Root`. */
export function SegmentedTabsList({
  tabs,
  ariaLabel,
  className,
}: Readonly<TSegmentedTabsListProps>) {
  return (
    <Tabs.List
      className={cn('relative grid auto-cols-fr grid-flow-col gap-2', className)}
      aria-label={ariaLabel}
    >
      {/* Rendered before the tabs so the tabs paint on top of it without a z-index. */}
      <Tabs.Indicator
        renderBeforeHydration
        className="absolute top-(--active-tab-top) left-(--active-tab-left) h-(--active-tab-height) w-(--active-tab-width) rounded-lg bg-secondary transition-[left,width] duration-(--motion-duration-base) ease-out-soft"
      />
      {tabs.map((tab) => (
        <Tabs.Tab key={tab.value} value={tab.value} className={getSegmentedTabClassName}>
          {tab.icon}
          {tab.label}
        </Tabs.Tab>
      ))}
    </Tabs.List>
  );
}

/**
 * The leaving panel hides at once (data-ending-style:hidden); only the new one animates,
 * so the two never stack and the page below does not jump.
 */
export const SEGMENTED_TAB_PANEL_CLASS_NAME =
  'data-ending-style:hidden data-[activation-direction=left]:animate-slide-in-left data-[activation-direction=right]:animate-slide-in-right';
