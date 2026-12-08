import type {
  THomeServiceContent,
  THomeServiceKind,
} from '@/features/home-services/types/home-service';

/** Display order of the home cards and the admin forms. */
export const HOME_SERVICE_KINDS = ['PLOT', 'FLAT'] as const satisfies readonly THomeServiceKind[];

/** Field limits, kept in step with the `home_services` table columns. */
export const HOME_SERVICE_LIMITS = {
  title: 60,
  description: 300,
  imageAlt: 200,
  ctaText: 30,
} as const;

/**
 * Every service photo must be 3:2, the same shape as the card frame, so nothing is ever cropped.
 * A small tolerance lets slightly-off exports (e.g. 1200 × 805) through.
 */
export const HOME_SERVICE_IMAGE_RATIO = {
  width: 3,
  height: 2,
  tolerance: 0.03,
} as const;

/** Fixed per kind (not editable), so the button can never point to a broken page. */
export const HOME_SERVICE_META = {
  PLOT: { href: '/plots', adminLabel: 'প্লট সেবা' },
  FLAT: { href: '/flats', adminLabel: 'ফ্ল্যাট সেবা' },
} as const satisfies Record<THomeServiceKind, { href: string; adminLabel: string }>;

/**
 * Same content the migration seeds. Used only if the database cannot be read,
 * so the home page never shows an empty services section.
 */
export const HOME_SERVICE_DEFAULTS = {
  PLOT: {
    title: 'প্লট বিক্রি',
    description:
      'আপনার প্রয়োজন অনুযায়ী নির্ভরযোগ্য এবং পরিপাটি প্লট বিক্রয়। ৪, ৫, ১০ বা ২০ শতাংশ—যে কোনো আকার সহজেই বেছে নিতে পারেন। নির্মাণের উপযোগী পরিবেশ ও সকল বৈধ কাগজপত্র সহ প্লট হস্তান্তর নিশ্চিত করা হয়।',
    imageUrl: '/images/landing-page/our-services/plot.png',
    imageAlt: 'ইটের দেয়াল দিয়ে ভাগ করা প্লটের মাঠ',
    ctaText: 'প্লট দেখুন',
  },
  FLAT: {
    title: 'ফ্ল্যাট বিক্রি',
    description:
      'আধুনিক ও সুন্দর ফ্ল্যাট, আবাসিক অথবা বাণিজ্যিক—সব প্রকার চাহিদার জন্য। নির্ধারিত বাজেটে, জনপ্রিয় লোকেশনে, সকল উন্নত সুবিধা ও নিরাপত্তা সহ দ্রুত ফ্ল্যাট হস্তান্তর।',
    imageUrl: '/images/landing-page/our-services/flat.jpg',
    imageAlt: 'বহুতল ফ্ল্যাট ভবন',
    ctaText: 'ফ্ল্যাট দেখুন',
  },
} as const satisfies Record<THomeServiceKind, THomeServiceContent>;

/** The seeded images live in /public; admin uploads go to Cloudinary. Both are valid. */
export const HOME_SERVICE_DEFAULT_IMAGE_URLS: readonly string[] = HOME_SERVICE_KINDS.map(
  (kind) => HOME_SERVICE_DEFAULTS[kind].imageUrl
);
