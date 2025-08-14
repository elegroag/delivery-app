/**
 * Roles de usuario
 */
export type UserRole =
    | 'admin'
    | 'dispatcher'
    | 'delivery_person'
    | 'viewer';

/**
 * Modelo principal de usuario
 */
export interface User {
    id: number;
    name: string;
    email: string;
    phone: string;
    role: UserRole;
    is_active: boolean;
    vehicle_info?: string; // Para repartidores
    profile_image?: string;
    last_login?: string;
    created_at: string;
    updated_at?: string;
}

/**
 * Datos para crear un nuevo usuario
 */
export interface CreateUserDto {
    name: string;
    email: string;
    phone: string;
    role: UserRole;
    password: string;
    vehicle_info?: string;
}

/**
 * Datos para actualizar un usuario
 */
export interface UpdateUserDto {
    name?: string;
    email?: string;
    phone?: string;
    role?: UserRole;
    is_active?: boolean;
    vehicle_info?: string;
    profile_image?: string;
}

/**
 * Datos para autenticación
 */
export interface AuthUser {
    id: number;
    email: string;
    name: string;
    role: UserRole;
    token: string;
}