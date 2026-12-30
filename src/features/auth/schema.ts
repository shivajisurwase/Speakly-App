// The small build: this schema is sent to the browser.
import * as z from 'zod/mini';

type LoginMessages = Record<'usernameRequired' | 'passwordRequired', string>;

/** Checked in the browser for quick feedback and again in the Server Action. */
export const createLoginSchema = (messages?: LoginMessages) =>
  z.object({
    username: z.string().check(z.minLength(1, messages?.usernameRequired)),
    password: z.string().check(z.minLength(1, messages?.passwordRequired)),
  });

export type LoginValues = z.infer<ReturnType<typeof createLoginSchema>>;
