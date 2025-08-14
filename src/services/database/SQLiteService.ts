import { Capacitor } from '@capacitor/core';
import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';

const sqlite = new SQLiteConnection(CapacitorSQLite);

export const initializeSQLite = async (): Promise<void> => {
    try {
        if (Capacitor.getPlatform() === 'web') {
            await sqlite.initWebStore();
        }
    } catch (error) {
        console.error('Error initializing SQLite:', error);
        throw error;
    }
};

export const getDatabaseConnection = async (): Promise<SQLiteDBConnection> => {
    try {
        const db = await sqlite.createConnection(
            'delivery_db',
            false,
            'no-encryption',
            1,
            false
        );

        await db.open();
        await ensureTablesExist(db);
        return db;
    } catch (error) {
        console.error('Error getting database connection:', error);
        throw error;
    }
};

const ensureTablesExist = async (db: SQLiteDBConnection): Promise<void> => {
    await db.execute(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_number TEXT NOT NULL,
      client_name TEXT NOT NULL,
      address TEXT NOT NULL,
      products TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

    await db.execute(`
    CREATE TABLE IF NOT EXISTS deliveries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL,
      delivery_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      photo_path TEXT,
      notes TEXT,
      signature_path TEXT,
      FOREIGN KEY (order_id) REFERENCES orders (id)
    );
  `);
};

export const closeDatabaseConnection = async (db: SQLiteDBConnection): Promise<void> => {
    try {
        await db.close();
    } catch (error) {
        console.error('Error closing database connection:', error);
        throw error;
    }
};