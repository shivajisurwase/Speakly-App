import { combineReducers, configureStore } from '@reduxjs/toolkit';
import appSettingsReducer from './slices/app-settings-slice';
import progressReducer from './slices/progress-slice';

/** Add each new slice's reducer here. */
const rootReducer = combineReducers({
  appSettings: appSettingsReducer,
  progress: progressReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

/** A function, not a shared store: on the server a shared one would mix up the state of different users. */
export function makeStore() {
  return configureStore({
    reducer: rootReducer,
    devTools: process.env.NODE_ENV === 'development',
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore['dispatch'];
