import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { PlotAdminList } from '@/features/land-projects/components/plot-admin-list';
import { listAdminPlots } from '@/features/land-projects/queries';
import { readActiveAdmin } from '@/lib/auth';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'জমি/প্লট প্রকল্পসমূহ | অ্যাডমিন প্যানেল',
  description: 'নজরুল সিটি অ্যাডমিন প্যানেলে জমি ও প্লট প্রকল্প ব্যবস্থাপনা।',
  robots: { index: false, follow: false },
};

export default async function LandProjectsPage() {
  const [admin, plots] = await Promise.all([readActiveAdmin(), listAdminPlots()]);

  return (
    <section className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8">
      {/* হেডার ও প্রধান অ্যাকশন বাটন */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            জমি/প্লট প্রকল্প ব্যবস্থাপনা
          </h1>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            ওয়েবসাইটের সকল প্লট লিস্টিং পরিচালনা, স্ট্যাটাস পরিবর্তন এবং নতুন প্লট যোগ করুন।
          </p>
        </div>

        <Link
          href="/admin/land-projects/new"
          className={cn(
            buttonVariants(),
            'min-h-11 w-full gap-2 text-sm font-semibold shadow-xs sm:w-auto'
          )}
        >
          <Plus className="size-4" />
          <span>নতুন প্লট যোগ করুন</span>
        </Link>
      </div>

      {/* প্লট লিস্ট কম্পোনেন্ট */}
      <PlotAdminList plots={plots} canDelete={admin?.role === 'SUPER_ADMIN'} />
    </section>
  );
}
