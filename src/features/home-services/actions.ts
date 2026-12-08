'use server';

import { revalidatePath } from 'next/cache';
import {
  homeServiceFormSchema,
  homeServiceKindSchema,
  readHomeServiceFieldErrors,
  type THomeServiceFormValues,
  type THomeServiceSaveResult,
} from '@/features/home-services/components/home-service-form-schema';
import { readActiveAdmin } from '@/lib/auth';
import { destroyCloudinaryImage } from '@/lib/cloudinary';
import { logger } from '@/lib/logger';
import { prisma } from '@/lib/prisma';
import { extractCloudinaryPublicId } from '@/utils/project-image-url';

const SAVE_DENIED = 'You do not have access to save this service.';
const SAVE_FAILED = 'সেবাটি সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।';

/** Removes the replaced photo from Cloudinary. Seeded /public images are never touched. */
async function removeReplacedImage(previousUrl: string | undefined, nextUrl: string) {
  if (!previousUrl || previousUrl === nextUrl) {
    return;
  }

  const publicId = extractCloudinaryPublicId(previousUrl);

  if (!publicId) {
    return;
  }

  const result = await destroyCloudinaryImage(publicId);

  if (!result.ok) {
    logger.warn(
      `home service image replaced but Cloudinary deletion failed: ${result.message ?? 'unknown'}`
    );
  }
}

/**
 * Saves one of the two home services. `upsert` keeps the "one row per kind" rule:
 * it updates the seeded row, or recreates it if it was ever missing. There is no delete.
 */
export async function updateHomeService(
  kind: unknown,
  values: THomeServiceFormValues
): Promise<THomeServiceSaveResult> {
  const admin = await readActiveAdmin();

  if (!admin) {
    return { ok: false, message: SAVE_DENIED };
  }

  const parsedKind = homeServiceKindSchema.safeParse(kind);

  if (!parsedKind.success) {
    return { ok: false, message: SAVE_FAILED };
  }

  const parsed = homeServiceFormSchema.safeParse(values);

  if (!parsed.success) {
    return { ok: false, fieldErrors: readHomeServiceFieldErrors(parsed.error) };
  }

  try {
    const previous = await prisma.homeService.findUnique({
      where: { kind: parsedKind.data },
      select: { imageUrl: true },
    });

    await prisma.homeService.upsert({
      where: { kind: parsedKind.data },
      create: { kind: parsedKind.data, ...parsed.data },
      update: parsed.data,
    });

    await removeReplacedImage(previous?.imageUrl, parsed.data.imageUrl);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    logger.error(`home service save failed: ${message}`);
    return { ok: false, message: SAVE_FAILED };
  }

  logger.info(`home service updated: ${parsedKind.data}`);
  revalidatePath('/');
  revalidatePath('/admin/home-services');
  return { ok: true };
}
