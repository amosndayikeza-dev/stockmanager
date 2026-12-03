import { apiClient } from './clients';

// ============================================================
// Types alignés sur les DTOs du backend
// ============================================================

export interface DashboardKpi{
    totalActiveProducts: number;
    totalStockValue: number;
    inStockCount: number;
    lowStockCount: number;
    outStockCount: number;
    openAlertsCount: number;
    movementCount: number;
}

export interface StatusCount{
    status: 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK';
    count: number;
}

export interface TopProduct{
    id: string;
    name: string;
    sku: number;
    currentQuantity: number;
    purchasePrice: number;
    stockValue: number;
}

export interface RecentMovement {
    id: string;
    productId: string;
    type: 'IN' | 'OUT' | 'ADJUSTMENT';
    quantity: number;
    quantityBefore: number;
    quantityAfter: number;
    reason: string;
    createdAt: string;
}

export interface DailyTrend{
    date: string;
    count: number;
    totalIn: number;
    totalOut: number;
}

export interface DashboardOverview{
    kpi: DashboardKpi;
    stockStatus: StatusCount[];
    topProducts: TopProduct[];
    recentMovements: RecentMovement[];
    weeklyTrends: DailyTrend[];
    generatedAt: string;
}

//api client

export const dashboardApi = {
    getOverview: async (): Promise<DashboardOverview> => {
        const { data } = await apiClient.get<DashboardOverview>('/api/v1/dashboard/overview');
        return data;
    },

    getKpi: async (): Promise<DashboardKpi> => {
        const { data } = await apiClient.get<DashboardKpi>('/api/v1/dashboard/kpi');
        return data;
    },
};