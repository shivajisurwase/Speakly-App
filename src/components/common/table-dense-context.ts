"use client"

import { createContext, useContext } from 'react';

type DenseContextType = {
  isDense: boolean;
  toggle: () => void;
};

const DenseContext = createContext<DenseContextType | null>(null);

export const DenseProvider = DenseContext.Provider;

export function useTableDense<T>(selector: (value: DenseContextType) => T): T {
  const value = useContext(DenseContext);
  if (!value) throw new Error('useTableDense must be used inside a ReactDataTable');
  return selector(value);
}
