import type { NextConfig } from 'next';
import { version } from './package.json';

// <major>.<minor> from package.json + the CI build number (Jenkins BUILD_NUMBER / Azure Build.BuildId).
const [major, minor] = version.split('.');
const buildNumber = process.env.BUILD_NUMBER || process.env.BUILD_BUILDID || '0';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'" },
];

const nextConfig: NextConfig = {
  // Prerenders a static shell for every page and streams the parts that need the request (Partial Prerendering).
  cacheComponents: true,
  // Links prefetch that shared shell once, instead of every page in full.
  partialPrefetching: true,
  // Opt-in: only components marked "use memo" are compiled. The shared form fields rely on react-hook-form's mutable
  // formState, which automatic memoisation can leave stale.
  reactCompiler: { compilationMode: 'annotation' },
  typedRoutes: true,
  poweredByHeader: false,
  // Fixed here, so a lockfile in a parent folder is never mistaken for the project root.
  turbopack: { root: __dirname },
  outputFileTracingRoot: __dirname,
  env: { NEXT_PUBLIC_APP_VERSION: `${major}.${minor}.${buildNumber}` },
  headers: async () => [{ source: '/:path*', headers: securityHeaders }],
  redirects: async () => [{ source: '/', destination: '/dashboard', permanent: false }],
};

export default nextConfig;
