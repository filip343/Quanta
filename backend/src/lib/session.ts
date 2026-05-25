import { SignJWT, jwtVerify } from 'jose';
import { deleteCookie, getCookie, setCookie } from 'hono/cookie';
import type { Context } from 'hono';
import { env } from './env';

const secret = new TextEncoder().encode(env.SESSION_SECRET);

// __Host- prefix gives strongest cookie integrity guarantees but requires Secure + Path=/ + no Domain.
// In dev we run http://localhost so we cannot set Secure cleanly — use the un-prefixed name.
const COOKIE_NAME = env.NODE_ENV === 'production' ? '__Host-session' : 'session';
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export async function issueSession(c: Context, userId: string): Promise<void> {
  const jwt = await new SignJWT({ sub: userId })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(secret);

  setCookie(c, COOKIE_NAME, jwt, {
    httpOnly: true,
    sameSite: 'Lax',
    secure: env.NODE_ENV === 'production',
    path: '/',
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function readSession(c: Context): Promise<string | null> {
  const token = getCookie(c, COOKIE_NAME);
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret);
    return typeof payload.sub === 'string' ? payload.sub : null;
  } catch {
    return null;
  }
}

export function clearSession(c: Context): void {
  deleteCookie(c, COOKIE_NAME, { path: '/' });
}
