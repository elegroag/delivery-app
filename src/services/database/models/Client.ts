/**
 * Modelo principal de cliente
 */
export interface Client {
    id: number;
    name: string;
    email?: string;
    phone: string;
    address: string;
    additional_address?: string;
    reference_point?: string;
    is_active: boolean;
    created_at: string;
    updated_at?: string;
}

/**
 * Datos para crear un nuevo cliente
 */
export interface CreateClientDto {
    name: string;
    phone: string;
    address: string;
    email?: string;
    additional_address?: string;
    reference_point?: string;
}

/**
 * Datos para actualizar un cliente
 */
export interface UpdateClientDto {
    name?: string;
    phone?: string;
    address?: string;
    email?: string;
    additional_address?: string;
    reference_point?: string;
    is_active?: boolean;
}