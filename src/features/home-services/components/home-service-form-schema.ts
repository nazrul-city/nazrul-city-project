import { z } from 'zod';
import {
  HOME_SERVICE_DEFAULT_IMAGE_URLS,
  HOME_SERVICE_KINDS,
  HOME_SERVICE_LIMITS,
} from '@/features/home-services/constants';
import { isAllowedProjectImageUrl } from '@/utils/project-image-url';

const HOME_SERVICE_FIELDS = ['title', 'description', 'imageUrl', 'imageAlt', 'ctaText'] as const;

function requiredText(emptyMessage: string, max: number) {
  return z
    .string()
    .trim()
    .min(1, { error: emptyMessage })
    .max(max, { error: `সর্বোচ্চ ${max}টি অক্ষর ব্যবহার করুন।` });
}

/** A Cloudinary upload, or one of the seeded images in /public. */
function isAllowedHomeServiceImageUrl(value: string): boolean {
  return HOME_SERVICE_DEFAULT_IMAGE_URLS.includes(value) || isAllowedProjectImageUrl(value);
}

export const homeServiceKindSchema = z.enum(HOME_SERVICE_KINDS);

export const homeServiceFormSchema = z.object({
  title: requiredText('শিরোনাম লিখুন।', HOME_SERVICE_LIMITS.title),
  description: requiredText('বর্ণনা লিখুন।', HOME_SERVICE_LIMITS.description),
  imageUrl: z
    .string()
    .trim()
    .min(1, { error: 'একটি ছবি আপলোড করুন।' })
    .refine(isAllowedHomeServiceImageUrl, { error: 'ছবিটি আবার আপলোড করুন।' }),
  imageAlt: requiredText('ছবির বর্ণনা লিখুন।', HOME_SERVICE_LIMITS.imageAlt),
  ctaText: requiredText('বাটনের লেখা লিখুন।', HOME_SERVICE_LIMITS.ctaText),
});

export type THomeServiceFormValues = z.infer<typeof homeServiceFormSchema>;

export type THomeServiceField = (typeof HOME_SERVICE_FIELDS)[number];

export type THomeServiceFieldErrors = Partial<Record<THomeServiceField, string>>;

export type THomeServiceSaveResult =
  | { ok: true }
  | { ok: false; message: string }
  | { ok: false; fieldErrors: THomeServiceFieldErrors };

export function isHomeServiceField(value: string): value is THomeServiceField {
  return HOME_SERVICE_FIELDS.some((field) => field === value);
}

export function readHomeServiceFieldErrors(error: z.ZodError): THomeServiceFieldErrors {
  const fieldErrors: THomeServiceFieldErrors = {};

  for (const issue of error.issues) {
    const field = issue.path[0];

    if (typeof field === 'string' && isHomeServiceField(field) && !fieldErrors[field]) {
      fieldErrors[field] = issue.message;
    }
  }

  return fieldErrors;
}
