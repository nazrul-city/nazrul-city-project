import type { Metadata } from 'next';
import { HeroStatsForm } from '@/features/hero-stats/components/hero-stats-form';
import { getHeroStatsFormValues } from '@/features/hero-stats/queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'হিরো পরিসংখ্যান | অ্যাডমিন প্যানেল',
  description: 'নজরুল সিটি অ্যাডমিন প্যানেলে হোমপেজের হিরো পরিসংখ্যান।',
  robots: { index: false, follow: false },
};

export default async function HeroStatsPage() {
  const defaultValues = await getHeroStatsFormValues();

  return (
    <section className="flex flex-1 flex-col gap-6 p-4">
      <div className="flex flex-col gap-2">
        <h1>হিরো পরিসংখ্যান</h1>
        <p className="max-w-prose text-base text-muted-foreground">
          হোমপেজের হিরো সেকশনের তিনটি সংখ্যা সম্পাদনা করুন। অভিজ্ঞতার বছর ২০২০ সাল থেকে
          স্বয়ংক্রিয়ভাবে আপডেট হয়।
        </p>
      </div>
      <HeroStatsForm defaultValues={defaultValues} />
    </section>
  );
}
