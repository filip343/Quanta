import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { randomUUID } from 'node:crypto';

import {
  findUserByEmail,
  findUserById,
  insertUser,
  deleteUser,
  toPublicUser,
  findDeletedUserByEmail,
  restoreUser,
} from '../lib/db';
import { getDummyHash, hashPassword, verifyPassword } from '../lib/password';
import { clearSession, issueSession, readSession } from '../lib/session';
import { loginRateLimit, registerRateLimit } from '../middleware/rateLimit';

const registerSchema = z.object({
  email: z.string().email().max(255),
  password: z.string().min(8).max(128),
  name: z.string().trim().min(1).max(80).optional(),
});

const loginSchema = z.object({
  email: z.string().email().max(255),
  password: z.string().min(1).max(128),
});

export const auth = new Hono();

auth.post(
  '/register',
  registerRateLimit,
  zValidator('json', registerSchema),
  async (c) => {
    const { email, password, name } = c.req.valid('json');
    const normalized = email.toLowerCase().trim();

    if (findUserByEmail.get(normalized) || findDeletedUserByEmail.get(normalized)) {
      return c.json({ error: 'email_taken' }, 409);
    }

    const id = randomUUID();
    const hash = await hashPassword(password);
    const now = Date.now();
    insertUser.run(id, normalized, hash, null, name ?? null, 0, now, now);

    await issueSession(c, id);

    return c.json({
      user: toPublicUser({
        id,
        email: normalized,
        password_hash: hash,
        google_id: null,
        name: name ?? null,
        email_verified: 0,
        created_at: now,
        updated_at: now,
        deleted_at: null
      }),
    });
  },
);

auth.post(
  '/login',
  loginRateLimit,
  zValidator('json', loginSchema),
  async (c) => {
    const { email, password } = c.req.valid('json');
    const normalized = email.toLowerCase().trim();

    const user = findUserByEmail.get(normalized);
    let valid = false;

    if(!user){

      const deleted_user = findDeletedUserByEmail.get(normalized);

      if(!deleted_user){
        await verifyPassword(await getDummyHash(), password);
        return c.json({ error: 'invalid_credentials' }, 401);
      }

      if (deleted_user.password_hash){
        valid = await verifyPassword(deleted_user.password_hash,password);
      }else {
        await verifyPassword(await getDummyHash(), password);
      }
      if(!valid) {
        return c.json({ error: 'invalid_credentials' }, 401);
      }
      restoreUser.run(Date.now(),deleted_user.id)

      await issueSession(c, deleted_user.id);
    
      return c.json({ user: toPublicUser(deleted_user) });
    }

    if (user.password_hash) {
      valid = await verifyPassword(user.password_hash, password);
    } else {
      // Burn the same time even if the user doesn't exist or only has an OAuth account.
      await verifyPassword(await getDummyHash(), password);
    }

    if (!valid) {
      return c.json({ error: 'invalid_credentials' }, 401);
    }

    await issueSession(c, user.id);
    return c.json({ user: toPublicUser(user) });
  },
);

auth.post('/logout', (c) => {
  clearSession(c);
  return c.json({ ok: true });
});

auth.get('/me', async (c) => {
  const userId = await readSession(c);
  if (!userId) return c.json({ user: null });
  const user = findUserById.get(userId);
  return c.json({ user: user ? toPublicUser(user) : null });
});

auth.post('/me/delete',
  loginRateLimit,
  async (c)=>{
    const userId = await readSession(c);
    if (!userId) return c.json({ error: 'unathenticated' }, 401);

    const user = findUserById.get(userId);
    if (!user) return c.json({ error: 'invalid_credentials' }, 401);
    const now = Date.now()
    deleteUser.run(now,now,user.id);
    clearSession(c);
    return c.json({ ok: true });
})