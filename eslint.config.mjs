import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import noRawErrorLog from './eslint-rules/no-raw-error-log.mjs';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
  {
    files: ['**/*.{ts,tsx}'],
    plugins: { local: { rules: { 'no-raw-error-log': noRawErrorLog } } },
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      // Errors from API calls can carry tokens and request bodies; log them via logApiError.
      'local/no-raw-error-log': 'error',
    },
  },
  {
    // Shared components that work as they are, but predate these two rules.
    files: ['src/components/{common,form,reui,ui}/**', 'src/hooks/use-animate.ts'],
    rules: {
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/refs': 'warn',
    },
  },
]);
