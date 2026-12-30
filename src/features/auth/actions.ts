'use server';

import { createHash, timingSafeEqual } from 'node:crypto';
import { redirect } from 'next/navigation';
import { env } from '@/lib/env';
import { createSession, deleteSession } from '@/lib/session';
import { createLoginSchema, type LoginValues } from './schema';

/** A key of the `Login` texts, so the message follows the language. */
export type LoginState = { error: 'invalidCredentials' | 'loginFailed' | null };

const sha256 = (value: string) => createHash('sha256').update(value).digest();

/** Compares in constant time, so response times don't hint at the right value. */
const isSame = (a: string, b: string) => timingSafeEqual(sha256(a), sha256(b));

/** Checks the account set in LOGIN_USERNAME and LOGIN_PASSWORD. No API is called. */
function isValidLogin({ username, password }: LoginValues): boolean {
  const { LOGIN_USERNAME, LOGIN_PASSWORD } = env();
  const usernameMatches = isSame(username, LOGIN_USERNAME);
  const passwordMatches = isSame(password, LOGIN_PASSWORD);
  return usernameMatches && passwordMatches;
}

export async function login(_state: LoginState, formData: FormData): Promise<LoginState> {
  const credentials = createLoginSchema().safeParse(Object.fromEntries(formData));
  if (!credentials.success || !isValidLogin(credentials.data)) return { error: 'invalidCredentials' };

  console.log('[login] user logged in', { username: credentials.data.username });
  await createSession({ user: { username: credentials.data.username } });
  redirect('/dashboard');
}

export async function logout(): Promise<void> {
  await deleteSession();
  redirect('/login');
}
