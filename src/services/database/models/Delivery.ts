import type { Order } from './Order';

/**
 * Estado de la entrega
 */
export type DeliveryStatus =
    | 'pending'     // Pendiente
    | 'in_progress' // En camino
    | 'completed'   // Completada
    | 'failed';     // Fallida

/**
 * Modelo principal de entrega
 */
export interface Delivery {
    id: number;
    order_id: number;
    order_data?: Order; // Datos del pedido (opcional, para joins)
    delivery_person_id: number;
    start_time: string;
    end_time?: string;
    status: DeliveryStatus;
    photo_path?: string; // Ruta de la foto de confirmación
    signature_path?: string; // Ruta de la firma del cliente
    notes?: string;
    problems?: string; // Descripción de problemas encontrados
    location_updates?: string; // JSON con historial de ubicaciones
    created_at: string;
}

/**
 * Datos para crear una nueva entrega
 */
export interface CreateDeliveryDto {
    order_id: number;
    delivery_person_id: number;
    notes?: string;
}

/**
 * Datos para actualizar una entrega
 */
export interface UpdateDeliveryDto {
    status?: DeliveryStatus;
    photo_path?: string;
    signature_path?: string;
    notes?: string;
    problems?: string;
    location_updates?: string;
}