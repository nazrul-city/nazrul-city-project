import type { ComponentProps } from 'react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

/** The home page's content card (featured project, services): soft border, shadow-md, rounded-md. */
export function LandingCard({ className, ...props }: ComponentProps<typeof Card>) {
  return (
    <Card
      className={cn('gap-0 rounded-md border border-border/50 py-0 shadow-md ring-0', className)}
      {...props}
    />
  );
}
