/**
 * Categorías de productos
 */
export type ProductCategory =
    | 'food'
    | 'beverages'
    | 'electronics'
    | 'clothing'
    | 'other';

/**
 * Modelo principal de producto
 */
export interface Product {
    id: number;
    sku: string;
    name: string;
    description?: string;
    category: ProductCategory;
    price: number;
    stock: number;
    image_url?: string;
    is_active: boolean;
    created_at: string;
    updated_at?: string;
}

/**
 * Datos para crear un nuevo producto
 */
export interface CreateProductDto {
    sku: string;
    name: string;
    category: ProductCategory;
    price: number;
    stock: number;
    description?: string;
    image_url?: string;
}

/**
 * Datos para actualizar un producto
 */
export interface UpdateProductDto {
    name?: string;
    description?: string;
    price?: number;
    stock?: number;
    is_active?: boolean;
    image_url?: string;
}