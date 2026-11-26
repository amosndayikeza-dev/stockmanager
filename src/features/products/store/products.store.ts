
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { Product, CreateProductInput } from '../types/products.types';
import { initialProducts } from '../data/products.data';

interface ProductsState {
  products: Product[];

  addProduct: (input: CreateProductInput) => Product;
  updateProduct: (id: string, input: CreateProductInput) => void;
  removeProduct: (id: string) => void;
}

export const useProductsStore = create<ProductsState>()(
  persist(
    (set) => ({
      products: initialProducts,

      addProduct: (input) => {
        const product: Product = {
          ...input,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          products: [product, ...state.products],
        }));

        return product;
      },

      updateProduct: (id, input) => {
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id ? { ...product, ...input } : product), //remplace les anciennes donnees par les nouvelles
        }));
      },

      removeProduct: (id) => {
        set((state) => ({
          products: state.products.filter(
            (product) => product.id !== id,
          ),
        }));
      },
    }),
    {
      name: 'stockmanager-products',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
