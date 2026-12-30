'use client';

import './globals.css';

/** Replaces the whole page when the root layout itself fails, so it can't rely on the providers or translations. */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
        <title>Speakly</title>
        <h1 className="text-heading-2">Something went wrong</h1>
        <button
          type="button"
          onClick={() => retry()}
          className="h-control-md rounded-sm bg-primary px-4 text-label text-primary-foreground"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
