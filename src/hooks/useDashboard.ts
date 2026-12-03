import { useQuery, useQueryClient } from '@tanstack/react-query';
import { dashboardService } from '../features/dashboard/services/dashboardService';
import type { DashboardKpi, DashboardOverview } from '../api/dashboard.api';

const DASHBOARD_KEY = ['dashboard'];

export function useDashboardOverview() {
  return useQuery<DashboardOverview>({
    queryKey: [...DASHBOARD_KEY, 'overview'],
    queryFn: () => dashboardService.getOverview(),
    staleTime: 30_000, // 30 s
    refetchOnWindowFocus: true,
  });
}

export function useDashboardKpi() {
  return useQuery<DashboardKpi>({
    queryKey: [...DASHBOARD_KEY, 'kpi'],
    queryFn: () => dashboardService.getKpi(),
    staleTime: 15_000, // 15 s pour un KPI "temps réel"
    refetchInterval: 30_000, // polling toutes les 30 s
  });
}

/** Helper to invalidate dashboard cache after any stock/product mutation */
export function useInvalidateDashboard() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: DASHBOARD_KEY });
}