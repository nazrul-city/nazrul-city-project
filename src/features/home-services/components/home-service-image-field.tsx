import Image from 'next/image';
import type { ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';

type THomeServiceImageFieldProps = {
  id: string;
  imageUrl: string;
  imageAlt: string;
  canUpload: boolean;
  isUploading: boolean;
  disabled: boolean;
  errorMessage?: string;
  onFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onRemove: () => void;
};

/** Preview in the same 3:2 frame as the home page card, plus a file picker that uploads at once. */
export function HomeServiceImageField({
  id,
  imageUrl,
  imageAlt,
  canUpload,
  isUploading,
  disabled,
  errorMessage,
  onFileChange,
  onRemove,
}: Readonly<THomeServiceImageFieldProps>) {
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-base font-medium text-foreground">
        ছবি
      </label>

      <div className="relative flex aspect-3/2 w-full items-center justify-center overflow-hidden rounded-md bg-muted">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={imageAlt}
            fill
            sizes="(min-width: 1024px) 30rem, 100vw"
            className="object-cover"
          />
        ) : (
          <p className="text-sm text-muted-foreground">কোনো ছবি নেই</p>
        )}
      </div>

      {imageUrl ? (
        <Button
          type="button"
          variant="outline"
          className="min-h-11 w-fit"
          disabled={disabled || isUploading}
          onClick={onRemove}
        >
          ছবি সরান
        </Button>
      ) : null}

      <p id={hintId} className="text-sm text-muted-foreground">
        ছবির মাপ অবশ্যই ৩:২ হতে হবে (যেমন ১২০০ × ৮০০ বা ১৫০০ × ১০০০ পিক্সেল) — তাহলে home page-এর
        card-এ ছবির কোনো অংশ কাটবে না। অন্য মাপের ছবি আপলোড হবে না। JPEG, PNG বা WebP, সর্বোচ্চ ৫
        MB। ফাইল বেছে নিলেই আপলোড হবে; তারপর &quot;সংরক্ষণ করুন&quot; চাপুন।
      </p>

      {canUpload ? null : (
        <p className="text-sm text-muted-foreground">আপলোড করার আগে Cloudinary সেটিংস যোগ করুন।</p>
      )}

      <input
        id={id}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        disabled={disabled || isUploading || !canUpload}
        aria-invalid={Boolean(errorMessage)}
        aria-describedby={errorMessage ? `${errorId} ${hintId}` : hintId}
        className="text-base file:mr-3 file:min-h-11 file:rounded-lg file:border-0 file:bg-secondary file:px-4 file:font-semibold file:text-background"
        onChange={onFileChange}
      />

      {isUploading ? (
        <p role="status" className="text-sm text-muted-foreground">
          আপলোড হচ্ছে…
        </p>
      ) : null}

      {errorMessage ? (
        <p id={errorId} className="text-base text-destructive">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
