import { Hono } from 'hono';
import { Google, generateState, generateCodeVerifier, OAuth2RequestError } from 'arctic';
import { deleteCookie, getCookie, setCookie } from 'hono/cookie';
import { randomUUID } from 'node:crypto';

import { env, googleConfigured } from '../lib/env';
import {
  findDeletedUserByEmail,
  findDeletedUserByGoogleId,
  findUserByEmail,
  findUserById,
  findUserByGoogleId,
  insertUser,
  linkGoogleId,
  restoreUser,
  verifyEmailAndLinkGoogle,
} from '../lib/db';
import { issueSession, readSession } from '../lib/session';

const google = googleConfigured
  ? new Google(
      env.GOOGLE_CLIENT_ID as string,
      env.GOOGLE_CLIENT_SECRET as string,
      `${env.BACKEND_URL}/auth/google/callback`,
    )
  : null;

const tempCookieOpts = {
  httpOnly: true,
  sameSite: 'Lax' as const,
  secure: env.NODE_ENV === 'production',
  path: '/',
  maxAge: 600,
};

export const oauth = new Hono();

oauth.get('/google', (c) => {
  if (!google) {
    return c.redirect(`${env.FRONTEND_URL}/login?error=oauth_not_configured`);
  }
  const state = generateState();
  const verifier = generateCodeVerifier();
  setCookie(c, 'g_state', state, tempCookieOpts);
  setCookie(c, 'g_verifier', verifier, tempCookieOpts);
  setCookie(c, 'g_intent', 'login', tempCookieOpts);
  const url = google.createAuthorizationURL(state, verifier, [
    'openid',
    'email',
    'profile',
  ]);
  return c.redirect(url.toString());
});

oauth.get('/google/verify', async (c) => {
  if (!google) {
    return c.redirect(`${env.FRONTEND_URL}/account?error=oauth_not_configured`);
  }
  const userId = await readSession(c);
  if (!userId) {
    return c.redirect(`${env.FRONTEND_URL}/login`);
  }
  const state = generateState();
  const verifier = generateCodeVerifier();
  setCookie(c, 'g_state', state, tempCookieOpts);
  setCookie(c, 'g_verifier', verifier, tempCookieOpts);
  setCookie(c, 'g_intent', 'verify', tempCookieOpts);
  const url = google.createAuthorizationURL(state, verifier, [
    'openid',
    'email',
    'profile',
  ]);
  return c.redirect(url.toString());
});

oauth.get('/google/callback', async (c) => {
  if (!google) {
    return c.redirect(`${env.FRONTEND_URL}/login?error=oauth_not_configured`);
  }

  const code = c.req.query('code');
  const state = c.req.query('state');
  const expectedState = getCookie(c, 'g_state');
  const verifier = getCookie(c, 'g_verifier');
  const intent = getCookie(c, 'g_intent') === 'verify' ? 'verify' : 'login';

  deleteCookie(c, 'g_state', { path: '/' });
  deleteCookie(c, 'g_verifier', { path: '/' });
  deleteCookie(c, 'g_intent', { path: '/' });

  const failRedirect = intent === 'verify'
    ? `${env.FRONTEND_URL}/account?error=verify_oauth`
    : `${env.FRONTEND_URL}/login?error=oauth`;

  if (!code || !state || !expectedState || !verifier || state !== expectedState) {
    return c.redirect(failRedirect);
  }

  try {
    const tokens = await google.validateAuthorizationCode(code, verifier);
    const res = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
      headers: { Authorization: `Bearer ${tokens.accessToken()}` },
    });
    if (!res.ok) throw new Error('userinfo_failed');
    const profile = (await res.json()) as {
      sub: string;
      email?: string;
      email_verified?: boolean;
      name?: string;
    };

    if (!profile.email) {
      return c.redirect(
        intent === 'verify'
          ? `${env.FRONTEND_URL}/account?error=verify_no_email`
          : `${env.FRONTEND_URL}/login?error=oauth_no_email`,
      );
    }

    const googleId = profile.sub;
    const email = profile.email.toLowerCase().trim();
    const name = profile.name ?? null;

    if (intent === 'verify') {
      const userId = await readSession(c);
      if (!userId) {
        return c.redirect(`${env.FRONTEND_URL}/login`);
      }
      const user = findUserById.get(userId);
      if (!user) {
        return c.redirect(`${env.FRONTEND_URL}/login`);
      }
      if (profile.email_verified === false) {
        return c.redirect(`${env.FRONTEND_URL}/account?error=verify_google_unverified`);
      }
      if (user.email.toLowerCase() !== email) {
        return c.redirect(`${env.FRONTEND_URL}/account?error=verify_email_mismatch`);
      }
      const owner = findUserByGoogleId.get(googleId);
      if (owner && owner.id !== user.id) {
        return c.redirect(`${env.FRONTEND_URL}/account?error=verify_google_in_use`);
      }
      verifyEmailAndLinkGoogle.run(googleId, Date.now(), user.id);
      return c.redirect(`${env.FRONTEND_URL}/account?verified=1`);
    }

    const byGoogleId = findUserByGoogleId.get(googleId);
    if (byGoogleId) {
      await issueSession(c, byGoogleId.id);
      return c.redirect(env.FRONTEND_URL);
    }
    
    const byDeletedGoogleId = findDeletedUserByGoogleId.get(googleId);
    if (byDeletedGoogleId) {
      restoreUser.run(Date.now(),byDeletedGoogleId.id);
      await issueSession(c, byDeletedGoogleId.id);
      return c.redirect(env.FRONTEND_URL);
    }

    const byEmail = findUserByEmail.get(email);
    if (byEmail) {
      if (byEmail.email_verified === 1) {
        linkGoogleId.run(googleId, Date.now(), byEmail.id);
        await issueSession(c, byEmail.id);
        return c.redirect(env.FRONTEND_URL);
      }
      // Existing password account with the same email but unverified — don't auto-link.
      return c.redirect(`${env.FRONTEND_URL}/login?error=email_in_use`);
    }

    const byDeletedEmail = findDeletedUserByEmail.get(email);
    if (byDeletedEmail) {
      if (byDeletedEmail.email_verified === 1) {
        restoreUser.run(Date.now(),byDeletedEmail.id)
        linkGoogleId.run(googleId, Date.now(), byDeletedEmail.id);
        await issueSession(c, byDeletedEmail.id);
        return c.redirect(env.FRONTEND_URL);
      }
      // Existing password account with the same email but unverified — don't auto-link.
      return c.redirect(`${env.FRONTEND_URL}/login?error=email_in_use`);
    }
    const id = randomUUID();
    const now = Date.now();
    insertUser.run(id, email, null, googleId, name, 1, now, now);
    await issueSession(c, id);
    return c.redirect(env.FRONTEND_URL);
  } catch (err) {
    if (!(err instanceof OAuth2RequestError)) {
      console.error('oauth callback error:', err);
    }
    return c.redirect(failRedirect);
  }
});
