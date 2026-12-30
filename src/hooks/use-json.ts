'use client';

import { useCallback, useEffect, useState } from 'react';

type Loaded<T> = { data: T | null; failed: boolean };

/** Runs a loader from src/lib/load-json.ts while `enabled`; `retry` runs it again after a failure. */
export function useJson<T>(load: () => Promise<T>, enabled = true) {
  const [state, setState] = useState<Loaded<T>>({ data: null, failed: false });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    load().then(
      (data) => active && setState({ data, failed: false }),
      () => active && setState({ data: null, failed: true })
    );
    return () => {
      active = false;
    };
  }, [load, enabled, attempt]);

  const retry = useCallback(() => {
    setState({ data: null, failed: false });
    setAttempt((count) => count + 1);
  }, []);

  return { ...state, retry };
}
