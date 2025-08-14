import { useState, useEffect } from 'react';
import { useDatabase } from './useDatabase';
import { type Order } from '../services/database/models';

export const useOrders = (statusFilter = 'pending') => {
    const { db, loading: dbLoading } = useDatabase();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const fetchOrders = async () => {
            if (!db) return;

            try {
                setLoading(true);
                await db.open();
                const result = await db.query(
                    'SELECT * FROM orders WHERE status = ?',
                    [statusFilter]
                );
                setOrders(result.values || []);
            } catch (err) {
                setError(err as Error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [db, statusFilter]);

    const updateOrderStatus = async (orderId: number, status: string) => {
        if (!db) return;

        try {
            await db.run(
                'UPDATE orders SET status = ? WHERE id = ?',
                [status, orderId]
            );
            setOrders(orders.filter(order => order.id !== orderId));
            return true;
        } catch (err) {
            setError(err as Error);
            return false;
        }
    };

    return { orders, loading: dbLoading || loading, error, updateOrderStatus };
};