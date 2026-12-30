'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Provider } from 'react-redux';
import { readAppSettings, saveAppSettings, settingsRestored } from './slices/app-settings-slice';
import { onProgressSavedElsewhere, progressRestored, readProgress, saveProgress } from './slices/progress-slice';
import { makeStore } from './store';

export function StoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(makeStore);
  const [serverState] = useState(() => store.getState());

  useEffect(() => {
    store.dispatch(settingsRestored(readAppSettings()));
    store.dispatch(progressRestored(readProgress()));

    let saved = store.getState();
    const unsubscribe = store.subscribe(() => {
      const state = store.getState();
      if (state.appSettings !== saved.appSettings) saveAppSettings(state.appSettings);
      if (state.progress !== saved.progress) saveProgress(state.progress);
      saved = state;
    });
    const stopListening = onProgressSavedElsewhere((progress) => store.dispatch(progressRestored(progress)));

    return () => {
      unsubscribe();
      stopListening();
    };
  }, [store]);

  // The page streams in, so parts of it hydrate after the settings are restored. serverState gives those parts the
  // values the server rendered with; without it React reports a mismatch.
  return (
    <Provider store={store} serverState={serverState}>
      {children}
    </Provider>
  );
}
