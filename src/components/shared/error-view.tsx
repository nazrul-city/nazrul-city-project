import Link from 'next/link';
import { AlertTriangle, HomeIcon, RotateCcw } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type TErrorViewProps = {
  eyebrow: string;
  heading: string;
  description: string;
  digest: string | null;
  onRetry: () => void;
};

/**
 * Safely extract Next.js's server error digest from an unknown thrown value.
 */
export function readErrorDigest(error: unknown): string | null {
  if (error instanceof Error && 'digest' in error && typeof error.digest === 'string') {
    return error.digest;
  }

  return null;
}

export function ErrorView({
  eyebrow,
  heading,
  description,
  digest,
  onRetry,
}: Readonly<TErrorViewProps>) {
  return (
    <section
      className="mx-auto flex w-full max-w-lg flex-col items-center gap-6 px-4 py-24 text-center md:py-32 lg:py-40"
      aria-labelledby="error-page-heading"
    >
      <div className="flex size-16 items-center justify-center rounded-2xl border border-destructive/20 bg-destructive/10 text-destructive">
        <AlertTriangle aria-hidden="true" className="size-7" />
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold tracking-wide text-destructive">{eyebrow}</p>
        <h1 id="error-page-heading">{heading}</h1>
      </div>

      <p className="max-w-prose text-base text-muted-foreground">{description}</p>

      {digest ? (
        <p className="rounded-lg bg-muted px-3 py-1.5 font-mono text-xs text-muted-foreground">
          ত্রুটি কোড: {digest}
        </p>
      ) : null}

      <div className="flex w-full flex-col gap-3 pt-2 sm:flex-row sm:justify-center">
        <Button type="button" onClick={onRetry} className="min-h-11 gap-2">
          <RotateCcw aria-hidden="true" className="size-4" />
          আবার চেষ্টা করুন
        </Button>

        <Link href="/" className={cn(buttonVariants({ variant: 'outline' }), 'min-h-11 gap-2')}>
          <HomeIcon aria-hidden="true" className="size-4" />
          হোমে যান
        </Link>
      </div>
    </section>
  );
}
