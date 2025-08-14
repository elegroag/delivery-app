import { useState, useEffect } from 'react';
import { SQLiteDBConnection } from '@capacitor-community/sqlite';
import { getDatabaseConnection } from '../services/database/SQLiteService';

export const useDatabase = () => {
    const [db, setDb] = useState<SQLiteDBConnection | null>(null);
    const [error, setError] = useState<Error | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initDB = async () => {
            try {
                const connection = await getDatabaseConnection();
                setDb(connection);
            } catch (err) {
                setError(err as Error);
            } finally {
                setLoading(false);
            }
        };

        initDB();

        return () => {
            if (db) {
                db.close();
            }
        };
    }, []);

    return { db, loading, error };
};