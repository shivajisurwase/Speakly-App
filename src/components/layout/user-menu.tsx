"use client";

import { LogOut, User } from 'lucide-react';
import { useTransition } from 'react';
import { useTranslation } from 'react-i18next';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { logout } from '@/features/auth/actions';
import { _toTitleCase } from '@/lib/plugins';
import type { AuthUser } from '@/types/auth';

export function UserMenu({ user }: { user: AuthUser }) {
  const { t } = useTranslation('Layout');
  const [isPending, startTransition] = useTransition();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button aria-label={t("account")} className="flex items-center gap-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground text-xs font-semibold shadow-md shrink-0">
            {user.username ? user.username.charAt(0).toUpperCase() : <User className="h-3.5 w-3.5" />}
          </div>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="flex items-center gap-3 p-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground font-semibold shadow-md shrink-0">
            {user.username ? user.username.charAt(0).toUpperCase() : <User className="h-4 w-4" />}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-semibold text-foreground truncate">
              {_toTitleCase(user.username)}
            </span>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          className="gap-2 text-danger-text focus:text-danger-text focus:bg-danger-tint font-semibold cursor-pointer"
          disabled={isPending}
            onClick={() => startTransition(() => logout())}
        >
          <LogOut className="h-4 w-4" />
          {t("logout")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
