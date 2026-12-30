"use client"

import { useEffect } from 'react';

/** Reload, closing the tab or typing a URL while `when` is true: browsers only allow their own built-in prompt. */
export function useBeforeUnloadWarning(when: boolean) {
  useEffect(() => {
    if (!when) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [when]);
}
