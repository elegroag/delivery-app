import type { DatabaseAdapter, QueryResult } from './types';

const ORDERS_KEY = 'orders';
const DELIVERIES_KEY = 'deliveries';

export class LocalDatabaseAdapter implements DatabaseAdapter {
  async open(): Promise<void> {
    // Inicializa estructuras si no existen
    if (!localStorage.getItem(ORDERS_KEY)) {
      const seed = [
        {
          id: 1,
          order_number: 'ORD-0001',
          client_name: 'Juan Pérez',
          address: 'Calle Falsa 123',
          products: 'Pizza, Ensalada',
          status: 'pending',
          created_at: new Date().toISOString(),
        },
      ];
      localStorage.setItem(ORDERS_KEY, JSON.stringify(seed));
    }
    if (!localStorage.getItem(DELIVERIES_KEY)) {
      localStorage.setItem(DELIVERIES_KEY, JSON.stringify([]));
    }
  }

  async query<T = any>(sql: string, params: any[] = []): Promise<QueryResult<T>> {
    // Implementa solo consultas usadas por la app
    if (/SELECT\s+\*\s+FROM\s+orders\s+WHERE\s+status\s*=\s*\?/i.test(sql)) {
      const status = params[0];
      const list = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
      const filtered = list.filter((o: any) => o.status === status);
      return { values: filtered } as QueryResult<T>;
    }

    if (/SELECT\s+COUNT\(\*\)\s+as\s+count\s+FROM\s+orders/i.test(sql)) {
      const list = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
      return { values: [{ count: list.length }] as any } as QueryResult<T>;
    }

    // JOIN deliveries con orders para HistoryPage
    if (/FROM\s+deliveries\s+d[\s\S]*JOIN\s+orders\s+o/i.test(sql)) {
      const deliveries = JSON.parse(localStorage.getItem(DELIVERIES_KEY) || '[]');
      const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
      const joined = deliveries
        .map((d: any) => {
          const o = orders.find((x: any) => Number(x.id) === Number(d.order_id));
          return {
            ...d,
            order_number: o?.order_number,
            client_name: o?.client_name,
          };
        })
        .sort((a: any, b: any) => new Date(b.delivery_date).getTime() - new Date(a.delivery_date).getTime());
      return { values: joined } as QueryResult<T>;
    }

    // Devuelve vacío por defecto
    return { values: [] as any } as QueryResult<T>;
  }

  async run(sql: string, params: any[] = []): Promise<void> {
    if (/UPDATE\s+orders\s+SET\s+status\s*=\s*\?\s+WHERE\s+id\s*=\s*\?/i.test(sql)) {
      const [status, id] = params;
      const list = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
      const idx = list.findIndex((o: any) => Number(o.id) === Number(id));
      if (idx !== -1) {
        list[idx].status = status;
        localStorage.setItem(ORDERS_KEY, JSON.stringify(list));
      }
      return;
    }

    if (/INSERT\s+INTO\s+orders/i.test(sql)) {
      // Inserción básica si se usa
      const list = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
      const nextId = list.length ? Math.max(...list.map((o: any) => o.id)) + 1 : 1;
      const [order_number, client_name, address, products, status] = params;
      list.push({ id: nextId, order_number, client_name, address, products, status, created_at: new Date().toISOString() });
      localStorage.setItem(ORDERS_KEY, JSON.stringify(list));
      return;
    }

    if (/INSERT\s+INTO\s+deliveries/i.test(sql)) {
      const list = JSON.parse(localStorage.getItem(DELIVERIES_KEY) || '[]');
      const nextId = list.length ? Math.max(...list.map((d: any) => d.id)) + 1 : 1;
      const [order_id, delivery_date, photo_path, notes] = params;
      list.push({ id: nextId, order_id, delivery_date, photo_path, notes });
      localStorage.setItem(DELIVERIES_KEY, JSON.stringify(list));
      return;
    }
  }

  async close(): Promise<void> {
    // No-op para localStorage
  }
}
