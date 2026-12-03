import { create } from 'zustand';
import {
  productsApi,
  ProductResponse,
  CreateProductPayload,
  ProductListParams,
} from '../../../api/products.api';
import type {
  Product,
  CreateProductInput,
  ProductCategory,
  ProductUnit,
} from '../types/products.types';

// ============================================================
// Mappers API → local (pour ne pas toucher aux écrans existants)
// ============================================================
const mapCategory = (c: string): Exclude<ProductCategory, 'All'> => {
  const map: Record<string, Exclude<ProductCategory, 'All'>> = {
    BEVERAGES: 'Beverages',
    ORGANIC: 'Organic',
    PACKAGING: 'Packaging',
    DAIRY: 'Dairy',
    EQUIPMENT: 'Equipment',
  };
  return map[c] ?? 'Beverages';
};

const mapUnit = (u: string): ProductUnit => {
  const map: Record<string, ProductUnit> = {
    PCS: 'pcs',
    KG: 'kg',
    G: 'kg',
    L: 'L',
    ML: 'L',
    BOX: 'box',
    PACK: 'box',
  };
  return map[u] ?? 'pcs';
};

const mapCategoryToApi = (c: Exclude<ProductCategory, 'All'>): any => {
  const map: Record<string, string> = {
    Beverages: 'BEVERAGES',
    Organic: 'ORGANIC',
    Packaging: 'PACKAGING',
    Dairy: 'DAIRY',
    Equipment: 'EQUIPMENT',
  };
  return map[c] ?? 'BEVERAGES';
};

const mapUnitToApi = (u: ProductUnit): string => {
  const map: Record<ProductUnit, string> = {
    pcs: 'PCS',
    kg: 'KG',
    L: 'L',
    box: 'BOX',
  };
  return map[u] ?? 'PCS';
};

const toLocalProduct = (r: ProductResponse): Product => ({
  id: r.id,
  name: r.name,
  sku: r.sku,
  category: mapCategory(r.category),
  description: r.description ?? '',
  purchasePrice: Number(r.purchasePrice),
  sellingPrice: Number(r.sellingPrice),
  quantity: Number(r.currentQuantity),
  minStock: Number(r.minThreshold),
  unit: mapUnit(r.unit),
  imageUri: r.imageUrl ?? undefined,
  createdAt: r.createdAt,
});

const toApiPayload = (input: CreateProductInput): CreateProductPayload => ({
  name: input.name,
  sku: input.sku,
  barcode: null,
  description: input.description,
  imageUrl: input.imageUri ?? null,
  purchasePrice: input.purchasePrice,
  sellingPrice: input.sellingPrice,
  currentQuantity: input.quantity,
  minThreshold: input.minStock,
  unit: mapUnitToApi(input.unit) as any,
  category: mapCategoryToApi(input.category) as any,
});

// ============================================================
// Store
// ============================================================
interface ProductsState {
  products: Product[];
  isLoading: boolean;
  error: string | null;

  fetchProducts: (params?: ProductListParams) => Promise<void>;
  getById: (id: string) => Product | undefined;
  addProduct: (input: CreateProductInput) => Promise<Product>;
  updateProduct: (id: string, input: CreateProductInput) => Promise<Product>;
  removeProduct: (id: string) => Promise<void>;
}

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  isLoading: false,
  error: null,

  fetchProducts: async (params = { size: 100 }) => {
    set({ isLoading: true, error: null });
    try {
      const page = await productsApi.list(params);
      set({
        products: page.content.map(toLocalProduct),
        isLoading: false,
      });
    } catch (err: any) {
      const msg =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        err.message ||
        'Failed to load products';
      set({ error: msg, isLoading: false });
      throw new Error(msg);
    }
  },

  getById: (id) => get().products.find((p) => p.id === id),

  addProduct: async (input) => {
    set({ error: null });
    try {
      const created = await productsApi.create(toApiPayload(input));
      const local = toLocalProduct(created);
      set((state) => ({ products: [local, ...state.products] }));
      return local;
    } catch (err: any) {
      const msg = err.response?.data?.detail || err.message || 'Failed to create product';
      set({ error: msg });
      throw new Error(msg);
    }
  },

  updateProduct: async (id, input) => {
    set({ error: null });
    try {
      const updated = await productsApi.update(id, toApiPayload(input));
      const local = toLocalProduct(updated);
      set((state) => ({
        products: state.products.map((p) => (p.id === id ? local : p)),
      }));
      return local;
    } catch (err: any) {
      const msg = err.response?.data?.detail || err.message || 'Failed to update product';
      set({ error: msg });
      throw new Error(msg);
    }
  },

  removeProduct: async (id) => {
    set({ error: null });
    try {
      await productsApi.delete(id);
      set((state) => ({ products: state.products.filter((p) => p.id !== id) }));
    } catch (err: any) {
      const msg = err.response?.data?.detail || err.message || 'Failed to delete product';
      set({ error: msg });
      throw new Error(msg);
    }
  },
}));