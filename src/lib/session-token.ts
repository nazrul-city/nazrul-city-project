import 'server-only';

import { createHmac, timingSafeEqual } from 'node:crypto';
import { z } from 'zod';
import { env } from '@/config/env';

/**
 * Pure helpers for the signed admin session token.
 * Kept free of `next/headers` and Prisma so both `src/lib/auth.ts`
 * and `src/proxy.ts` can share one implementation.
 */

export const ADMIN_SESSION_COOKIE = 'admin_session';
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

const sessionPayloadSchema = z.object({
  userId: z.string().min(1),
  exp: z.number().int(),
});

function sign(payload: string): string {
  return createHmac('sha256', env.AUTH_SECRET).update(payload).digest('base64url');
}

function signaturesMatch(actual: string, expected: string): boolean {
  const actualBytes = Buffer.from(actual);
  const expectedBytes = Buffer.from(expected);

  if (actualBytes.length !== expectedBytes.length) {
    return false;
  }

  return timingSafeEqual(actualBytes, expectedBytes);
}

export function createSessionToken(userId: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      userId,
      exp: Date.now() + SESSION_MAX_AGE_SECONDS * 1000,
    })
  ).toString('base64url');

  return `${payload}.${sign(payload)}`;
}

/** Returns the user id when the token is correctly signed and not expired. */
export function readSessionTokenUserId(token: string): string | null {
  const separatorIndex = token.indexOf('.');

  if (separatorIndex <= 0) {
    return null;
  }

  const payload = token.slice(0, separatorIndex);
  const signature = token.slice(separatorIndex + 1);

  if (!payload || !signature || !signaturesMatch(signature, sign(payload))) {
    return null;
  }

  let parsed: unknown;

  try {
    parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
  } catch (error) {
    if (error instanceof SyntaxError) {
      return null;
    }

    throw error;
  }

  const result = sessionPayloadSchema.safeParse(parsed);

  if (!result.success || result.data.exp <= Date.now()) {
    return null;
  }

  return result.data.userId;
}
