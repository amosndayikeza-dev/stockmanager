import { apiClient } from './clients';

// ============================================================
// Types alignés sur les DTOs du backend
// ============================================================
export type ApiMovementType = 'IN' | 'OUT' | 'ADJUSTMENT';

export type ApiMovementReason =
  | 'SUPPLIER_RESTOCK'
  | 'CUSTOMER_RETURN'
  | 'POS_SALE'
  | 'B2B_SALE'
  | 'BREAKAGE_DAMAGE'
  | 'EXPIRED_DLUO'
  | 'STORE_TRANSFER'
  | 'SAMPLE_GIFT'
  | 'INVENTORY_AUDIT';

export interface MovementResponse {
  id: string;
  productId: string;
  productName: string;
  type: ApiMovementType;
  reason: ApiMovementReason;
  quantity: number;
  stockBefore: number;
  stockAfter: number;
  referenceDocument: string | null;
  notes: string | null;
  isCriticalOverride: boolean;
  createdAt: string;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
  first: boolean;
  last: boolean;
}

export interface CreateMovementPayload {
  productId: string;
  type: ApiMovementType;
  reason: ApiMovementReason;
  quantity: number;
  referenceDocument?: string;
  notes?: string;
  isCriticalOverride?: boolean;
}

export interface MovementListParams {
  productId?: string;
  type?: ApiMovementType;
  from?: string;
  to?: string;
  page?: number;
  size?: number;
}

// ============================================================
// ✅ URLS CORRIGÉES : /api/v1/stock/movements (pas /api/v1/movements)
// ============================================================
const BASE = '/api/v1/stock/movements';

export const stockApi = {
  // GET /api/v1/stock/movements?page=&size=&type=...
  list: async (params: MovementListParams = {}): Promise<PageResponse<MovementResponse>> => {
    const { data } = await apiClient.get<PageResponse<MovementResponse>>(BASE, { params });
    return data;
  },

  // GET /api/v1/stock/movements/{id}
  getById: async (id: string): Promise<MovementResponse> => {
    const { data } = await apiClient.get<MovementResponse>(`${BASE}/${id}`);
    return data;
  },

  // GET /api/v1/stock/products/{productId}/movements
  listByProduct: async (
    productId: string,
    params: Omit<MovementListParams, 'productId'> = {},
  ): Promise<PageResponse<MovementResponse>> => {
    const { data } = await apiClient.get<PageResponse<MovementResponse>>(
      `/api/v1/stock/products/${productId}/movements`,
      { params },
    );
    return data;
  },

  // POST /api/v1/stock/movements
  create: async (payload: CreateMovementPayload): Promise<MovementResponse> => {
    const { data } = await apiClient.post<MovementResponse>(BASE, payload);
    return data;
  },
};