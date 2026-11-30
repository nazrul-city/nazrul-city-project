import Link from 'next/link';
import { Building2, CheckCircle2, Plus, Sparkles } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { FlatAdminCard, FlatAdminRow } from '@/features/flat-projects/components/flat-admin-row';
import type { listAdminFlats } from '@/features/flat-projects/queries';
import { cn } from '@/lib/utils';

type TFlatAdminListProps = {
  flats: Awaited<ReturnType<typeof listAdminFlats>>;
  canDelete: boolean;
};

export function FlatAdminList({ flats, canDelete }: Readonly<TFlatAdminListProps>) {
  const totalCount = flats.length;
  const publishedCount = flats.filter((flat) => flat.published).length;
  const featuredCount = flats.filter((flat) => flat.isFeatured).length;

  return (
    <div className="flex flex-col gap-6">
      {/* পরিসংখ্যান সারাংশ কার্ডসমূহ */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="flex items-center gap-3.5 rounded-2xl border border-border bg-card p-4 shadow-xs">
          <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Building2 className="size-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-medium text-muted-foreground">মোট প্রকল্প</span>
            <span className="text-lg font-bold text-foreground">{totalCount}টি ফ্ল্যাট</span>
          </div>
        </div>

        <div className="flex items-center gap-3.5 rounded-2xl border border-emerald-500/20 bg-card p-4 shadow-xs">
          <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="size-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-medium text-muted-foreground">ওয়েবসাইটে প্রকাশিত</span>
            <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
              {publishedCount}টি লাইভ
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3.5 rounded-2xl border border-amber-500/20 bg-card p-4 shadow-xs">
          <div className="flex size-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <Sparkles className="size-5 fill-amber-500/20" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-medium text-muted-foreground">হোমপেজে ফিচার্ড</span>
            <span className="text-lg font-bold text-amber-600 dark:text-amber-400">
              {featuredCount}টি নির্বাচিত
            </span>
          </div>
        </div>
      </div>

      {/* খালি অবস্থা (Empty State) */}
      {flats.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 p-10 text-center shadow-xs">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
            <Building2 className="size-7" />
          </div>
          <h2 className="mt-4 text-base font-bold text-foreground sm:text-lg">
            এখনো কোনো ফ্ল্যাট প্রকল্প যোগ করা হয়নি
          </h2>
          <p className="mt-1.5 max-w-sm text-xs text-muted-foreground sm:text-sm">
            ওয়েবসাইটে নতুন ফ্ল্যাট লিস্টিং প্রকাশ করতে নিচের বাটনে ক্লিক করে তথ্য পূরণ করুন।
          </p>
          <Link
            href="/admin/flat-projects/new"
            className={cn(buttonVariants({ size: 'sm' }), 'mt-5 gap-2 font-semibold shadow-xs')}
          >
            <Plus className="size-4" />
            <span>নতুন ফ্ল্যাট যোগ করুন</span>
          </Link>
        </div>
      ) : (
        <>
          {/* ডেস্কটপ টেবিল ভিউ (md+) */}
          <div className="hidden overflow-hidden rounded-2xl border border-border bg-card shadow-xs md:block">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-xs font-bold text-muted-foreground">
                    <th scope="col" className="px-4 py-3.5">
                      প্রকল্পের নাম ও জেলা
                    </th>
                    <th scope="col" className="px-4 py-3.5">
                      স্ট্যাটাস ও নির্মাণ
                    </th>
                    <th scope="col" className="px-4 py-3.5">
                      ওয়েবসাইটে প্রকাশ
                    </th>
                    <th scope="col" className="px-4 py-3.5">
                      ফিচার্ড স্ট্যাটাস
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-right">
                      অ্যাকশন
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {flats.map((flat) => (
                    <FlatAdminRow
                      key={`${flat.id}-${flat.published}-${flat.isFeatured}`}
                      flat={flat}
                      canDelete={canDelete}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* মোবাইল কার্ড ভিউ (<md) */}
          <ul className="flex flex-col gap-3 md:hidden">
            {flats.map((flat) => (
              <FlatAdminCard
                key={`${flat.id}-${flat.published}-${flat.isFeatured}-card`}
                flat={flat}
                canDelete={canDelete}
              />
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
