import Database from 'better-sqlite3';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { env } from './env';

const dbPath = resolve(env.DB_PATH);
mkdirSync(dirname(dbPath), { recursive: true });

export const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL,
    password_hash TEXT,
    google_id TEXT,
    name TEXT,
    email_verified INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL,
    deleted_at INTEGER
  );
  CREATE UNIQUE INDEX IF NOT EXISTS idx_users_google_id_active ON users(google_id) WHERE deleted_at IS NULL;
  CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email_active ON users(email) WHERE deleted_at IS NULL;
`);

export type UserRow = {
  id: string;
  email: string;
  password_hash: string | null;
  google_id: string | null;
  name: string | null;
  email_verified: number;
  created_at: number;
  updated_at: number;
  deleted_at: number | null;
};

export type PublicUser = {
  id: string;
  email: string;
  name: string | null;
  email_verified: boolean;
  has_google: boolean;
};

export function toPublicUser(u: UserRow): PublicUser {
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    email_verified: u.email_verified === 1,
    has_google: u.google_id !== null,
  };
}

export const findUserByEmail = db.prepare<[string], UserRow>(
  'SELECT * FROM users WHERE email = ? AND deleted_at IS NULL',
);
export const findUserById = db.prepare<[string], UserRow>(
  'SELECT * FROM users WHERE id = ? AND deleted_at IS NULL',
);
export const findUserByGoogleId = db.prepare<[string], UserRow>(
  'SELECT * FROM users WHERE google_id = ? AND deleted_at IS NULL',
);

export const findDeletedUserByEmail = db.prepare<[string], UserRow>(
  'SELECT * FROM users WHERE email = ? AND deleted_at IS NOT NULL',
);
export const findDeletedUserById = db.prepare<[string], UserRow>(
  'SELECT * FROM users WHERE id = ? AND deleted_at IS NOT NULL',
);
export const findDeletedUserByGoogleId = db.prepare<[string], UserRow>(
  'SELECT * FROM users WHERE google_id = ? AND deleted_at IS NOT NULL',
);

export const insertUser = db.prepare<
  [string, string, string | null, string | null, string | null, number, number, number]
>(
  `INSERT INTO users
     (id, email, password_hash, google_id, name, email_verified, created_at, updated_at, deleted_at)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL)`,
);

export const linkGoogleId = db.prepare<[string, number, string]>(
  'UPDATE users SET google_id = ?, updated_at = ? WHERE id = ?',
);

export const verifyEmailAndLinkGoogle = db.prepare<[string, number, string]>(
  'UPDATE users SET google_id = ?, email_verified = 1, updated_at = ? WHERE id = ?',
);

export const deleteUser = db.prepare(
  `UPDATE users SET deleted_at = ?, updated_at = ? WHERE id = ?`
);

export const restoreUser = db.prepare(
  `UPDATE users SET deleted_at = NULL, updated_at = ? WHERE id = ?`
)

export const purgeExpiredUsers = db.prepare(
  `DELETE FROM users WHERE deleted_at IS NOT NULL AND deleted_at < ?`
)