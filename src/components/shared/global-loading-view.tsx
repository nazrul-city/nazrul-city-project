import Image from 'next/image';
import { Loader2 } from 'lucide-react';

export function GlobalLoadingView() {
  return (
    <section
      role="status"
      aria-live="polite"
      aria-label="পৃষ্ঠা লোড হচ্ছে"
      className="flex min-h-dvh w-full flex-col items-center justify-center gap-6 px-4 text-center"
    >
      {/* Branded Logo Container with Ambient Ring */}
      <div className="relative flex size-20 items-center justify-center rounded-3xl border border-primary/20 bg-primary/5 p-3 shadow-xs">
        {/* Dark theme logo */}
        <Image
          src="/images/nc-logo.png"
          alt=""
          width={56}
          height={56}
          className="hidden animate-pulse object-contain dark:block"
          priority
        />
        {/* Light theme logo */}
        <Image
          src="/images/nc-logo-dark.png"
          alt="Nazrul City"
          width={56}
          height={56}
          className="animate-pulse object-contain dark:hidden"
          priority
        />
      </div>

      {/* Spinner and Status Text */}
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-primary">
          <Loader2 aria-hidden="true" className="size-4.5 animate-spin" />
          <p className="font-heading text-lg font-bold text-foreground">লোড হচ্ছে...</p>
        </div>
        <p className="text-sm text-muted-foreground">দয়া করে কিছুক্ষণ অপেক্ষা করুন</p>
      </div>
    </section>
  );
}
