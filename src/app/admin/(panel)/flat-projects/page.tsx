import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { FlatAdminList } from '@/features/flat-projects/components/flat-admin-list';
import { listAdminFlats } from '@/features/flat-projects/queries';
import { readActiveAdmin } from '@/lib/auth';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'ফ্ল্যাট প্রকল্পসমূহ | অ্যাডমিন প্যানেল',
  description: 'নজরুল সিটি অ্যাডমিন প্যানেলে ফ্ল্যাট প্রকল্প ব্যবস্থাপনা।',
  robots: { index: false, follow: false },
};

export default async function FlatProjectsPage() {
  const [admin, flats] = await Promise.all([readActiveAdmin(), listAdminFlats()]);

  return (
    <section className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8">
      {/* হেডার ও প্রধান অ্যাকশন বাটন */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            ফ্ল্যাট প্রকল্প ব্যবস্থাপনা
          </h1>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            ওয়েবসাইটের সকল ফ্ল্যাট লিস্টিং পরিচালনা, স্ট্যাটাস পরিবর্তন এবং নতুন ফ্ল্যাট যোগ করুন।
          </p>
        </div>

        <Link
          href="/admin/flat-projects/new"
          className={cn(
            buttonVariants(),
            'min-h-11 w-full gap-2 text-sm font-semibold shadow-xs sm:w-auto'
          )}
        >
          <Plus className="size-4" />
          <span>নতুন ফ্ল্যাট যোগ করুন</span>
        </Link>
      </div>

      {/* ফ্ল্যাট লিস্ট কম্পোনেন্ট */}
      <FlatAdminList flats={flats} canDelete={admin?.role === 'SUPER_ADMIN'} />
    </section>
  );
}
