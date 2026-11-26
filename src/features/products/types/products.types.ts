
export type ProductCategory =
  | 'All'
  | 'Beverages'
  | 'Organic'
  | 'Packaging'
  | 'Dairy'
  | 'Equipment';

export type ProductUnit = 'pcs' | 'kg' | 'L' | 'box';

export interface StockStatusInfo {
  label: 'In Stock' | 'Low Stock' | 'Out of Stock';
  color: string;
  background: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: Exclude<ProductCategory, 'All'>;
  description: string;
  purchasePrice: number;
  sellingPrice: number;
  quantity: number;
  minStock: number;
  unit: ProductUnit;
  imageUri?: string;
  createdAt: string;
}

export interface ProductDisplay {
  id: string;
  name: string;
  sku: string;
  category: Exclude<ProductCategory, 'All'>;
  description: string;
  purchasePrice: number;
  sellingPrice: number;
  quantity: number;
  minStock: number;
  unit: ProductUnit;
  imageUri?: string;
  price: number;
  createdAt: string;
}

export interface CreateProductInput {
  name: string;
  sku: string;
  category: Exclude<ProductCategory, 'All'>;
  description: string;
  purchasePrice: number;
  sellingPrice: number;
  quantity: number;
  minStock: number;
  unit: ProductUnit;
  imageUri?: string;
}

export type StockStatus =
  | 'In Stock'
  | 'Low Stock'
  | 'Out of Stock';

export const getStockStatus = (
  quantity: number,
  minStock: number,
): StockStatus => {
  if (quantity <= 0) return 'Out of Stock';
  if (quantity <= minStock) return 'Low Stock';
  return 'In Stock';
};
