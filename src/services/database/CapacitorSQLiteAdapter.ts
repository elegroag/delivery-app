import type { DatabaseAdapter, QueryResult } from './types';
import type { SQLiteDBConnection } from '@capacitor-community/sqlite';
import { getDatabaseConnection } from './SQLiteService';

export class CapacitorSQLiteAdapter implements DatabaseAdapter {
  private conn: SQLiteDBConnection | null = null;

  async open(): Promise<void> {
    if (!this.conn) {
      this.conn = await getDatabaseConnection();
    }
  }

  private ensureConn(): SQLiteDBConnection {
    if (!this.conn) {
      throw new Error('Database not opened');
    }
    return this.conn;
  }

  async query<T = any>(sql: string, params?: any[]): Promise<QueryResult<T>> {
    const res = await this.ensureConn().query(sql, params);
    return { values: res.values as any };
  }

  async run(sql: string, params?: any[]): Promise<void> {
    await this.ensureConn().run(sql, params);
  }

  async close(): Promise<void> {
    if (this.conn) {
      await this.conn.close();
      this.conn = null;
    }
  }
}
