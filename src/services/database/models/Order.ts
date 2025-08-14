/**
 * Estado posibles para un pedido
 */
export type OrderStatus =
    | 'pending'       // Pendiente de preparación
    | 'preparing'     // En preparación
    | 'ready'         // Listo para entrega
    | 'in_progress'   // En camino/entrega
    | 'delivered'     // Entregado
    | 'cancelled'     // Cancelado
    | 'problem';      // Con problemas

/**
 * Productos incluidos en el pedido (formato stringificado)
 */
export interface OrderProducts {
    id: string;
    name: string;
    quantity: number;
    price: number;
    notes?: string;
}

/**
 * Modelo principal de pedido
 */
export interface Order {
    id: number;
    order_number: string;
    client_id: number;
    client_name: string;
    client_phone?: string;
    address: string;
    /**
     * JSON stringify de OrderProducts[]
     */
    products: string;
    status: OrderStatus;
    total_amount: number;
    assigned_to?: number; // ID del repartidor asignado
    created_at: string;
    updated_at?: string;
    scheduled_at?: string; // Para entregas programadas
    notes?: string;
}

/**
 * Datos para crear un nuevo pedido
 */
export interface CreateOrderDto {
    client_id: number;
    address: string;
    products: OrderProducts[];
    scheduled_at?: string;
    notes?: string;
}

/**
 * Datos para actualizar un pedido
 */
export interface UpdateOrderDto {
    status?: OrderStatus;
    assigned_to?: number | null;
    notes?: string;
}