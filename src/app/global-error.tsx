'use client';

import * as Sentry from '@sentry/nextjs';
import { useEffect } from 'react';
import { ErrorView, readErrorDigest } from '@/components/shared/error-view';
import { fontVariables } from '@/lib/fonts';
import '@/app/globals.css';

type TGlobalErrorProps = {
  error: unknown;
  retry: () => void;
};

export default function GlobalError({ error, retry }: Readonly<TGlobalErrorProps>) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  function handleRetry() {
    retry();
  }

  return (
    <html lang="bn-BD" className={`${fontVariables} h-full antialiased`}>
      <title>সিস্টেম ত্রুটি | নজরুল সিটি</title>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <main className="flex flex-1 flex-col justify-center">
          <ErrorView
            eyebrow="সিস্টেম ত্রুটি"
            heading="অ্যাপ্লিকেশনে অপ্রত্যাশিত ত্রুটি"
            description="একটি গুরুতর ত্রুটি ঘটেছে এবং আমাদের টিমকে স্বয়ংক্রিয়ভাবে জানানো হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন অথবা হোম পৃষ্ঠায় ফিরে যান।"
            digest={readErrorDigest(error)}
            onRetry={handleRetry}
          />
        </main>
      </body>
    </html>
  );
}
