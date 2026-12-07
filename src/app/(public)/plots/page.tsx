import type { Metadata } from 'next';
import { SectionLayout } from '@/components/layout';
import { PageBreadcrumb } from '@/components/shared/page-breadcrumb';
import { Reveal } from '@/components/shared/reveal';
import { PublishedProjectCard } from '@/components/shared/published-project-card';
import { PLOT_STATUS_OPTIONS } from '@/features/land-projects/components/plot-form-schema';
import { listPublishedPlots } from '@/features/land-projects/queries';
import { getStaggerClass } from '@/utils/stagger-class';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'প্লট',
  description:
    'নজরুল সিটির প্রকাশিত আবাসিক প্লট প্রকল্পগুলো দেখুন। আপনার পছন্দের প্লট বেছে নিয়ে বিস্তারিত জানুন।',
};

/** Cards per row on desktop: the entrance delay restarts on every row. */
const PLOTS_PER_ROW = 3;

const PLOTS_BREADCRUMB = [{ label: 'হোম', href: '/' }, { label: 'প্লট' }] as const;

function readPlotStatusLabel(status: (typeof PLOT_STATUS_OPTIONS)[number]['value']): string {
  return PLOT_STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status;
}

export default async function PlotsPage() {
  const plots = await listPublishedPlots();

  return (
    <div className="flex flex-col">
      <PageBreadcrumb items={PLOTS_BREADCRUMB} />
      <SectionLayout aria-labelledby="plots-heading">
        <header className="mx-auto my-8 flex max-w-prose flex-col items-center gap-2 text-center md:my-10">
          <h1 id="plots-heading">প্লট</h1>
          <p className="animate-fade-up text-base text-muted-foreground stagger-1">
            নজরুল সিটির প্রকাশিত আবাসিক প্লট প্রকল্পগুলো দেখুন। আপনার পছন্দের প্লট বেছে নিয়ে
            বিস্তারিত জানুন।
          </p>
        </header>
        {plots.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-border py-12 text-center text-muted-foreground">
            <p className="text-base">এখনও কোনো প্লট প্রকাশিত হয়নি।</p>
          </div>
        ) : (
          <ul className="grid list-none gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {plots.map((plot, index) => (
              <li key={plot.slug}>
                <Reveal className={getStaggerClass(index % PLOTS_PER_ROW)}>
                  <PublishedProjectCard
                    href={`/plots/${plot.slug}`}
                    name={plot.name}
                    shortIntro={plot.shortIntro}
                    status={plot.status}
                    statusLabel={readPlotStatusLabel(plot.status)}
                    district={plot.district}
                    price={plot.price}
                    imageUrl={plot.imageUrl}
                    isFeatured={plot.isFeatured}
                    badgeLabel="প্লট"
                    imagePriority={index === 0}
                  />
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </SectionLayout>
    </div>
  );
}
