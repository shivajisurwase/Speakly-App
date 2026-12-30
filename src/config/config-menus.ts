import type { Route } from 'next';
import type { ConfigMenuNode } from '@/types/menu';

/** Sidebar entries. Each address needs a page in src/app/(admin). The bottom bar on phones is in mobile-menus.ts. */
const MENUS: [key: string, name: string, url: Route][] = [
  ['dashboard', 'Dashboard', '/dashboard'],
  ['learn', 'Learn', '/learn'],
  ['dictionary', 'Dictionary', '/dictionary'],
  ['categories', 'Vocabulary Categories', '/categories'],
  ['sentences', 'Daily Sentences', '/sentences'],
  ['grammar', 'Grammar', '/grammar'],
  ['quiz', 'Quizzes', '/quiz'],
  ['interview', 'Interview English', '/interview'],
  ['saved', 'Saved Words', '/saved'],
  ['progress', 'Learning Progress', '/progress'],
  ['settings', 'Settings', '/settings'],
];

export const CONFIG_MENUS: ConfigMenuNode[] = MENUS.map(([configMenuKey, configMenuName, configMenuURL], i) => ({
  data: { configMenuKey, configMenuGroupName: null, configMenuName, configMenuURL, sortOrder: i + 1 },
  children: [],
}));
