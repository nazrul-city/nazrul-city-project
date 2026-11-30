import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { PlotForm } from '@/features/land-projects/components/plot-form';
import { getPlotFormValues } from '@/features/land-projects/queries';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'প্লট প্রকল্প সম্পাদনা | অ্যাডমিন প্যানেল',
  description: 'নজরুল সিটি অ্যাডমিন প্যানেলে প্লট প্রকল্পের তথ্য সম্পাদনা করুন।',
  robots: { index: false, follow: false },
};

type TEditPlotPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditPlotPage({ params }: Readonly<TEditPlotPageProps>) {
  const { id } = await params;
  const plot = await getPlotFormValues(id);

  if (!plot) {
    notFound();
  }

  return (
    <section className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8">
      {/* হেডার ও নেভিগেশন সেকশন */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center">
          <Link
            href="/admin/land-projects"
            className={cn(
              buttonVariants({ variant: 'ghost', size: 'sm' }),
              '-ml-2 h-8 gap-1.5 px-2 text-xs text-muted-foreground hover:text-foreground'
            )}
          >
            <ArrowLeft className="size-3.5" />
            <span>প্লট তালিকায় ফিরে যান</span>
          </Link>
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            প্লট প্রকল্প সম্পাদনা
          </h1>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            প্রকল্পের বিবরণ, ছবি বা স্পেসিফিকেশন পরিবর্তন করে সংরক্ষণ করুন।
          </p>
        </div>
      </div>

      <PlotForm mode="edit" plotId={plot.id} defaultValues={plot.values} />
    </section>
  );
}
