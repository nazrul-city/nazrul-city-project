import type { Metadata } from 'next';
import { HomeServiceForm } from '@/features/home-services/components/home-service-form';
import { HOME_SERVICE_KINDS } from '@/features/home-services/constants';
import { getHomeServiceFormValues } from '@/features/home-services/queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'হোম সেবা | অ্যাডমিন প্যানেল',
  description: 'নজরুল সিটি অ্যাডমিন প্যানেলে হোমপেজের "আমাদের সেবা" অংশ।',
  robots: { index: false, follow: false },
};

export default async function HomeServicesPage() {
  const formValues = await getHomeServiceFormValues();

  return (
    <section className="flex flex-1 flex-col gap-6 p-4">
      <div className="flex flex-col gap-2">
        <h1>হোম সেবা</h1>
        <p className="max-w-prose text-base text-muted-foreground">
          হোমপেজের &quot;আমাদের সেবা&quot; অংশে সবসময় দুটি সেবা থাকে — প্লট ও ফ্ল্যাট। এখান থেকে
          প্রতিটির ছবি ও লেখা বদলাতে পারবেন; নতুন সেবা যোগ বা মুছে ফেলা যায় না।
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        {HOME_SERVICE_KINDS.map((kind) => (
          <HomeServiceForm key={kind} kind={kind} defaultValues={formValues[kind]} />
        ))}
      </div>
    </section>
  );
}
