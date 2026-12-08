'use client';

import { useState, type ChangeEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  Building2,
  Eye,
  EyeOff,
  Layers,
  MapPin,
  Pencil,
  Sparkles,
} from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { updateFlatVisibility } from '@/features/flat-projects/actions';
import { DeleteFlatDialog } from '@/features/flat-projects/components/delete-flat-dialog';
import type { listAdminFlats } from '@/features/flat-projects/queries';
import { cn } from '@/lib/utils';

export type TFlatAdminItem = Awaited<ReturnType<typeof listAdminFlats>>[number];

type TFlatAdminRowProps = {
  flat: TFlatAdminItem;
  canDelete: boolean;
};

const STATUS_CONFIG: Record<string, { label: string; className: string }> = {
  AVAILABLE: {
    label: 'বুকিং চলছে',
    className: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  },
  RESERVED: {
    label: 'সংরক্ষিত',
    className: 'border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400',
  },
  SOLD: {
    label: 'সম্পূর্ণ বিক্রিত',
    className: 'border-destructive/20 bg-destructive/10 text-destructive',
  },
};

const CONSTRUCTION_CONFIG: Record<string, { label: string; className: string }> = {
  READY: {
    label: 'প্রস্তুত',
    className: 'border-indigo-500/20 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
  },
  UNDER_CONSTRUCTION: {
    label: 'নির্মাণাধীন',
    className: 'border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-400',
  },
  UPCOMING: {
    label: 'আসন্ন',
    className: 'border-purple-500/20 bg-purple-500/10 text-purple-600 dark:text-purple-400',
  },
};

function StatusBadge({ status }: Readonly<{ status: string }>) {
  const config = STATUS_CONFIG[status] ?? {
    label: status,
    className: 'border-border bg-muted text-muted-foreground',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold',
        config.className
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {config.label}
    </span>
  );
}

function ConstructionBadge({ status }: Readonly<{ status: string }>) {
  const config = CONSTRUCTION_CONFIG[status] ?? {
    label: status,
    className: 'border-border bg-muted text-muted-foreground',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        config.className
      )}
    >
      <Layers className="size-3" />
      {config.label}
    </span>
  );
}

function useFlatVisibility(flat: TFlatAdminItem) {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [published, setPublished] = useState(flat.published);
  const [isFeatured, setIsFeatured] = useState(flat.isFeatured);

  async function saveVisibility(next: { published?: boolean; isFeatured?: boolean }) {
    const previousPublished = published;
    const previousFeatured = isFeatured;

    if (next.published !== undefined) {
      setPublished(next.published);
    }

    if (next.isFeatured !== undefined) {
      setIsFeatured(next.isFeatured);
    }

    setIsUpdating(true);
    setErrorMessage(null);

    const result = await updateFlatVisibility({
      flatId: flat.id,
      ...next,
    });

    setIsUpdating(false);

    if (!result.ok) {
      setPublished(previousPublished);
      setIsFeatured(previousFeatured);
      setErrorMessage(result.message);
      return;
    }

    router.refresh();
  }

  function handlePublishedChange(event: ChangeEvent<HTMLInputElement>) {
    void saveVisibility({ published: event.target.checked });
  }

  function handleFeaturedChange(event: ChangeEvent<HTMLInputElement>) {
    void saveVisibility({ isFeatured: event.target.checked });
  }

  return {
    published,
    isFeatured,
    isUpdating,
    errorMessage,
    handlePublishedChange,
    handleFeaturedChange,
  };
}

/**
 * Desktop Table Row
 */
export function FlatAdminRow({ flat, canDelete }: Readonly<TFlatAdminRowProps>) {
  const {
    published,
    isFeatured,
    isUpdating,
    errorMessage,
    handlePublishedChange,
    handleFeaturedChange,
  } = useFlatVisibility(flat);

  return (
    <tr className="border-t border-border/80 transition-colors hover:bg-muted/30">
      {/* প্রজেক্টের নাম ও জেলা */}
      <td className="px-4 py-3.5">
        <div className="flex items-start gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Building2 className="size-4" />
          </div>
          <div className="flex min-w-0 flex-col">
            <p className="truncate text-sm font-semibold text-foreground sm:text-base">
              {flat.name}
            </p>
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="size-3" />
              <span>{flat.district}</span>
            </p>
            {errorMessage ? (
              <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-destructive">
                <AlertCircle className="size-3" />
                <span>{errorMessage}</span>
              </p>
            ) : null}
          </div>
        </div>
      </td>

      {/* স্ট্যাটাস ও নির্মাণের অবস্থা */}
      <td className="px-4 py-3.5">
        <div className="flex flex-col gap-1.5">
          <StatusBadge status={flat.status} />
          <ConstructionBadge status={flat.constructionStatus} />
        </div>
      </td>

      {/* ওয়েবসাইটে প্রকাশ টগল */}
      <td className="px-4 py-3.5">
        <label className="inline-flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            className="size-4 rounded-sm border-border text-primary focus:ring-primary"
            checked={published}
            disabled={isUpdating}
            onChange={handlePublishedChange}
            aria-label={`ওয়েবসাইটে প্রকাশ: ${flat.name}`}
          />
          <span className="flex items-center gap-1 text-xs font-medium text-foreground">
            {published ? (
              <>
                <Eye className="size-3 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-600 dark:text-emerald-400">প্রকাশিত</span>
              </>
            ) : (
              <>
                <EyeOff className="size-3 text-muted-foreground" />
                <span className="text-muted-foreground">অপ্রকাশিত</span>
              </>
            )}
          </span>
        </label>
      </td>

      {/* ফিচার্ড টগল */}
      <td className="px-4 py-3.5">
        <label className="inline-flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            className="size-4 rounded-sm border-border text-primary focus:ring-primary"
            checked={isFeatured}
            disabled={isUpdating}
            onChange={handleFeaturedChange}
            aria-label={`ফিচার্ড প্রজেক্ট: ${flat.name}`}
          />
          <span className="flex items-center gap-1 text-xs font-medium">
            {isFeatured ? (
              <>
                <Sparkles className="size-3 fill-amber-500 text-amber-500" />
                <span className="font-semibold text-amber-600 dark:text-amber-400">ফিচার্ড</span>
              </>
            ) : (
              <span className="text-muted-foreground">সাধারণ</span>
            )}
          </span>
        </label>
      </td>

      {/* অ্যাকশন বাটনসমূহ */}
      <td className="px-4 py-3.5 text-right">
        <div className="flex items-center justify-end gap-2">
          <Link
            href={`/admin/flat-projects/${flat.id}`}
            className={cn(
              buttonVariants({ variant: 'outline', size: 'sm' }),
              'h-8 gap-1.5 text-xs font-semibold'
            )}
          >
            <Pencil className="size-3.5" />
            <span>সম্পাদনা</span>
          </Link>

          {canDelete ? <DeleteFlatDialog flatId={flat.id} name={flat.name} /> : null}
        </div>
      </td>
    </tr>
  );
}

/**
 * Mobile Card Item
 */
export function FlatAdminCard({ flat, canDelete }: Readonly<TFlatAdminRowProps>) {
  const {
    published,
    isFeatured,
    isUpdating,
    errorMessage,
    handlePublishedChange,
    handleFeaturedChange,
  } = useFlatVisibility(flat);

  return (
    <li className="flex flex-col gap-3.5 rounded-2xl border border-border bg-card p-4 shadow-xs">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Building2 className="size-5" />
          </div>
          <div className="flex min-w-0 flex-col">
            <p className="truncate text-base font-bold text-foreground">{flat.name}</p>
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="size-3" />
              <span>{flat.district}</span>
            </p>
          </div>
        </div>

        {/* ফিচার্ড নির্দেশক ব্যাজ */}
        {isFeatured ? (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
            <Sparkles className="size-3 fill-amber-500" />
            ফিচার্ড
          </span>
        ) : null}
      </div>

      {/* স্ট্যাটাস ব্যাজসমূহ */}
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={flat.status} />
        <ConstructionBadge status={flat.constructionStatus} />
      </div>

      {/* টগল সেকশন */}
      <div className="flex items-center justify-between gap-2 rounded-xl bg-muted/30 p-2.5 text-xs">
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            className="size-4 rounded-sm border-border text-primary focus:ring-primary"
            checked={published}
            disabled={isUpdating}
            onChange={handlePublishedChange}
          />
          <span className="font-medium text-foreground">
            {published ? 'প্রকাশিত' : 'অপ্রকাশিত'}
          </span>
        </label>

        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            className="size-4 rounded-sm border-border text-primary focus:ring-primary"
            checked={isFeatured}
            disabled={isUpdating}
            onChange={handleFeaturedChange}
          />
          <span className="font-medium text-foreground">ফিচার্ড রাখুন</span>
        </label>
      </div>

      {/* এরর মেসেজ */}
      {errorMessage ? (
        <div
          role="alert"
          className="flex items-center gap-1.5 rounded-lg bg-destructive/10 p-2 text-xs text-destructive"
        >
          <AlertCircle className="size-3.5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      ) : null}

      {/* অ্যাকশন বাটনসমূহ */}
      <div className="flex items-center justify-end gap-2 border-t border-border/60 pt-3">
        <Link
          href={`/admin/flat-projects/${flat.id}`}
          className={cn(
            buttonVariants({ variant: 'outline', size: 'sm' }),
            'h-9 flex-1 justify-center gap-1.5 text-xs font-semibold'
          )}
        >
          <Pencil className="size-3.5" />
          <span>সম্পাদনা</span>
        </Link>

        {canDelete ? <DeleteFlatDialog flatId={flat.id} name={flat.name} /> : null}
      </div>
    </li>
  );
}
