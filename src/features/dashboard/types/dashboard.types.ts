import type React from 'react';

export interface DashboardKpi {
  totalActiveProducts: number;
  totalStockValue: number;
  inStockCount: number;
  lowStockCount: number;
  outOfStockCount: number;
  openAlerts: number;
  movementsToday: number;
}

export interface StockStatusCount {
  status: 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK';
  count: number;
}

export interface TopProduct {
  id: string;
  name: string;
  sku: string;
  currentQuantity: number;
  purchasePrice: number;
  stockValue: number;
}

export type MovementType = 'IN' | 'OUT' | 'ADJUSTMENT';

export interface RecentMovement {
  id: string;
  productId: string;
  type: MovementType;
  quantity: number;
  quantityBefore: number;
  quantityAfter: number;
  reason: string | null;
  createdAt: string;
}

export interface DailyTrend {
  date: string;
  count: number;
  totalIn: number;
  totalOut: number;
}

export interface DashboardOverview {
  kpi: DashboardKpi;
  stockStatus: StockStatusCount[];
  topProducts: TopProduct[];
  recentMovements: RecentMovement[];
  weeklyTrend: DailyTrend[];
  generatedAt: string;
}

// ============================================================
// Types pour les composants UI du dashboard
// ============================================================

export type ActivityType = 'positive' | 'negative' | 'danger';

export interface ActivityItemData {
  id: string;
  name: string;
  action: string;
  time: string;
  quantity: string;
  type: ActivityType;
}

export interface StatisticItem {
  id: string;
  title: string;
  value: string;
  description: string;
  icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
  color: string;
  background: string;
}