import { createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import * as z from 'zod/mini';

/** Saved items are kept as "<kind>:<id>". Words of every sort are "word". */
export type SavedKind = 'word' | 'sentence' | 'grammar' | 'interview';
export type SavedKey = `${SavedKind}:${string}`;
export const savedKey = (kind: SavedKind, id: string): SavedKey => `${kind}:${id}`;

const PROGRESS_STORAGE_KEY = 'learning-progress';
export const DAILY_GOALS = [5, 10, 15, 20];
const MAX_RECENT_WORDS = 12;
const MAX_RECENT_SEARCHES = 8;
const MAX_QUIZ_RESULTS = 50;

// Each field falls back by itself, so one damaged value doesn't lose the rest of the learner's progress.
const texts = z.catch(z.array(z.string()), []);
const recentWord = z.object({ id: z.string(), en: z.string(), mr: z.string() });
const quizResult = z.object({ kind: z.string(), score: z.number(), total: z.number(), at: z.number() });
const progressSchema = z.object({
  level: z.catch(z.enum(['beginner', 'intermediate', 'advanced']), 'beginner'),
  dailyGoal: z.catch(z.number().check(z.gte(1)), 10),
  saved: texts,
  learnedWords: texts,
  completedLessons: texts,
  recentWords: z.catch(z.array(recentWord), []),
  recentSearches: texts,
  quizResults: z.catch(z.array(quizResult), []),
  /** Words learned on each day the app was used, by local date (2026-01-31). */
  activity: z.catch(z.record(z.string(), z.number()), {}),
});

export type Progress = z.infer<typeof progressSchema>;
export type RecentWord = z.infer<typeof recentWord>;
export type ProgressState = Progress & { isReady: boolean };

const emptyProgress = (): Progress => progressSchema.parse({});

export function readProgress(): Progress {
  try {
    const parsed = progressSchema.safeParse(JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY) ?? '{}'));
    return parsed.success ? parsed.data : emptyProgress();
  } catch {
    return emptyProgress();
  }
}

export function saveProgress({ isReady, ...progress }: ProgressState): void {
  if (!isReady) return;
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage is full or blocked: progress still counts until the page is closed.
  }
}

/** Calls back when another tab saves progress, so two open tabs don't overwrite each other. */
export function onProgressSavedElsewhere(callback: (progress: Progress) => void): () => void {
  const listener = (event: StorageEvent) => {
    if (event.key === PROGRESS_STORAGE_KEY) callback(readProgress());
  };
  window.addEventListener('storage', listener);
  return () => window.removeEventListener('storage', listener);
}

export function dayKey(date = new Date()): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Days in a row with some learning, up to today. Today only counts once something is done; until then it isn't lost. */
export function countStreak(activity: Record<string, number>, today = new Date()): number {
  const day = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!(dayKey(day) in activity)) day.setDate(day.getDate() - 1);
  let streak = 0;
  while (dayKey(day) in activity) {
    streak += 1;
    day.setDate(day.getDate() - 1);
  }
  return streak;
}

const toggle = <T>(list: T[], item: T) => {
  const at = list.indexOf(item);
  if (at < 0) list.unshift(item);
  else list.splice(at, 1);
  return at < 0;
};

const withDay = <T extends object>(payload: T) => ({ payload: { ...payload, day: dayKey() } });
type WithDay<T> = PayloadAction<T & { day: string }>;

// Every change is saved to localStorage by src/store/provider.tsx.
const progressSlice = createSlice({
  name: 'progress',
  initialState: (): ProgressState => ({ ...emptyProgress(), isReady: false }),
  reducers: {
    /** Dispatched in the browser: the server can't see localStorage, so the first render shows no progress. */
    progressRestored: (_state, action: PayloadAction<Progress>) => ({ ...action.payload, isReady: true }),
    progressReset: (): ProgressState => ({ ...emptyProgress(), isReady: true }),
    levelChanged: (state, action: PayloadAction<Progress['level']>) => {
      state.level = action.payload;
    },
    dailyGoalChanged: (state, action: PayloadAction<number>) => {
      state.dailyGoal = action.payload;
    },
    savedToggled: (state, action: PayloadAction<SavedKey>) => {
      toggle(state.saved, action.payload);
    },
    wordLearnedToggled: {
      prepare: (id: string) => withDay({ id }),
      reducer: (state, { payload }: WithDay<{ id: string }>) => {
        const learned = toggle(state.learnedWords, payload.id);
        const today = state.activity[payload.day] ?? 0;
        if (learned) state.activity[payload.day] = today + 1;
        else if (today > 0) state.activity[payload.day] = today - 1;
      },
    },
    lessonToggled: {
      prepare: (key: string) => withDay({ key }),
      reducer: (state, { payload }: WithDay<{ key: string }>) => {
        if (toggle(state.completedLessons, payload.key)) state.activity[payload.day] ??= 0;
      },
    },
    quizFinished: {
      prepare: (result: { kind: string; score: number; total: number }) => withDay({ ...result, at: Date.now() }),
      reducer: (state, { payload: { day, ...result } }: WithDay<Progress['quizResults'][number]>) => {
        state.quizResults = [result, ...state.quizResults].slice(0, MAX_QUIZ_RESULTS);
        state.activity[day] ??= 0;
      },
    },
    wordViewed: (state, action: PayloadAction<RecentWord>) => {
      const others = state.recentWords.filter((word) => word.id !== action.payload.id);
      state.recentWords = [action.payload, ...others].slice(0, MAX_RECENT_WORDS);
    },
    searchRemembered: (state, action: PayloadAction<string>) => {
      const term = action.payload.trim();
      if (!term) return;
      const others = state.recentSearches.filter((search) => search.toLowerCase() !== term.toLowerCase());
      state.recentSearches = [term, ...others].slice(0, MAX_RECENT_SEARCHES);
    },
    searchForgotten: (state, action: PayloadAction<string>) => {
      state.recentSearches = state.recentSearches.filter((search) => search !== action.payload);
    },
    searchesCleared: (state) => {
      state.recentSearches = [];
    },
  },
  selectors: {
    selectIsReady: (state) => state.isReady,
    selectLevel: (state) => state.level,
    selectDailyGoal: (state) => state.dailyGoal,
    selectSaved: (state) => state.saved,
    selectIsSaved: (state, key: SavedKey) => state.saved.includes(key),
    selectLearnedWords: (state) => state.learnedWords,
    selectIsLearned: (state, id: string) => state.learnedWords.includes(id),
    selectCompletedLessons: (state) => state.completedLessons,
    selectIsLessonDone: (state, key: string) => state.completedLessons.includes(key),
    selectRecentWords: (state) => state.recentWords,
    selectRecentSearches: (state) => state.recentSearches,
    selectQuizResults: (state) => state.quizResults,
    selectActivity: (state) => state.activity,
  },
});

export const {
  progressRestored, progressReset, levelChanged, dailyGoalChanged, savedToggled, wordLearnedToggled, lessonToggled,
  quizFinished, wordViewed, searchRemembered, searchForgotten, searchesCleared,
} = progressSlice.actions;
export const {
  selectIsReady, selectLevel, selectDailyGoal, selectSaved, selectIsSaved, selectLearnedWords, selectIsLearned,
  selectCompletedLessons, selectIsLessonDone, selectRecentWords, selectRecentSearches, selectQuizResults, selectActivity,
} = progressSlice.selectors;

/** Average quiz score in percent, or null before the first quiz. */
export const selectAverageScore = createSelector([selectQuizResults], (results) => {
  const total = results.reduce((sum, result) => sum + result.total, 0);
  return total ? Math.round((results.reduce((sum, result) => sum + result.score, 0) / total) * 100) : null;
});

export default progressSlice.reducer;
