import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { cors } from 'hono/cors';

import { env } from './lib/env';
import { originCheck } from './middleware/originCheck';
import { auth } from './routes/auth';
import { oauth } from './routes/oauth';
import { purgeExpiredUsers } from './lib/db';

const app = new Hono();

app.use(
  '*',
  cors({
    origin: env.FRONTEND_URL,
    credentials: true,
    allowMethods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Content-Type'],
  }),
);

app.use('/auth/*', originCheck);

app.route('/auth', auth);
app.route('/auth', oauth);

app.get('/health', (c) => c.text('ok'));

serve({ fetch: app.fetch, port: env.PORT }, (info) => {
  console.log(`backend listening on http://localhost:${info.port}`);
});

const GRACE_MS = 30 * 24 * 60 * 60 * 1000;
const sweep = () => purgeExpiredUsers.run(Date.now() - GRACE_MS);
sweep();
setInterval(sweep, 60 * 60 * 1000).unref();