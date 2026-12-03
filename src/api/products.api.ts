import { categories } from './../features/products/data/products.data';
import { apiClient } from "./clients";

export type ApiProductCategory =
    | 'BEVERAGES'
    | 'ORGANIC'
    | 'PACKAGING'
    | 'DAIRY'
    | 'EQUIPMENT';

export type ApiProductUnit =
    'PCS'
    | 'KG'
    | 'G'
    | 'L'
    | 'ML'
    | 'BOX'
    | 'PARK';

export type ApiProductStatus =
    'IN_STOCK'
    | 'LOW_STOCK'
    | 'OUT_OF_STOCK';

export interface ProductResponse {
    id: string;
    organizationId: string;
    name: string;
    sku: string;
    barcode: string | null;
    description: string | null;
    imageUrl: string | null;
    purchasePrice: number;
    sellingPrice: number;
    currentQuantity: number;
    minThreshold: number;
    unit: ApiProductUnit;
    category: ApiProductCategory;
    status: ApiProductStatus;
    active: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface PageResponse<T>{
    content: T[];
    totalElements: number;
    totalPages: number;
    number: number;
    size: number;
    first: boolean;
    last: boolean;
}

export interface CreateProductPayload{
    name: string;
    sku: string;
    barcode?: string | null;
    description?: string | null;
    imageUrl?: string | null;
    purchasePrice: number;
    sellingPrice: number;
    currentQuantity: number;
    minThreshold: number;
    unit: ApiProductUnit;
    category: ApiProductCategory;
}

export interface ProductListParams{
    q?: string;
    category?: ApiProductCategory;
    status?: ApiProductStatus;
    page?: number;
    size?: number;
}

// 6 endpoint de API
export const productsApi = {

    //list of all products
    list: async (params: ProductListParams = {}): Promise<PageResponse<ProductResponse>> => {
        const { data } = await apiClient.get<PageResponse<ProductResponse>>('/api/v1/products', {
            params,
        });

        return data;
    },

    // display a specific product
    getById: async (id: string): Promise<ProductResponse> => {
        const { data } = await apiClient.get<ProductResponse>(`/api/v1/products/${id}`);

        return data;
    },

    //display a product by its barcode
    getByCode: async (code: string): Promise<ProductResponse> => {
        const { data } = await apiClient.get<ProductResponse>(`/api/v1/products/barcode/${code}`);

        return data;
    },

    //create a product
    create: async (payload: CreateProductPayload): Promise<ProductResponse> => {
        const { data } = await apiClient.post<ProductResponse>(`/api/v1/products`, payload);
        return data;
    },

    //update the information of the product
    update: async (id: string, payload: CreateProductPayload): Promise<ProductResponse> => {
        const { data } = await apiClient.put<ProductResponse>(`/api/v1/products/${id}`, payload);

        return data;
    },

    // delete the specific product
    delete: async (id: string): Promise<void> => {
        await apiClient.delete(`/api/v1/products/${id}`);
    },
}