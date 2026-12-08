'use client';

import { useImperativeHandle, useRef, useState, type ChangeEvent, type RefObject } from 'react';
import Image from 'next/image';
import { z } from 'zod';
import { deleteProjectImageAction } from '@/actions/delete-project-image';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { clientEnv } from '@/config/env/client';
import {
  MAX_PROJECT_IMAGES,
  canUploadProjectImages,
  isAllowedProjectImageUrl,
  isProjectImageFile,
} from '@/utils/project-image-url';

const uploadResponseSchema = z.object({
  secure_url: z.string().url(),
});

export function readImageError(error: unknown): string | undefined {
  if (!error || typeof error !== 'object') {
    return undefined;
  }

  if ('message' in error && typeof error.message === 'string' && error.message.length > 0) {
    return error.message;
  }

  if (
    'root' in error &&
    error.root &&
    typeof error.root === 'object' &&
    'message' in error.root &&
    typeof error.root.message === 'string' &&
    error.root.message.length > 0
  ) {
    return error.root.message;
  }

  return undefined;
}

export type TProjectImageUploader = {
  waitForUploads: () => Promise<readonly string[] | null>;
};

type TProjectImageFieldProps = {
  images: readonly string[];
  disabled?: boolean;
  errorMessage?: string;
  onImagesChange: (images: string[]) => void;
  uploaderRef: RefObject<TProjectImageUploader | null>;
};

type TProjectImageItemProps = {
  imageUrl: string;
  index: number;
  canMoveUp: boolean;
  canMoveDown: boolean;
  disabled: boolean;
  onMove: (fromIndex: number, toIndex: number) => void;
  onRemove: (index: number) => void;
};

function ProjectImageItem({
  imageUrl,
  index,
  canMoveUp,
  canMoveDown,
  disabled,
  onMove,
  onRemove,
}: Readonly<TProjectImageItemProps>) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  function handleMoveUp() {
    onMove(index, index - 1);
  }

  function handleMoveDown() {
    onMove(index, index + 1);
  }

  function handleOpenChange(open: boolean) {
    if (isDeleting) {
      return;
    }

    setIsDialogOpen(open);

    if (!open) {
      setDeleteError(null);
    }
  }

  async function handleConfirmDelete() {
    setIsDeleting(true);
    setDeleteError(null);

    const result = await deleteProjectImageAction(imageUrl);
    setIsDeleting(false);

    if (!result.ok) {
      setDeleteError(result.message ?? 'Cloudinary থেকে ছবিটি মুছে ফেলা সম্ভব হয়নি।');
      return;
    }

    setIsDialogOpen(false);
    onRemove(index);
  }

  function handleForceRemove() {
    setIsDialogOpen(false);
    onRemove(index);
  }

  return (
    <li className="flex flex-col gap-2 rounded-xl bg-card p-3 ring-1 ring-foreground/10 md:flex-row md:items-center">
      <div className="relative h-24 w-full overflow-hidden rounded-lg md:w-32">
        <Image src={imageUrl} alt="" fill className="object-cover" sizes="128px" />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={disabled || !canMoveUp}
          onClick={handleMoveUp}
        >
          উপরে নিন
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={disabled || !canMoveDown}
          onClick={handleMoveDown}
        >
          নিচে নিন
        </Button>
        <AlertDialog open={isDialogOpen} onOpenChange={handleOpenChange}>
          <AlertDialogTrigger
            render={
              <Button type="button" variant="destructive" disabled={disabled || isDeleting}>
                মুছুন
              </Button>
            }
          />
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>এই ছবিটি মুছে ফেলবেন?</AlertDialogTitle>
              <AlertDialogDescription>
                এটি Cloudinary CDN থেকে ছবিটি স্থায়ীভাবে মুছে ফেলবে। এই কাজটি পূর্বাবস্থায় ফেরানো
                যাবে না।
              </AlertDialogDescription>
            </AlertDialogHeader>
            {deleteError ? (
              <div className="flex flex-col gap-1.5">
                <p role="alert" className="text-base text-destructive">
                  {deleteError}
                </p>
                <p className="text-sm text-muted-foreground">
                  আপনি চাইলে Cloudinary থেকে না মুছে শুধুমাত্র এই তালিকা থেকে সরিয়ে নিতে পারেন।
                </p>
              </div>
            ) : null}
            <AlertDialogFooter>
              <AlertDialogCancel disabled={isDeleting}>বাতিল</AlertDialogCancel>
              {deleteError ? (
                <Button
                  type="button"
                  variant="outline"
                  disabled={isDeleting}
                  onClick={handleForceRemove}
                >
                  শুধুমাত্র তালিকা থেকে সরান
                </Button>
              ) : null}
              <Button
                type="button"
                variant="destructive"
                disabled={isDeleting}
                onClick={handleConfirmDelete}
              >
                {isDeleting ? 'ছবি মোছা হচ্ছে…' : 'ছবি মুছুন'}
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </li>
  );
}

async function uploadProjectImage(file: File): Promise<string> {
  const cloudName = clientEnv.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = clientEnv.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    throw new Error('ছবি আপলোড এখনো সেটআপ করা হয়নি।');
  }

  const body = new FormData();
  body.append('file', file);
  body.append('upload_preset', uploadPreset);

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: 'POST',
    body,
  });

  if (!response.ok) {
    throw new Error('ছবিটি আপলোড করা সম্ভব হয়নি।');
  }

  const payload: unknown = await response.json();
  const parsed = uploadResponseSchema.safeParse(payload);

  if (!parsed.success || !isAllowedProjectImageUrl(parsed.data.secure_url)) {
    throw new Error('ছবিটি আপলোড করা সম্ভব হয়নি।');
  }

  return parsed.data.secure_url;
}

export function ProjectImageField({
  images,
  disabled = false,
  errorMessage,
  onImagesChange,
  uploaderRef,
}: Readonly<TProjectImageFieldProps>) {
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const imagesRef = useRef<readonly string[]>(images);
  const queueRef = useRef<Promise<void>>(Promise.resolve());
  const pendingRef = useRef(0);
  const failedRef = useRef(false);
  const uploadReady = canUploadProjectImages();

  function publishImages(nextImages: string[]) {
    imagesRef.current = nextImages;
    onImagesChange(nextImages);
  }

  useImperativeHandle(uploaderRef, () => ({
    waitForUploads: async () => {
      await queueRef.current;

      if (failedRef.current) {
        return null;
      }

      return imagesRef.current;
    },
  }));

  function handleMove(fromIndex: number, toIndex: number) {
    const next = [...images];
    const moving = next[fromIndex];
    const target = next[toIndex];

    if (!moving || !target) {
      return;
    }

    next[fromIndex] = target;
    next[toIndex] = moving;
    publishImages(next);
  }

  function handleRemove(index: number) {
    publishImages(images.filter((_, imageIndex) => imageIndex !== index));
  }

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const files = [...(event.target.files ?? [])];
    event.target.value = '';

    if (files.length === 0) {
      return;
    }

    if (imagesRef.current.length + files.length > MAX_PROJECT_IMAGES) {
      setUploadError('সর্বোচ্চ ১৫টি ছবি যোগ করা যাবে।');
      return;
    }

    if (files.some((file) => !isProjectImageFile(file))) {
      setUploadError('৫ MB-এর কম আকারের JPEG, PNG বা WebP ছবি ব্যবহার করুন।');
      return;
    }

    pendingRef.current += 1;
    setIsUploading(true);
    setUploadError(null);
    failedRef.current = false;

    queueRef.current = queueRef.current.then(async () => {
      try {
        const uploaded: string[] = [];

        for (const file of files) {
          uploaded.push(await uploadProjectImage(file));
        }

        publishImages([...imagesRef.current, ...uploaded]);
      } catch (error) {
        failedRef.current = true;
        const message = error instanceof Error ? error.message : 'ছবিটি আপলোড করা সম্ভব হয়নি।';
        setUploadError(message);
      } finally {
        pendingRef.current -= 1;

        if (pendingRef.current === 0) {
          setIsUploading(false);
        }
      }
    });
  }

  const message = errorMessage ?? uploadError;

  return (
    <div className="flex flex-col gap-3">
      <label htmlFor="project-images" className="text-base font-medium text-foreground">
        প্রকল্পের ছবি
      </label>
      <p className="text-sm text-muted-foreground md:text-base">
        সর্বোচ্চ ১৫টি JPEG, PNG বা WebP ছবি নির্বাচন করুন, এরপর সংরক্ষণ বাটনে ক্লিক করুন। প্রতিটি
        ফাইল সর্বোচ্চ ৫ MB হতে হবে। ছবিটি নিচে প্রদর্শিত হওয়ার পর সংরক্ষণ করলে তা সংরক্ষিত হবে।
      </p>
      {uploadReady ? null : (
        <p className="text-sm text-muted-foreground md:text-base">
          ছবি আপলোড করার আগে Cloudinary সেটিংস যুক্ত করুন।
        </p>
      )}
      <input
        id="project-images"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        disabled={disabled || isUploading || !uploadReady || images.length >= MAX_PROJECT_IMAGES}
        className="text-base file:mr-3 file:min-h-11 file:rounded-lg file:border-0 file:bg-secondary file:px-4 file:font-semibold file:text-background"
        onChange={handleFileChange}
      />
      {isUploading ? (
        <p className="text-sm text-muted-foreground md:text-base">আপলোড হচ্ছে…</p>
      ) : null}
      {message ? (
        <p role="alert" className="text-base text-destructive">
          {message}
        </p>
      ) : null}
      {images.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {images.map((imageUrl, index) => (
            <ProjectImageItem
              key={imageUrl}
              imageUrl={imageUrl}
              index={index}
              canMoveUp={index > 0}
              canMoveDown={index < images.length - 1}
              disabled={disabled || isUploading}
              onMove={handleMove}
              onRemove={handleRemove}
            />
          ))}
        </ul>
      ) : null}
    </div>
  );
}
