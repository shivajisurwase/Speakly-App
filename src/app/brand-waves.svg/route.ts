import { wavesSvg } from '@/features/auth/components/brand-waves-art';

/** The lines behind the login form, drawn once at build time and cached by the browser. */
export function GET() {
  return new Response(wavesSvg(), {
    headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=86400' },
  });
}
