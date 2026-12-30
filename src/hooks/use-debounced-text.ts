'use client';

import { startTransition, useCallback, useEffect, useState } from 'react';

/**
 * For search fields: `text` is what the field shows, at once. `settled` is what to search for: it follows when typing
 * pauses, and its render never holds up the next key or click. `setText(value, true)` and clearing don't wait.
 */
export function useDebouncedText(delay = 250) {
  const [text, setShown] = useState('');
  const [settled, setSettled] = useState('');

  useEffect(() => {
    if (text === settled) return;
    const timer = setTimeout(() => startTransition(() => setSettled(text)), delay);
    return () => clearTimeout(timer);
  }, [text, settled, delay]);

  const setText = useCallback((value: string, now = false) => {
    setShown(value);
    if (now || !value.trim()) startTransition(() => setSettled(value));
  }, []);

  return { text, settled, setText };
}
