import { useDatabaseContext } from '../services/database/DatabaseContext';
import type { DatabaseAdapter } from '../services/database/types';

export const useDatabase = (): { db: DatabaseAdapter | null; loading: boolean; error: Error | null } => {
    return useDatabaseContext();
};