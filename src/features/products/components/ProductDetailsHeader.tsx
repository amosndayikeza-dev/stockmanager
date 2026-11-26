import React from 'react';
import { View, Image } from 'react-native';
import { AppText } from '../../../components/ui';
import { Product, getStockStatus } from '../types/products.types';
import { Package } from 'lucide-react-native';

interface Props {
  product: Product;
}

export default function ProductDetailsHeader({ product }: Props) {
  const status = getStockStatus(product.quantity, product.minStock);

  // Couleurs exactes du Design System
  const statusStyle = {
    'In Stock': 'bg-[#D1FAE5]',
    'Low Stock': 'bg-[#FEF3C7]',
    'Out of Stock': 'bg-[#FEE2E2]',
  };

  const statusColor = {
    'In Stock': 'success' as const,
    'Low Stock': 'warning' as const,
    'Out of Stock': 'danger' as const,
  };

  return (
    <View className="gap-4">
      <View className="h-64 overflow-hidden rounded-2xl bg-[#F8FAF5] border border-[#E5E7EB]">
        {product.imageUri ? (
          <Image
            source={{ uri: product.imageUri }}
            className="h-full w-full"
            resizeMode="cover"
          />
        ) : (
          <View className="flex-1 items-center justify-center">
            <Package size={65} color="#14532D" />
          </View>
        )}

        {/* Badge Catégorie */}
        <View className="absolute left-3 top-3 rounded-full bg-white px-3 py-2 border border-[#E5E7EB]">
          <AppText variant="labelMd" color="primary">
            {product.category}
          </AppText>
        </View>

        {/* Badge Statut Stock */}
        <View className="absolute right-3 top-3">
          <View className={`rounded-full px-3 py-2 ${statusStyle[status]}`}>
            <AppText variant="labelSm" color={statusColor[status]} className="font-semibold">
              {status}
            </AppText>
          </View>
        </View>

        {/* Badge SKU */}
        <View className="absolute bottom-3 right-3 rounded-lg bg-white px-3 py-2 border border-[#E5E7EB]">
          <AppText variant="labelMd" color="primary">
            {product.sku}
          </AppText>
        </View>
      </View>

      <View className="gap-2">
        <AppText variant="headlineMd" color="primary">
          {product.name}
        </AppText>

        <AppText variant="bodySm" color="textSecondary">
          SKU: {product.sku}
        </AppText>
      </View>
    </View>
  );
}