import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SettingsState {
  storeName: string;
  currency: string;
  lowStockAlertsEnabled: boolean;
  outOfStockAlertsEnabled: boolean;
  updateSettings: (settings: Partial<Omit<SettingsState, 'updateSettings'>>) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      storeName: 'My Botanical Store',
      currency: 'EUR',
      lowStockAlertsEnabled: true,
      outOfStockAlertsEnabled: true,

      updateSettings: (newSettings) => {
        set((state) => ({ ...state, ...newSettings }));
      },
    }),
    {
      name: 'stockmanager-settings',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);