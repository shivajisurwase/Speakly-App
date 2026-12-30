'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Provider } from 'react-redux';
import { onProgressSavedElsewhere, progressRestored, readProgress, saveProgress } from './slices/progress-slice';
import { restoreSettings } from './settings-store';
import { makeStore } from './store';

export function StoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(makeStore);
  const [serverState] = useState(() => store.getState());

  useEffect(() => {
    // Before the progress: its first save removes the settings that used to be kept with it.
    const stopSettings = restoreSettings();
    store.dispatch(progressRestored(readProgress()));

    let saved = store.getState();
    const unsubscribe = store.subscribe(() => {
      const state = store.getState();
      if (state.progress !== saved.progress) saveProgress(state.progress);
      saved = state;
    });
    const stopListening = onProgressSavedElsewhere((progress) => store.dispatch(progressRestored(progress)));

    return () => {
      stopSettings();
      unsubscribe();
      stopListening();
    };
  }, [store]);

  // The page streams in, so parts of it hydrate after the progress is restored. serverState gives those parts the
  // values the server rendered with; without it React reports a mismatch.
  return (
    <Provider store={store} serverState={serverState}>
      {children}
    </Provider>
  );
}
