import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { PlotForm } from '@/features/land-projects/components/plot-form';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'নতুন প্লট প্রকল্প | অ্যাডমিন প্যানেল',
  description: 'নজরুল সিটি অ্যাডমিন প্যানেলে নতুন জমি/প্লট প্রকল্প যোগ করুন।',
  robots: { index: false, follow: false },
};

export default function NewPlotPage() {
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
            নতুন জমি/প্লট প্রকল্প যোগ করুন
          </h1>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            ওয়েবসাইটে নতুন প্লট লিস্টিং প্রকাশ করতে নিচের ফর্মটি সঠিক তথ্য দিয়ে পূরণ করুন।
          </p>
        </div>
      </div>

      {/* প্লট ফর্ম */}
      <PlotForm mode="create" />
    </section>
  );
}
