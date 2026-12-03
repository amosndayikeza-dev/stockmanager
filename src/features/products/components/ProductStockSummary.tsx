
import React from 'react';
import { View } from 'react-native';

import { AppCard, AppText } from '../../../components/ui';

import {
  Product,
  getStockStatus,
} from '../types/products.types';

import { TrendingUp } from 'lucide-react-native';

interface Props {
  product: Product;
}

export default function ProductStockSummary({
  product,
}: Props) {
  const status = getStockStatus(
    product.quantity,
    product.minStock,
  );

  const margin =
    product.sellingPrice > 0
      ? ((product.sellingPrice - product.purchasePrice) /
          product.sellingPrice) *
        100
      : 0;

  const progress =
    product.minStock > 0
      ? Math.min(
          100,
          (product.quantity / (product.minStock * 3)) * 100,
        )
      : product.quantity > 0
        ? 100
        : 0;

  const stockColor =
    status === 'Out of Stock'
      ? '#DC2626'
      : status === 'Low Stock'
        ? '#D97706'
        : '#059669';

  return (
    <AppCard padding="lg">
      <View className="mb-4 flex-row items-center justify-between">
        <AppText variant="titleMd">
          Stock & Pricing
        </AppText>

        <View className="flex-row items-center gap-1 rounded-full bg-green-100 px-2 py-1">
          <TrendingUp size={13} color="#14532D" />

          <AppText variant="labelSm" color="primary">
            {margin.toFixed(0)}% Margin
          </AppText>
        </View>
      </View>

      {/* Stock health */}
      <View className="rounded-xl bg-[#EDF5EC] p-4">
        <View className="mb-3 flex-row justify-between">
          <AppText variant="bodySm" color="textSecondary">
            Stock Health
          </AppText>

          <AppText variant="labelMd" color="primary">
            {product.quantity} / {product.minStock} min
          </AppText>
        </View>

        <View className="h-2 overflow-hidden rounded-full bg-white">
          <View
            className="h-full rounded-full"
            style={{
              width: `${progress}%`,
              backgroundColor: stockColor,
            }}
          />
        </View>
      </View>

      {/* Statistics */}
      <View className="mt-4 flex-row flex-wrap gap-3">
        <View className="w-[48%] flex-1 rounded-xl bg-[#F1F5F0] p-3">
          <AppText variant="bodySm" color="textSecondary">
            Current Quantity
          </AppText>

          <AppText variant="headlineSm">
            {product.quantity} {product.unit}
          </AppText>
        </View>

        <View className="w-[48%] flex-1 rounded-xl bg-[#F1F5F0] p-3">
          <AppText variant="bodySm" color="textSecondary">
            Min. Threshold
          </AppText>

          <AppText variant="headlineSm">
            {product.minStock} {product.unit}
          </AppText>
        </View>

        <View className="w-[48%] flex-1 rounded-xl bg-[#F1F5F0] p-3">
          <AppText variant="bodySm" color="textSecondary">
            Purchase Price
          </AppText>

          <AppText variant="headlineSm">
            {product.purchasePrice.toFixed(2)} FBU
          </AppText>
        </View>

        <View className="w-[48%] flex-1 rounded-xl bg-green-100 p-3">
          <AppText variant="bodySm" color="primary">
            Selling Price
          </AppText>

          <AppText variant="headlineSm" color="primary">
            {product.sellingPrice.toFixed(2)} FBU
          </AppText>
        </View>
      </View>
    </AppCard>
  );
}
