import type { Metadata } from 'next';
import { getTeamImages, TeamAdminPanel } from '@/features/team-images';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'টিম ফটো | অ্যাডমিন প্যানেল',
  description: 'আমাদের সম্পর্কে পাতার টিম ক্যারোসেল পরিচালনা করুন।',
  robots: { index: false, follow: false },
};

export default async function TeamPage() {
  const images = await getTeamImages();

  return (
    <section className="flex flex-1 flex-col gap-6 p-4">
      <div className="flex flex-col gap-2">
        <h1>টিম ফটো ব্যবস্থাপনা</h1>
        <p className="max-w-prose text-base text-muted-foreground">
          সর্বোচ্চ ২০টি টিম ফটো আপলোড করুন। এগুলো &ldquo;আমাদের সম্পর্কে&rdquo; পাতায়
          স্বয়ংক্রিয়ভাবে চলমান ক্যারোসেলে দেখানো হয়। আগে একটি ক্যাপশন লিখুন, তারপর ফাইল বেছে নিন
          — সাথে সাথেই আপলোড হয়ে যাবে।
        </p>
      </div>

      <TeamAdminPanel images={images} />
    </section>
  );
}
