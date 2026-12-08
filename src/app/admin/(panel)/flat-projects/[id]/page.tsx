import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { FlatForm } from '@/features/flat-projects/components/flat-form';
import { getFlatFormValues } from '@/features/flat-projects/queries';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'ফ্ল্যাট প্রকল্প সম্পাদনা | অ্যাডমিন প্যানেল',
  description: 'নজরুল সিটি অ্যাডমিন প্যানেলে ফ্ল্যাট প্রকল্পের তথ্য সম্পাদনা করুন।',
  robots: { index: false, follow: false },
};

type TEditFlatPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditFlatPage({ params }: Readonly<TEditFlatPageProps>) {
  const { id } = await params;
  const flat = await getFlatFormValues(id);

  if (!flat) {
    notFound();
  }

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
            ফ্ল্যাট প্রকল্প সম্পাদনা
          </h1>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            প্রকল্পের বিবরণ, ছবি বা স্পেসিফিকেশন পরিবর্তন করে সংরক্ষণ করুন।
          </p>
        </div>
      </div>

      <FlatForm mode="edit" flatId={flat.id} defaultValues={flat.values} />
    </section>
  );
}
