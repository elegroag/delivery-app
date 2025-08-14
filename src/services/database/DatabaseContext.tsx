import React, { createContext, useContext } from 'react';
import type { DatabaseAdapter } from './types';

export interface DatabaseContextValue {
  db: DatabaseAdapter | null;
  loading: boolean;
  error: Error | null;
}

const DatabaseContext = createContext<DatabaseContextValue>({
  db: null,
  loading: true,
  error: null,
});

export const DatabaseProvider: React.FC<React.PropsWithChildren<{ value: DatabaseContextValue }>> = ({ value, children }) => {
  return <DatabaseContext.Provider value={value}>{children}</DatabaseContext.Provider>;
};

export const useDatabaseContext = () => useContext(DatabaseContext);
