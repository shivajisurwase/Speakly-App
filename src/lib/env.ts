import 'server-only';
import { z } from 'zod';

const envSchema = z.object({
  SESSION_SECRET: z.string().min(32),
  /** The account that can sign in; see src/features/auth/actions.ts. */
  LOGIN_USERNAME: z.string().min(1),
  LOGIN_PASSWORD: z.string().min(1),
});

let cached: z.infer<typeof envSchema> | undefined;

/** Server-only settings. Read on first use, so `next build` doesn't need them. */
export function env() {
  if (cached) return cached;
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    // Names only: the values may be secrets.
    const names = [...new Set(parsed.error.issues.map((issue) => issue.path.join('.')))].join(', ');
    throw new Error(`Missing or invalid environment variables: ${names}. See .env.example.`);
  }
  cached = parsed.data;
  return cached;
}
