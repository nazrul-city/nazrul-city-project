'use client';

import * as Sentry from '@sentry/nextjs';
import { useEffect } from 'react';
import { ErrorView, readErrorDigest } from '@/components/shared/error-view';

type TRouteErrorProps = {
  error: unknown;
  retry: () => void;
};

export default function RouteError({ error, retry }: Readonly<TRouteErrorProps>) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  function handleRetry() {
    retry();
  }

  return (
    <ErrorView
      eyebrow="ত্রুটি"
      heading="কিছু একটা সমস্যা হয়েছে"
      description="এই অংশটি লোড করতে একটি অপ্রত্যাশিত সমস্যা দেখা দিয়েছে। সমস্যাটি আমাদের সিস্টেমে সংরক্ষণ করা হয়েছে।"
      digest={readErrorDigest(error)}
      onRetry={handleRetry}
    />
  );
}
