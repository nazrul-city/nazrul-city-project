import { z } from 'zod';
import { facilityListSchema, optionalYoutubeUrlSchema } from '@/utils/project-listing-fields';
import { projectImageListSchema } from '@/utils/project-image-url';

const PLOT_FIELDS = [
  'name',
  'title',
  'slug',
  'description',
  'shortIntro',
  'facilities',
  'address',
  'district',
  'landmark',
  'shotangshoPrice',
  'landAreaSize',
  'driveLink',
  'youtubeVideoUrl',
  'mapEmbedLink',
  'specialOffer',
  'published',
  'isFeatured',
  'status',
  'installmentFacility',
  'images',
] as const;

export const PLOT_STATUS_OPTIONS = [
  { value: 'AVAILABLE', label: 'উপলব্ধ / বুকিং চলছে (Available)' },
  { value: 'RESERVED', label: 'সংরক্ষিত (Reserved)' },
  { value: 'SOLD', label: 'সম্পূর্ণ বিক্রিত (Sold)' },
] as const;

function requiredText(emptyMessage: string, max: number) {
  return z
    .string()
    .trim()
    .min(1, { error: emptyMessage })
    .max(max, { error: `সর্বোচ্চ ${max}টি অক্ষর ব্যবহার করুন।` });
}

function optionalText(max: number) {
  return z
    .string()
    .trim()
    .max(max, { error: `সর্বোচ্চ ${max}টি অক্ষর ব্যবহার করুন।` });
}

function optionalUrl(message: string) {
  return z
    .string()
    .trim()
    .max(2000, { error: 'সর্বোচ্চ ২০০০টি অক্ষর ব্যবহার করুন।' })
    .refine((value) => value.length === 0 || z.string().url().safeParse(value).success, {
      error: message,
    });
}

export const plotFormSchema = z.object({
  name: requiredText('প্রকল্পের নাম লিখুন।', 120),
  title: requiredText('প্রকল্পের শিরোনাম লিখুন।', 160),
  slug: requiredText('স্লাগ লিখুন।', 160).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    error: 'সঠিক স্লাগ লিখুন (শুধুমাত্র ছোট হাতের ইংরেজি ও হাইফেন, যেমন: nazrul-green-city)।',
  }),
  description: requiredText('বিস্তারিত বিবরণ লিখুন।', 20000),
  shortIntro: optionalText(150),
  facilities: facilityListSchema,
  address: requiredText('ঠিকানা লিখুন।', 500),
  district: requiredText('জেলা লিখুন।', 120),
  landmark: optionalText(500),
  shotangshoPrice: requiredText('মূল্য লিখুন।', 120),
  landAreaSize: requiredText('জমির পরিমাণ লিখুন।', 120),
  driveLink: optionalUrl('সঠিক ড্রাইভ লিঙ্ক দিন।'),
  youtubeVideoUrl: optionalYoutubeUrlSchema,
  mapEmbedLink: optionalUrl('সঠিক গুগল ম্যাপ লিঙ্ক দিন।'),
  specialOffer: optionalText(200),
  published: z.boolean(),
  isFeatured: z.boolean(),
  status: z.enum(['AVAILABLE', 'RESERVED', 'SOLD'], { error: 'স্ট্যাটাস নির্বাচন করুন।' }),
  installmentFacility: optionalText(500),
  images: projectImageListSchema,
});

export type TPlotFormValues = z.infer<typeof plotFormSchema>;

export const PLOT_FORM_DEFAULTS = {
  name: '',
  title: '',
  slug: '',
  description: '',
  shortIntro: '',
  facilities: [],
  address: '',
  district: '',
  landmark: '',
  shotangshoPrice: '',
  landAreaSize: '',
  driveLink: '',
  youtubeVideoUrl: '',
  mapEmbedLink: '',
  specialOffer: '',
  published: false,
  isFeatured: false,
  status: 'AVAILABLE',
  installmentFacility: '',
  images: [],
} as const satisfies TPlotFormValues;

export type TPlotField = (typeof PLOT_FIELDS)[number];

export type TPlotFieldErrors = Partial<Record<TPlotField, string>>;

export type TPlotSaveResult =
  { ok: true } | { ok: false; message: string } | { ok: false; fieldErrors: TPlotFieldErrors };

function isPlotField(value: string): value is TPlotField {
  return PLOT_FIELDS.some((field) => field === value);
}

export function readPlotFieldErrors(error: z.ZodError): TPlotFieldErrors {
  const fieldErrors: TPlotFieldErrors = {};

  for (const issue of error.issues) {
    const field = issue.path[0];

    if (typeof field === 'string' && isPlotField(field) && !fieldErrors[field]) {
      fieldErrors[field] = issue.message;
    }
  }

  return fieldErrors;
}
