import { redirect } from 'next/navigation';
import { deleteSession } from '@/lib/session';

/** Where the app goes when the API rejects the token (401): clears the cookie and explains on the login page. */
export async function GET() {
  await deleteSession();
  redirect('/login?expired=1');
}
