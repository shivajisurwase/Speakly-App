import * as z from 'zod/mini';
import { create } from 'zustand';
import { persist, type PersistStorage } from 'zustand/middleware';
import type { Level } from '@/types/learning';

const SETTINGS_STORAGE_KEY = 'speakly-settings';
export const DAILY_GOALS = [5, 10, 15, 20];

// Each setting falls back by itself, so one damaged value doesn't lose the others.
const settingsSchema = z.object({
  level: z.catch(z.enum(['beginner', 'intermediate', 'advanced']), 'beginner'),
  dailyGoal: z.catch(z.number().check(z.gte(1)), 10),
  /** Shows the buttons that read Marathi aloud. */
  hasMarathiVoice: z.catch(z.boolean(), true),
  isDevMode: z.catch(z.boolean(), false),
});

type Settings = z.infer<typeof settingsSchema>;
type SettingsState = Settings & {
  /** False until the saved settings are read: the server can't see them, so the first render uses the defaults. */
  isReady: boolean;
  setLevel: (level: Level) => void;
  setDailyGoal: (dailyGoal: number) => void;
  setHasMarathiVoice: (hasMarathiVoice: boolean) => void;
  setIsDevMode: (isDevMode: boolean) => void;
};

function readJson(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null');
  } catch {
    return null;
  }
}

const storage: PersistStorage<Settings> = {
  getItem: (key) => {
    const saved = z.object({ state: z.unknown() }).safeParse(readJson(key));
    // Before this store, the settings were kept in these two places.
    const state = saved.success ? saved.data.state : { ...Object(readJson('app-settings-store')), ...Object(readJson('learning-progress')) };
    return { state: settingsSchema.parse(Object(state)) };
  },
  setItem: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage is full or blocked: the setting still applies until the page is closed.
    }
  },
  removeItem: (key) => localStorage.removeItem(key),
};

/** The learner's settings, saved on this device. Take one value at a time: `useSettings((state) => state.level)`. */
export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      ...settingsSchema.parse({}),
      isReady: false,
      setLevel: (level) => set({ level }),
      setDailyGoal: (dailyGoal) => set({ dailyGoal }),
      setHasMarathiVoice: (hasMarathiVoice) => set({ hasMarathiVoice }),
      setIsDevMode: (isDevMode) => set({ isDevMode }),
    }),
    {
      name: SETTINGS_STORAGE_KEY,
      storage,
      partialize: ({ level, dailyGoal, hasMarathiVoice, isDevMode }) => ({ level, dailyGoal, hasMarathiVoice, isDevMode }),
      // Read after hydration (restoreSettings), so the first render matches the server's.
      skipHydration: true,
    }
  )
);

/** Reads the saved settings, and again when another tab changes them. Returns a function that stops listening. */
export function restoreSettings(): () => void {
  void useSettings.persist.rehydrate();
  // Also writes settings found in the old places to the new one.
  useSettings.setState({ isReady: true });

  const listener = (event: StorageEvent) => {
    if (event.key === SETTINGS_STORAGE_KEY) void useSettings.persist.rehydrate();
  };
  window.addEventListener('storage', listener);
  return () => window.removeEventListener('storage', listener);
}
