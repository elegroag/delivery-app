export interface QueryResult<T = any> {
  values?: T[];
}

export interface DatabaseAdapter {
  open(): Promise<void>;
  query<T = any>(sql: string, params?: any[]): Promise<QueryResult<T>>;
  run(sql: string, params?: any[]): Promise<void>;
  close(): Promise<void>;
}
