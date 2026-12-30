"use client"

import { useEffect, useState } from 'react';

export function useCurrentTime() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000 * 30);
    return () => clearInterval(id);
  }, []);

  return now;
}

/** Status-bar style time: 12-hour clock without AM/PM, zero-padded, e.g. "05:05". */
export function formatPhoneTime(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(date.getHours() % 12 || 12)}:${pad(date.getMinutes())}`;
}
