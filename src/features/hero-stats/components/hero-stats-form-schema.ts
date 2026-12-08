import { z } from 'zod';
import { HERO_STATS_DEFAULTS } from '@/features/hero-stats/constants';

const HERO_STATS_FIELDS = ['plotsSold', 'happyClients', 'propertiesListed'] as const;

function requiredStat(emptyMessage: string) {
  return z
    .string()
    .trim()
    .min(1, { error: emptyMessage })
    .max(20, { error: 'সর্বোচ্চ ২০টি অক্ষর ব্যবহার করুন।' });
}

export const heroStatsFormSchema = z.object({
  plotsSold: requiredStat('বিক্রিত প্লটের সংখ্যা দিন।'),
  happyClients: requiredStat('সন্তুষ্ট গ্রাহকের সংখ্যা দিন।'),
  propertiesListed: requiredStat('তালিকাভুক্ত সম্পত্তির সংখ্যা দিন।'),
});

export type THeroStatsFormValues = z.infer<typeof heroStatsFormSchema>;

export const HERO_STATS_FORM_DEFAULTS = {
  plotsSold: HERO_STATS_DEFAULTS.plotsSold,
  happyClients: HERO_STATS_DEFAULTS.happyClients,
  propertiesListed: HERO_STATS_DEFAULTS.propertiesListed,
} as const satisfies THeroStatsFormValues;

export type THeroStatsField = (typeof HERO_STATS_FIELDS)[number];

export type THeroStatsFieldErrors = Partial<Record<THeroStatsField, string>>;

export type THeroStatsSaveResult =
  { ok: true } | { ok: false; message: string } | { ok: false; fieldErrors: THeroStatsFieldErrors };

function isHeroStatsField(value: string): value is THeroStatsField {
  return HERO_STATS_FIELDS.some((field) => field === value);
}

export function readHeroStatsFieldErrors(error: z.ZodError): THeroStatsFieldErrors {
  const fieldErrors: THeroStatsFieldErrors = {};

  for (const issue of error.issues) {
    const field = issue.path[0];

    if (typeof field === 'string' && isHeroStatsField(field) && !fieldErrors[field]) {
      fieldErrors[field] = issue.message;
    }
  }

  return fieldErrors;
}
