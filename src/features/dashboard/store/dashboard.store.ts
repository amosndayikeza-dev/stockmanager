import { create } from 'zustand';
import { dashboardApi, DashboardOverview } from '../../../api/dashboard.api';

interface DashboardState {
  overview: DashboardOverview | null;
  isLoading: boolean;
  error: string | null;

  fetchOverview: () => Promise<void>;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  overview: null,
  isLoading: false,
  error: null,

  fetchOverview: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await dashboardApi.getOverview();
      set({ overview: data, isLoading: false });
    } catch (err: any) {
      const msg =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        err.message ||
        'Failed to load dashboard';
      set({ error: msg, isLoading: false });
      throw new Error(msg);
    }
  },
}));