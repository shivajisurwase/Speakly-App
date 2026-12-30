'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

/** Explains why the user is back on the login page; see src/app/session-expired/route.ts. */
export function SessionExpiredNotice() {
  const { t } = useTranslation('Login');
  const expired = useSearchParams().has('expired');

  useEffect(() => {
    if (!expired) return;
    toast.error(t('sessionExpired'), { id: 'session-expired' });
    // Drop the flag, so a reload doesn't show the message again.
    window.history.replaceState(null, '', '/login');
  }, [expired, t]);

  return null;
}
