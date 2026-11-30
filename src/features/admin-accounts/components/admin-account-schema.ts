import { z } from 'zod';

export const createAdminSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { error: 'নাম লিখুন।' })
    .max(80, { error: 'নাম সর্বোচ্চ ৮০ অক্ষরের হতে পারে।' }),
  email: z
    .string()
    .trim()
    .min(1, { error: 'ইমেইল ঠিকানা দিন।' })
    .max(254, { error: 'সঠিক ইমেইল ঠিকানা দিন।' })
    .email({ error: 'সঠিক ইমেইল ঠিকানা দিন।' })
    .toLowerCase(),
  password: z
    .string()
    .min(8, { error: 'পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।' })
    .max(72, { error: 'পাসওয়ার্ড সর্বোচ্চ ৭২ অক্ষরের হতে পারে।' }),
});

export type TCreateAdminValues = z.infer<typeof createAdminSchema>;

export const CREATE_ADMIN_DEFAULT_VALUES = {
  name: '',
  email: '',
  password: '',
} as const satisfies TCreateAdminValues;

export const updateAdminStatusSchema = z.object({
  userId: z.string().min(1),
  isActive: z.boolean(),
});

export const deleteAdminSchema = z.object({
  userId: z.string().min(1),
});
