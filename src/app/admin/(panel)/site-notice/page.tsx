import type { Metadata } from 'next';
import { SiteNoticeForm } from '@/features/site-notice/components/site-notice-form';
import { getSiteNoticeFormValues } from '@/features/site-notice/queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'হিরো নোটিশ | অ্যাডমিন প্যানেল',
  description: 'নজরুল সিটি অ্যাডমিন প্যানেলে হোম হিরোর মার্কি নোটিশ।',
  robots: { index: false, follow: false },
};

export default async function SiteNoticePage() {
  const defaultValues = await getSiteNoticeFormValues();

  return (
    <section className="flex flex-1 flex-col gap-6 p-4">
      <div className="flex flex-col gap-2">
        <h1>হিরো নোটিশ</h1>
        <p className="max-w-prose text-base text-muted-foreground">
          হোমপেজের হিরো সেকশনের উপরে স্ক্রল করা বার্তাটি সম্পাদনা করুন।
        </p>
      </div>
      <SiteNoticeForm defaultValues={defaultValues} />
    </section>
  );
}
