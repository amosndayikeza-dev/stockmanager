import { apiClient } from './clients';

// ============================================================
// Types
// ============================================================
export type ApiAlertLevel = 'LOW_STOCK' | 'OUT_OF_STOCK' | 'CRITICAL_DROP';
export type ApiAlertStatus = 'ACTIVE' | 'ACKNOWLEDGED' | 'RESOLVED';

export interface AlertResponse {
  id: string;
  organizationId: string;
  productId: string;
  productName: string;
  productSku?: string | null;
  movementId: string | null;
  alertLevel: ApiAlertLevel;
  quantityAtAlert: number;
  thresholdAtAlert: number;
  status: ApiAlertStatus;
  notifiedPurchasing: boolean;
  resolvedAt: string | null;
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

export interface AlertListParams {
  status?: ApiAlertStatus;
  alertLevel?: ApiAlertLevel;
  page?: number;
  size?: number;
}

// ============================================================
// ✅ URLS CORRIGÉES selon Swagger
// ============================================================
const BASE = '/api/v1/alerts';

export const alertsApi = {
  // GET /api/v1/alerts
  list: async (params: AlertListParams = {}): Promise<PageResponse<AlertResponse>> => {
    const { data } = await apiClient.get<PageResponse<AlertResponse>>(BASE, { params });
    return data;
  },

  // GET /api/v1/alerts/{id}
  getById: async (id: string): Promise<AlertResponse> => {
    const { data } = await apiClient.get<AlertResponse>(`${BASE}/${id}`);
    return data;
  },

  // GET /api/v1/alerts/count  (badge onglet — léger)
  count: async (): Promise<number> => {
    const { data } = await apiClient.get<number | { count: number }>(`${BASE}/count`);
    // Selon le backend : soit un number brut, soit un objet { count }
    return typeof data === 'number' ? data : data.count;
  },

  // GET /api/v1/alerts/products/{productId}
  listByProduct: async (productId: string): Promise<AlertResponse[]> => {
    const { data } = await apiClient.get<AlertResponse[] | PageResponse<AlertResponse>>(
      `${BASE}/products/${productId}`,
    );
    return Array.isArray(data) ? data : data.content;
  },

  // POST /api/v1/alerts/{id}/acknowledge
  acknowledge: async (id: string): Promise<AlertResponse> => {
    const { data } = await apiClient.post<AlertResponse>(`${BASE}/${id}/acknowledge`);
    return data;
  },

  // POST /api/v1/alerts/{id}/resolve
  resolve: async (id: string): Promise<AlertResponse> => {
    const { data } = await apiClient.post<AlertResponse>(`${BASE}/${id}/resolve`);
    return data;
  },

  // DELETE /api/v1/alerts/{id}
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`${BASE}/${id}`);
  },
};