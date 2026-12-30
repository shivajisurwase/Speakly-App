'use client';

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectIsReady, wordViewed } from '@/store/slices/progress-slice';

/** Adds the word to "Recently studied" once saved progress has been read, so that doesn't overwrite it. */
export function RecordView({ id, en, mr }: { id: string; en: string; mr: string }) {
  const dispatch = useAppDispatch();
  const isReady = useAppSelector(selectIsReady);

  useEffect(() => {
    if (isReady) dispatch(wordViewed({ id, en, mr }));
  }, [dispatch, isReady, id, en, mr]);

  return null;
}
