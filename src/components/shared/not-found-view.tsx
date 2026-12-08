import Link from 'next/link';
import { ArrowUpRight, Building2Icon, FileQuestion, HomeIcon, LandPlotIcon } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function NotFoundView() {
  return (
    <section
      className="mx-auto flex w-full max-w-lg flex-col items-center gap-6 px-4 py-24 text-center md:py-32 lg:py-40"
      aria-labelledby="not-found-heading"
    >
      <div className="flex size-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
        <FileQuestion aria-hidden="true" className="size-7" />
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold tracking-wide text-primary">৪০৪ ত্রুটি</p>
        <h1 id="not-found-heading">পৃষ্ঠাটি পাওয়া যায়নি</h1>
      </div>

      <p className="max-w-prose text-base text-muted-foreground">
        আপনি যে ঠিকানাটি খুঁজছেন তা সরানো হয়েছে, মুছে ফেলা হয়েছে, অথবা কখনোই ছিল না। হোমে ফিরে যান
        অথবা আমাদের প্লট ও ফ্ল্যাট প্রকল্পগুলো দেখুন।
      </p>

      <div className="flex w-full flex-col gap-3 pt-2 sm:flex-row sm:justify-center">
        <Link href="/" className={cn(buttonVariants(), 'min-h-11 gap-2')}>
          <HomeIcon aria-hidden="true" className="size-4" />
          হোমে যান
        </Link>
        <Link
          href="/plots"
          className={cn(buttonVariants({ variant: 'outline' }), 'min-h-11 gap-2')}
        >
          <LandPlotIcon aria-hidden="true" className="size-4" />
          প্লট দেখুন
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
        <Link
          href="/flats"
          className={cn(buttonVariants({ variant: 'outline' }), 'min-h-11 gap-2')}
        >
          <Building2Icon aria-hidden="true" className="size-4" />
          ফ্ল্যাট দেখুন
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}
