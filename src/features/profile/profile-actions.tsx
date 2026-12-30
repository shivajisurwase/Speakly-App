'use client';

import { LogOut } from 'lucide-react';
import { useTransition } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { logout } from '@/features/auth/actions';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectIsDevMode, setDevMode } from '@/store/slices/app-settings-slice';

/** What the header offers on larger screens: Developer Mode and logout. */
export function ProfileActions() {
  const { t } = useTranslation('Layout');
  const dispatch = useAppDispatch();
  const isDevMode = useAppSelector(selectIsDevMode);
  const [isPending, startTransition] = useTransition();

  return (
    <div className="space-y-3">
      <div className="flex min-h-control-md items-center justify-between rounded-sm border px-3">
        <span id="profile-developer-mode" className="text-label text-ink-secondary">
          {t('developerMode')}
        </span>
        <Switch
          aria-labelledby="profile-developer-mode"
          checked={isDevMode}
          onCheckedChange={(checked) => dispatch(setDevMode(checked))}
          color="primary"
        />
      </div>
      <Button
        variant="outline"
        className="w-full text-danger-text"
        icon={<LogOut />}
        loading={isPending}
        onClick={() => startTransition(() => logout())}
      >
        {t('logout')}
      </Button>
    </div>
  );
}
