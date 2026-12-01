import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { ADMIN_SESSION_COOKIE, readSessionTokenUserId } from '@/lib/session-token';

const ADMIN_LOGIN_PATH = '/admin/login';

function isAdminLoginPath(pathname: string): boolean {
  return pathname === ADMIN_LOGIN_PATH || pathname.startsWith(`${ADMIN_LOGIN_PATH}/`);
}

/**
 * Optimistic admin guard: checks only the signed cookie (no database call),
 * so it stays fast. The real check (`readActiveAdmin`, which also verifies the
 * account is still active) still runs in the admin layout and server actions.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isAdminLoginPath(pathname)) {
    return NextResponse.next();
  }

  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const hasValidSession = token ? readSessionTokenUserId(token) !== null : false;

  if (hasValidSession) {
    return NextResponse.next();
  }

  const response = NextResponse.redirect(new URL(ADMIN_LOGIN_PATH, request.url));

  // Drop an expired or tampered cookie so the browser stops sending it.
  if (token) {
    response.cookies.delete(ADMIN_SESSION_COOKIE);
  }

  return response;
}

export const config = {
  // `:path*` matches zero or more segments, so this covers `/admin` too.
  matcher: ['/admin/:path*'],
};
