import { create } from 'zustand';
import {
  alertsApi,
  AlertResponse,
  AlertListParams,
  ApiAlertLevel,
  ApiAlertStatus,
} from '../../../api/alerts.api';

export interface LocalAlert {
  id: string;
  productId: string;
  productName: string;
  alertLevel: ApiAlertLevel;
  quantityAtAlert: number;
  thresholdAtAlert: number;
  status: ApiAlertStatus;
  createdAt: string;
}

const toLocal = (r: AlertResponse): LocalAlert => ({
  id: r.id,
  productId: r.productId,
  productName: r.productName,
  alertLevel: r.alertLevel,
  quantityAtAlert: Number(r.quantityAtAlert),
  thresholdAtAlert: Number(r.thresholdAtAlert),
  status: r.status,
  createdAt: r.createdAt,
});

interface AlertsState {
  alerts: LocalAlert[];
  count: number;
  isLoading: boolean;
  error: string | null;

  fetchAlerts: (params?: AlertListParams) => Promise<void>;
  fetchCount: () => Promise<void>;
  acknowledgeAlert: (id: string) => Promise<void>;
  resolveAlert: (id: string) => Promise<void>;
  deleteAlert: (id: string) => Promise<void>;
}

export const useAlertsStore = create<AlertsState>((set) => ({
  alerts: [],
  count: 0,
  isLoading: false,
  error: null,

  fetchAlerts: async (params = { size: 100, status: 'ACTIVE' }) => {
    set({ isLoading: true, error: null });
    try {
      const page = await alertsApi.list(params);
      set({
        alerts: page.content.map(toLocal),
        count: page.content.filter((a) => a.status === 'ACTIVE').length,
        isLoading: false,
      });
    } catch (err: any) {
      const msg =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        err.message ||
        'Failed to load alerts';
      set({ error: msg, isLoading: false });
      throw new Error(msg);
    }
  },

  fetchCount: async () => {
    try {
      const c = await alertsApi.count();
      set({ count: c });
    } catch {
      // silencieux : le badge n'est pas critique
    }
  },

  acknowledgeAlert: async (id) => {
    try {
      const updated = await alertsApi.acknowledge(id);
      set((state) => ({
        alerts: state.alerts.map((a) => (a.id === id ? toLocal(updated) : a)),
        count: Math.max(0, state.count - 1),
      }));
    } catch (err: any) {
      const msg = err.response?.data?.detail || err.message || 'Failed to acknowledge';
      set({ error: msg });
      throw new Error(msg);
    }
  },

  resolveAlert: async (id) => {
    try {
      const updated = await alertsApi.resolve(id);
      set((state) => ({
        alerts: state.alerts.map((a) => (a.id === id ? toLocal(updated) : a)),
        count: Math.max(0, state.count - 1),
      }));
    } catch (err: any) {
      const msg = err.response?.data?.detail || err.message || 'Failed to resolve';
      set({ error: msg });
      throw new Error(msg);
    }
  },

  deleteAlert: async (id) => {
    try {
      await alertsApi.delete(id);
      set((state) => ({
        alerts: state.alerts.filter((a) => a.id !== id),
        count: Math.max(0, state.count - 1),
      }));
    } catch (err: any) {
      const msg = err.response?.data?.detail || err.message || 'Failed to delete';
      set({ error: msg });
      throw new Error(msg);
    }
  },
}));