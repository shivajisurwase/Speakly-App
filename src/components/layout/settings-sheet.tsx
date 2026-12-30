"use client";

import { Settings } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Switch } from '@/components/ui/switch';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectIsDevMode, setDevMode } from '@/store/slices/app-settings-slice';
import { ThemeToggle } from './theme-toggle';

export function SettingsSheet() {
  const { t } = useTranslation('Layout');
  const dispatch = useAppDispatch();
  const isDevMode = useAppSelector(selectIsDevMode);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          title={t("settings")}
          className="flex items-center justify-center w-7 h-7 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <Settings className="h-3.5 w-3.5" />
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="flex flex-col">
        <SheetHeader>
          <SheetTitle>{t("settings")}</SheetTitle>
        </SheetHeader>

        <div className="flex items-center justify-between gap-1.5 rounded-sm border p-3 mt-2 h-11">
          <span className="text-xs text-muted-foreground font-semibold">{t("theme")}</span>
          <ThemeToggle />
        </div>

        <div className="flex items-center justify-between gap-1.5 rounded-sm border p-3 mt-2 h-11">
          <span id="developer-mode-label" className="text-xs text-muted-foreground font-semibold">{t("developerMode")}</span>
          <Switch aria-labelledby="developer-mode-label" checked={isDevMode} onCheckedChange={(checked) => dispatch(setDevMode(checked))} color="primary" className="shrink-0" />
        </div>
      </SheetContent>
    </Sheet>
  );
}
