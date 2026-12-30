import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Teaches class merging the brand's names from tailwind.config.mjs. Without this it reads text-label as a colour and
// drops it next to text-ink, and h-control-md would not give way to a caller's h-8.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      spacing: ["control-sm", "control-md", "control-lg", "icon-sm", "icon-md", "icon-lg"],
      borderRadius: ["pill"],
      opacity: ["disabled"],
    },
    classGroups: {
      "font-size": [
        {
          text: [
            "display-xl", "display-lg", "display-md", "amount", "heading-1", "heading-2", "heading-3",
            "body-lg", "body", "body-sm", "label-lg", "label", "caption", "overline", "code",
          ],
        },
      ],
      shadow: [{ shadow: ["focus"] }],
      z: [{ z: ["dropdown", "overlay", "toast"] }],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const EMAIL_RE = /[^\s/@]+@[^\s/@]+\.[^\s/@]+/g
const maskEmails = (text: string) => text.replace(EMAIL_RE, "<email>")
const text = (value: unknown) => (typeof value === "string" && value.trim() ? maskEmails(value.trim()) : undefined)

/**
 * Logs a failed API call without leaking data. Never pass an error to console.* yourself: an AxiosError carries the
 * request body (passwords, emails) in `config.data` and the bearer token in `config.headers`. Only the method, the URL
 * path (query string dropped), the status and the message are logged, with emails masked.
 */
export function logApiError(title: string, error: unknown): void {
  const e = (typeof error === "object" && error !== null ? error : {}) as Record<string, unknown>
  // AxiosError, recognised by shape so this module doesn't import axios.
  const config = (e.isAxiosError === true ? e.config : undefined) as Record<string, unknown> | undefined
  const response = (e.isAxiosError === true ? e.response : undefined) as Record<string, unknown> | undefined
  // Drop the query string and hash before masking: they can hold personal data, and a match across `?` would hide the path.
  const path = typeof config?.url === "string" ? config.url.split(/[?#]/)[0] : undefined
  const details = {
    method: text(config?.method)?.toUpperCase(),
    url: text(path),
    status: typeof response?.status === "number" ? response.status : typeof e.status === "number" ? e.status : undefined,
    code: text(e.code),
    // Error, plain { message } / ProblemDetails { title, detail } bodies, or a string.
    message: text(error) ?? text(e.message) ?? text(e.detail) ?? text(e.title),
  }
  const safe = Object.fromEntries(Object.entries(details).filter(([, v]) => v !== undefined))
  console.warn(title, safe)
}
