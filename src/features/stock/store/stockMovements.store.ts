import { create } from 'zustand';
import {
  stockApi,
  MovementResponse,
  CreateMovementPayload,
  MovementListParams,
} from '../../../api/stock.api';
import type { StockMovement, MovementType, MovementReason } from '../types/stock.types';
import { useProductsStore } from '../../products/store/products.store';

// ============================================================
// Mapper API → local (compatible avec tes types existants)
// ============================================================
const mapType = (t: string): MovementType => t as MovementType;
const mapReason = (r: string): MovementReason => r as MovementReason;

const toLocalMovement = (r: MovementResponse): StockMovement => ({
  id: r.id,
  productId: r.productId,
  productName: r.productName,
  type: mapType(r.type),
  reason: mapReason(r.reason),
  quantity: Number(r.quantity),
  stockBefore: Number(r.stockBefore),
  stockAfter: Number(r.stockAfter),
  referenceDocument: r.referenceDocument ?? undefined,
  notes: r.notes ?? undefined,
  createdAt: r.createdAt,
});

// ============================================================
// Store
// ============================================================
interface StockMovementsState {
  movements: StockMovement[];
  isLoading: boolean;
  isSubmitting: boolean;
  error: string | null;

  fetchMovements: (params?: MovementListParams) => Promise<void>;
  addMovement: (input: CreateMovementPayload) => Promise<StockMovement>;
}

export const useStockMovementsStore = create<StockMovementsState>((set) => ({
  movements: [],
  isLoading: false,
  isSubmitting: false,
  error: null,

  fetchMovements: async (params = { size: 100 }) => {
    set({ isLoading: true, error: null });
    try {
      const page = await stockApi.list(params);
      set({
        movements: page.content.map(toLocalMovement),
        isLoading: false,
      });
    } catch (err: any) {
      const msg =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        err.message ||
        'Failed to load movements';
      set({ error: msg, isLoading: false });
      throw new Error(msg);
    }
  },

  addMovement: async (input) => {
    set({ isSubmitting: true, error: null });
    try {
      const created = await stockApi.create(input);
      const local = toLocalMovement(created);

      // 1. Ajouter le mouvement en tête de liste
      set((state) => ({
        movements: [local, ...state.movements],
        isSubmitting: false,
      }));

      // 2. Recharger les produits (le backend a mis à jour leur quantité)
      await useProductsStore.getState().fetchProducts().catch(() => {
        /* silencieux : la quantité visible sera corrigée au prochain fetch */
      });

      return local;
    } catch (err: any) {
      const msg =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        err.message ||
        'Failed to record movement';
      set({ error: msg, isSubmitting: false });
      throw new Error(msg);
    }
  },
}));