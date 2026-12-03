import { apiClient } from '../../../api/clients';
import type { DashboardKpi, DashboardOverview } from '../../../api/dashboard.api';

export const dashboardService = {
  async getOverview(): Promise<DashboardOverview> {
    const { data } = await apiClient.get<DashboardOverview>('/api/v1/dashboard/overview');
    return data;
  },

  async getKpi(): Promise<DashboardKpi> {
    const { data } = await apiClient.get<DashboardKpi>('/api/v1/dashboard/kpi');
    return data;
  },
};