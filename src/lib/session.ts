import 'server-only';
import { createHash } from 'node:crypto';
import { EncryptJWT, jwtDecrypt } from 'jose';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { env } from '@/lib/env';
import type { AuthUser } from '@/types/auth';

export const SESSION_COOKIE = 'session';
/** How long a sign-in lasts. */
const LIFETIME_S = 8 * 60 * 60;

export type Session = { user: AuthUser };

const key = () => createHash('sha256').update(env().SESSION_SECRET).digest();

export async function decryptSession(value: string | undefined): Promise<Session | null> {
  if (!value) return null;
  try {
    const { payload } = await jwtDecrypt<Session>(value, key());
    return { user: payload.user };
  } catch {
    // Expired, tampered with, or encrypted with an older SESSION_SECRET.
    return null;
  }
}

/** Keeps the signed-in user in an encrypted, httpOnly cookie, so scripts in the page can't read or forge it. */
export async function createSession(session: Session): Promise<void> {
  const expires = Math.floor(Date.now() / 1000) + LIFETIME_S;
  const value = await new EncryptJWT(session)
    .setProtectedHeader({ alg: 'dir', enc: 'A256GCM' })
    .setIssuedAt()
    .setExpirationTime(expires)
    .encrypt(key());

  (await cookies()).set(SESSION_COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: new Date(expires * 1000),
  });
}

export async function deleteSession(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}

/** The current session or null. Read once per request, however many components ask for it. */
export const getSession = cache(async () => decryptSession((await cookies()).get(SESSION_COOKIE)?.value));

/** The current session; sends signed-out visitors to the login page. */
export async function verifySession(): Promise<Session> {
  return (await getSession()) ?? redirect('/login');
}
