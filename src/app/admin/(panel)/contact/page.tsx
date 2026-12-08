import type { Metadata } from 'next';
import { getSiteContact } from '@/config/site-contact';
import { SiteContactForm } from '@/features/site-contact';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'ওয়েবসাইট যোগাযোগ | অ্যাডমিন প্যানেল',
  description: 'নজরুল সিটি অ্যাডমিন প্যানেলে ওয়েবসাইটের যোগাযোগ তথ্য।',
  robots: { index: false, follow: false },
};

export default async function WebsiteContactPage() {
  const defaultValues = await getSiteContact();

  return (
    <section className="flex flex-1 flex-col gap-6 p-4">
      <div className="flex flex-col gap-2">
        <h1>ওয়েবসাইট যোগাযোগ</h1>
        <p className="max-w-prose text-base text-muted-foreground">
          পাবলিক ওয়েবসাইটে দেখানো ফোন নম্বর, হোয়াটসঅ্যাপ নম্বর এবং ইমেইল ঠিকানা সম্পাদনা করুন।
        </p>
      </div>
      <SiteContactForm defaultValues={defaultValues} />
    </section>
  );
}
