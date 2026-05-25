import type { Context, Next } from 'hono';
import { env } from '../lib/env';

const ALLOWED = new Set([env.FRONTEND_URL]);

export async function originCheck(c: Context, next: Next) {
  const method = c.req.method;
  if (method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS') {
    const origin = c.req.header('origin');
    if (!origin || !ALLOWED.has(origin)) {
      return c.json({ error: 'forbidden' }, 403);
    }
  }
  await next();
}
