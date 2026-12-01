import 'server-only';

import { cookies } from 'next/headers';
import { env } from '@/config/env';
import type { UserRole } from '@/generated/prisma/client';
import { prisma } from '@/lib/prisma';
import {
  ADMIN_SESSION_COOKIE,
  SESSION_MAX_AGE_SECONDS,
  createSessionToken,
  readSessionTokenUserId,
} from '@/lib/session-token';

export type TActiveAdmin = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

export async function createAdminSession(userId: string): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.set(ADMIN_SESSION_COOKIE, createSessionToken(userId), {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function readAdminSessionUserId(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

  if (!token) {
    return null;
  }

  return readSessionTokenUserId(token);
}

export async function clearAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
}

export async function readActiveAdmin(): Promise<TActiveAdmin | null> {
  const userId = await readAdminSessionUserId();

  if (!userId) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, email: true, role: true, isActive: true },
  });

  if (!user || !user.isActive) {
    return null;
  }

  return { id: user.id, name: user.name, email: user.email, role: user.role };
}
