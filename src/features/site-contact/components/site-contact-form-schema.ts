import { z } from 'zod';

const SITE_CONTACT_FIELDS = ['primaryPhone', 'secondaryPhone', 'whatsapp', 'email'] as const;

// International format (E.164) so tel: and wa.me links work everywhere.
const INTERNATIONAL_PHONE_PATTERN = /^\+[1-9]\d{7,14}$/;

function requiredPhone(emptyMessage: string) {
  return z.string().trim().min(1, { error: emptyMessage }).regex(INTERNATIONAL_PHONE_PATTERN, {
    error: 'আন্তর্জাতিক ফরম্যাটে দিন, যেমন +8801837777777।',
  });
}

export const siteContactFormSchema = z.object({
  primaryPhone: requiredPhone('প্রধান ফোন নম্বর দিন।'),
  secondaryPhone: requiredPhone('বিকল্প ফোন নম্বর দিন।'),
  whatsapp: requiredPhone('হোয়াটসঅ্যাপ নম্বর দিন।'),
  email: z
    .string()
    .trim()
    .min(1, { error: 'ইমেইল ঠিকানা দিন।' })
    .max(254, { error: 'সঠিক ইমেইল ঠিকানা দিন।' })
    .email({ error: 'সঠিক ইমেইল ঠিকানা দিন।' }),
});

export type TSiteContactFormValues = z.infer<typeof siteContactFormSchema>;

export type TSiteContactField = (typeof SITE_CONTACT_FIELDS)[number];

export type TSiteContactFieldErrors = Partial<Record<TSiteContactField, string>>;

export type TSiteContactSaveResult =
  | { ok: true }
  | { ok: false; message: string }
  | { ok: false; fieldErrors: TSiteContactFieldErrors };

function isSiteContactField(value: string): value is TSiteContactField {
  return SITE_CONTACT_FIELDS.some((field) => field === value);
}

export function readSiteContactFieldErrors(error: z.ZodError): TSiteContactFieldErrors {
  const fieldErrors: TSiteContactFieldErrors = {};

  for (const issue of error.issues) {
    const field = issue.path[0];

    if (typeof field === 'string' && isSiteContactField(field) && !fieldErrors[field]) {
      fieldErrors[field] = issue.message;
    }
  }

  return fieldErrors;
}
