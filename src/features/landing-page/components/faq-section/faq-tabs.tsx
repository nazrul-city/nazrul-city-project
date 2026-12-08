'use client';

import { Tabs } from '@base-ui/react/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { TFaqGroup, TFaqItem } from '@/features/landing-page/constants/faqs';
import {
  SEGMENTED_TAB_PANEL_CLASS_NAME,
  SegmentedTabsList,
} from '@/features/landing-page/components/segmented-tabs/segmented-tabs';
import { cn } from '@/lib/utils';

type TFaqTabsProps = {
  groups: readonly TFaqGroup[];
};

export function FaqTabs({ groups }: Readonly<TFaqTabsProps>) {
  const firstGroup = groups[0];

  if (!firstGroup) {
    return null;
  }

  return (
    <Tabs.Root defaultValue={firstGroup.id} className="mt-8 md:mt-10">
      <SegmentedTabsList
        tabs={groups.map((group) => ({ value: group.id, label: group.label }))}
        ariaLabel="Question type"
      />

      {groups.map((group) => (
        <Tabs.Panel
          key={group.id}
          value={group.id}
          className={cn('mt-6', SEGMENTED_TAB_PANEL_CLASS_NAME)}
        >
          <FaqAccordion category={group.id} items={group.items} />
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}

type TFaqAccordionProps = {
  category: string;
  items: readonly TFaqItem[];
};

function FaqAccordion({ category, items }: Readonly<TFaqAccordionProps>) {
  const firstItem = items[0];

  if (!firstItem) {
    return null;
  }

  return (
    <Accordion
      key={category}
      defaultValue={[firstItem.id]}
      hiddenUntilFound
      multiple={false}
      className="border-t border-border"
    >
      {items.map((item) => (
        <FaqItem key={item.id} item={item} />
      ))}
    </Accordion>
  );
}

type TFaqItemProps = {
  item: TFaqItem;
};

function FaqItem({ item }: Readonly<TFaqItemProps>) {
  return (
    <AccordionItem value={item.id}>
      <AccordionTrigger className="min-h-11 px-4 py-3 text-base font-semibold hover:bg-muted hover:no-underline">
        <span className="min-w-0">{item.question}</span>
      </AccordionTrigger>
      <AccordionContent>
        <p className="rounded-xl px-4 py-0 text-base leading-relaxed text-muted-foreground">
          {item.answer}
        </p>
      </AccordionContent>
    </AccordionItem>
  );
}
