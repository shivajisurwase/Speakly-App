import { BookOpen, CircleHelp, GraduationCap, House, User, type LucideIcon } from 'lucide-react';
import type { Route } from 'next';

/**
 * The bottom bar on phones: at most five, so they fit. Their labels are `tabs.<key>` in the Layout namespace.
 * `also` are the pages reached from that tab, so it stays marked there.
 */
export const MOBILE_MENUS = [
  { key: 'home', href: '/dashboard', icon: House, also: [] },
  { key: 'dictionary', href: '/dictionary', icon: BookOpen, also: ['/categories'] },
  { key: 'learn', href: '/learn', icon: GraduationCap, also: ['/sentences', '/grammar', '/interview'] },
  { key: 'quiz', href: '/quiz', icon: CircleHelp, also: [] },
  { key: 'profile', href: '/profile', icon: User, also: ['/saved', '/progress', '/settings'] },
] as const satisfies readonly { key: string; href: Route; icon: LucideIcon; also: Route[] }[];
