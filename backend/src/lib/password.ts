import argon2 from 'argon2';
import { randomBytes } from 'node:crypto';

const OPTS = { type: argon2.argon2id } as const;

export function hashPassword(password: string): Promise<string> {
  return argon2.hash(password, OPTS);
}

export async function verifyPassword(hash: string, password: string): Promise<boolean> {
  try {
    return await argon2.verify(hash, password);
  } catch {
    return false;
  }
}

let dummyHashPromise: Promise<string> | null = null;

// A valid argon2id hash of a random string, computed once at first use.
// Used by /login when the email doesn't exist so total response time matches
// the "wrong password" path and doesn't leak account existence.
export function getDummyHash(): Promise<string> {
  if (!dummyHashPromise) {
    dummyHashPromise = argon2.hash(randomBytes(32).toString('hex'), OPTS);
  }
  return dummyHashPromise;
}
