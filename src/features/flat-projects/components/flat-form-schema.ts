import { z } from 'zod';
import { facilityListSchema, optionalYoutubeUrlSchema } from '@/utils/project-listing-fields';
import { projectImageListSchema } from '@/utils/project-image-url';

const FLAT_FIELDS = [
  'name',
  'title',
  'slug',
  'propertyType',
  'address',
  'district',
  'description',
  'shortIntro',
  'buildingTotalFloors',
  'pricePerSqft',
  'landmark',
  'facilities',
  'specialOffer',
  'status',
  'constructionStatus',
  'handoverDate',
  'driveLink',
  'youtubeVideoUrl',
  'mapEmbedLink',
  'isFeatured',
  'published',
  'installmentFacility',
  'images',
] as const;

export const FLAT_PROPERTY_OPTIONS = [
  { value: 'RESIDENTIAL', label: 'আবাসিক (Residential)' },
  { value: 'COMMERCIAL', label: 'বাণিজ্যিক (Commercial)' },
  { value: 'BOTH', label: 'আবাসিক ও বাণিজ্যিক (Both)' },
] as const;

export const FLAT_STATUS_OPTIONS = [
  { value: 'AVAILABLE', label: 'উপলব্ধ / বুকিং চলছে (Available)' },
  { value: 'RESERVED', label: 'সংরক্ষিত (Reserved)' },
  { value: 'SOLD', label: 'সম্পূর্ণ বিক্রিত (Sold)' },
] as const;

export const FLAT_CONSTRUCTION_OPTIONS = [
  { value: 'READY', label: 'প্রস্তুত (Ready)' },
  { value: 'UNDER_CONSTRUCTION', label: 'নির্মাণাধীন (Under construction)' },
  { value: 'UPCOMING', label: 'আসন্ন (Upcoming)' },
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

export const flatFormSchema = z.object({
  name: requiredText('প্রকল্পের নাম লিখুন।', 120),
  title: requiredText('প্রকল্পের শিরোনাম লিখুন।', 160),
  slug: requiredText('স্লাগ লিখুন।', 160).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    error: 'সঠিক স্লাগ লিখুন (শুধুমাত্র ছোট হাতের ইংরেজি ও হাইফেন, যেমন: lake-view-flat)।',
  }),
  propertyType: z.enum(['RESIDENTIAL', 'COMMERCIAL', 'BOTH'], {
    error: 'প্রপার্টির ধরন নির্বাচন করুন।',
  }),
  address: requiredText('ঠিকানা লিখুন।', 500),
  district: requiredText('জেলা লিখুন।', 120),
  description: requiredText('বিস্তারিত বিবরণ লিখুন।', 20000),
  shortIntro: optionalText(150),
  buildingTotalFloors: z
    .number({ error: 'মোট তলার সংখ্যা লিখুন।' })
    .int({ error: 'মোট তলার সংখ্যা লিখুন।' })
    .min(1, { error: 'মোট তলার সংখ্যা লিখুন।' })
    .max(200, { error: 'সর্বোচ্চ ২০০ তলা পর্যন্ত গ্রহণযোগ্য।' }),
  pricePerSqft: requiredText('প্রতি বর্গফুটের মূল্য লিখুন।', 120),
  landmark: optionalText(500),
  facilities: facilityListSchema,
  specialOffer: optionalText(200),
  status: z.enum(['AVAILABLE', 'RESERVED', 'SOLD'], { error: 'স্ট্যাটাস নির্বাচন করুন।' }),
  constructionStatus: z.enum(['READY', 'UNDER_CONSTRUCTION', 'UPCOMING'], {
    error: 'নির্মাণের অবস্থা নির্বাচন করুন।',
  }),
  handoverDate: optionalText(120),
  driveLink: optionalUrl('সঠিক ড্রাইভ লিঙ্ক দিন।'),
  youtubeVideoUrl: optionalYoutubeUrlSchema,
  mapEmbedLink: optionalUrl('সঠিক গুগল ম্যাপ লিঙ্ক দিন।'),
  isFeatured: z.boolean(),
  published: z.boolean(),
  installmentFacility: optionalText(500),
  images: projectImageListSchema,
});

export type TFlatFormValues = z.infer<typeof flatFormSchema>;

export const FLAT_FORM_DEFAULTS = {
  name: '',
  title: '',
  slug: '',
  propertyType: 'RESIDENTIAL',
  address: '',
  district: '',
  description: '',
  shortIntro: '',
  buildingTotalFloors: 1,
  pricePerSqft: '',
  landmark: '',
  facilities: [],
  specialOffer: '',
  status: 'AVAILABLE',
  constructionStatus: 'UNDER_CONSTRUCTION',
  handoverDate: '',
  driveLink: '',
  youtubeVideoUrl: '',
  mapEmbedLink: '',
  isFeatured: false,
  published: false,
  installmentFacility: '',
  images: [],
} as const satisfies TFlatFormValues;

export type TFlatField = (typeof FLAT_FIELDS)[number];

export type TFlatFieldErrors = Partial<Record<TFlatField, string>>;

export type TFlatSaveResult =
  { ok: true } | { ok: false; message: string } | { ok: false; fieldErrors: TFlatFieldErrors };

function isFlatField(value: string): value is TFlatField {
  return FLAT_FIELDS.some((field) => field === value);
}

export function readFlatFieldErrors(error: z.ZodError): TFlatFieldErrors {
  const fieldErrors: TFlatFieldErrors = {};

  for (const issue of error.issues) {
    const field = issue.path[0];

    if (typeof field === 'string' && isFlatField(field) && !fieldErrors[field]) {
      fieldErrors[field] = issue.message;
    }
  }

  return fieldErrors;
}
