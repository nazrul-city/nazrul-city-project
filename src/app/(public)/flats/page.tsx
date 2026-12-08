import type { Metadata } from 'next';
import { SectionLayout } from '@/components/layout';
import { PageBreadcrumb } from '@/components/shared/page-breadcrumb';
import { Reveal } from '@/components/shared/reveal';
import { PublishedProjectCard } from '@/components/shared/published-project-card';
import { FLAT_STATUS_OPTIONS } from '@/features/flat-projects/components/flat-form-schema';
import { listPublishedFlats } from '@/features/flat-projects/queries';
import { getStaggerClass } from '@/utils/stagger-class';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'ফ্ল্যাট',
  description:
    'নজরুল সিটির প্রকাশিত ফ্ল্যাট প্রকল্পগুলো দেখুন। আপনার পছন্দের ফ্ল্যাট বেছে নিয়ে বিস্তারিত জানুন।',
};

/** Cards per row on desktop: the entrance delay restarts on every row. */
const FLATS_PER_ROW = 3;

const FLATS_BREADCRUMB = [{ label: 'হোম', href: '/' }, { label: 'ফ্ল্যাট' }] as const;

function readFlatStatusLabel(status: (typeof FLAT_STATUS_OPTIONS)[number]['value']): string {
  return FLAT_STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status;
}

export default async function FlatsPage() {
  const flats = await listPublishedFlats();

  return (
    <div className="flex flex-col">
      <PageBreadcrumb items={FLATS_BREADCRUMB} />
      <SectionLayout aria-labelledby="flats-heading">
        <header className="mx-auto my-8 flex max-w-prose flex-col items-center gap-2 text-center md:my-10">
          <h1 id="flats-heading">ফ্ল্যাট</h1>
          <p className="animate-fade-up text-base text-muted-foreground stagger-1">
            নজরুল সিটির প্রকাশিত ফ্ল্যাট প্রকল্পগুলো দেখুন। আপনার পছন্দের ফ্ল্যাট বেছে নিয়ে
            বিস্তারিত জানুন।
          </p>
        </header>
        {flats.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-border py-12 text-center text-muted-foreground">
            <p className="text-base">এখনও কোনো ফ্ল্যাট প্রকাশিত হয়নি।</p>
          </div>
        ) : (
          <ul className="grid list-none gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {flats.map((flat, index) => (
              <li key={flat.slug}>
                <Reveal className={getStaggerClass(index % FLATS_PER_ROW)}>
                  <PublishedProjectCard
                    href={`/flats/${flat.slug}`}
                    name={flat.name}
                    shortIntro={flat.shortIntro}
                    status={flat.status}
                    statusLabel={readFlatStatusLabel(flat.status)}
                    district={flat.district}
                    price={flat.price}
                    imageUrl={flat.imageUrl}
                    isFeatured={flat.isFeatured}
                    badgeLabel="ফ্ল্যাট"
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
