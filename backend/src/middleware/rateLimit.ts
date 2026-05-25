import { rateLimiter } from 'hono-rate-limiter';
import { getConnInfo } from '@hono/node-server/conninfo';
import type { Context } from 'hono';

function keyFor(c: Context): string {
  const fwd = c.req.header('x-forwarded-for');
  if (fwd) return fwd.split(',')[0]!.trim();
  try {
    return getConnInfo(c).remote.address ?? 'unknown';
  } catch {
    return 'unknown';
  }
}

export const loginRateLimit = rateLimiter({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-6',
  keyGenerator: keyFor,
  message: { error: 'too_many_attempts' },
});

export const registerRateLimit = rateLimiter({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-6',
  keyGenerator: keyFor,
  message: { error: 'too_many_attempts' },
});
