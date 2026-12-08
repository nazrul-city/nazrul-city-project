import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { FlatForm } from '@/features/flat-projects/components/flat-form';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'নতুন ফ্ল্যাট প্রকল্প | অ্যাডমিন প্যানেল',
  description: 'নজরুল সিটি অ্যাডমিন প্যানেলে নতুন ফ্ল্যাট প্রকল্প যোগ করুন।',
  robots: { index: false, follow: false },
};

export default function NewFlatPage() {
  return (
    <section className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8">
      {/* হেডার ও নেভিগেশন সেকশন */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center">
          <Link
            href="/admin/flat-projects"
            className={cn(
              buttonVariants({ variant: 'ghost', size: 'sm' }),
              '-ml-2 h-8 gap-1.5 px-2 text-xs text-muted-foreground hover:text-foreground'
            )}
          >
            <ArrowLeft className="size-3.5" />
            <span>ফ্ল্যাট তালিকায় ফিরে যান</span>
          </Link>
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            নতুন ফ্ল্যাট প্রকল্প যোগ করুন
          </h1>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            ওয়েবসাইটে নতুন ফ্ল্যাট লিস্টিং প্রকাশ করতে নিচের ফর্মটি সঠিক তথ্য দিয়ে পূরণ করুন।
          </p>
        </div>
      </div>

      {/* ফ্ল্যাট ফর্ম */}
      <FlatForm mode="create" />
    </section>
  );
}
