import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface AppSettingsState {
  isDevMode: boolean;
}

/** Belongs to the browser rather than the user, so it is kept on logout. */
const APP_SETTINGS_STORAGE_KEY = 'app-settings-store';

export const readAppSettings = (): AppSettingsState => {
  try {
    const saved = JSON.parse(localStorage.getItem(APP_SETTINGS_STORAGE_KEY) ?? '{}');
    return { isDevMode: saved?.isDevMode === true };
  } catch {
    return { isDevMode: false };
  }
};

export const saveAppSettings = (settings: AppSettingsState): void => {
  try {
    localStorage.setItem(APP_SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Storage is full or blocked: the setting still applies until the page is closed.
  }
};

// Every change is saved to localStorage by src/store/provider.tsx.
const appSettingsSlice = createSlice({
  name: 'appSettings',
  initialState: { isDevMode: false } as AppSettingsState,
  reducers: {
    /** Dispatched once in the browser: the server can't see localStorage, so the first render uses the defaults. */
    settingsRestored: (_state, action: PayloadAction<AppSettingsState>) => action.payload,
    setDevMode: (state, action: PayloadAction<boolean>) => {
      state.isDevMode = action.payload;
    },
  },
  selectors: {
    selectIsDevMode: (state) => state.isDevMode,
  },
});

export const { settingsRestored, setDevMode } = appSettingsSlice.actions;
export const { selectIsDevMode } = appSettingsSlice.selectors;
export default appSettingsSlice.reducer;
