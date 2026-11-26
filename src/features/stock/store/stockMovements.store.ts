import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useProductsStore } from '../../products/store/products.store';
import type { StockMovement, MovementType, MovementReason } from '../types/stock.types';

interface CreateMovementInput {
  productId: string;
  productName: string;
  type: MovementType;
  reason: MovementReason;
  quantity: number;
  referenceDocument?: string;
  notes?: string;
}

interface StockMovementsState {
  movements: StockMovement[];
  addMovement: (input: CreateMovementInput) => void;
}

export const useStockMovementsStore = create<StockMovementsState>()(
  persist(
    (set) => ({
      movements: [],

      addMovement: (input) => {
        const productsStore = useProductsStore.getState();
        const product = productsStore.products.find((p) => p.id === input.productId);

        if (!product) return;

        const stockBefore = product.quantity;
        // Règle métier : IN ajoute, OUT soustrait, ADJUSTMENT remplace
        let stockAfter = stockBefore;
        if (input.type === 'IN') stockAfter += input.quantity;
        if (input.type === 'OUT') stockAfter -= input.quantity;
        if (input.type === 'ADJUSTMENT') stockAfter = input.quantity;

        // Sécurité : Pas de stock négatif
        if (stockAfter < 0) stockAfter = 0;

        // 1. Enregistrer le mouvement
        const movement: StockMovement = {
          ...input,
          id: Date.now().toString(),
          stockBefore,
          stockAfter,
          createdAt: new Date().toISOString(),
        };

        // 2. Mettre à jour le produit dans le store Produits
        productsStore.updateProduct(product.id, {
          ...product,
          quantity: stockAfter,
        });

        // 3. Ajouter à l'historique
        set((state) => ({
          movements: [movement, ...state.movements],
        }));
      },
    }),
    {
      name: 'stockmanager-movements',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);