import React from 'react';
import { View, Pressable, Image } from 'react-native';
import { AppText } from '../../../components/ui';
import { Product } from '../types/products.types';
import { Package } from 'lucide-react-native';

interface Props {
  product: Product;
  onPress: () => void;
}

export default function ProductCard({ product, onPress }: Props) {
  // Logique du badge de stock selon le DESIGN.md
  const getStockBadge = () => {
    if (product.quantity === 0) {
      return { label: 'Out of Stock', bg: 'bg-[#FEE2E2]', text: 'text-[#DC2626]' };
    }
    if (product.quantity <= product.minStock) {
      return { label: 'Low Stock', bg: 'bg-[#FEF3C7]', text: 'text-[#F59E0B]' };
    }
    return { label: 'In Stock', bg: 'bg-[#D1FAE5]', text: 'text-[#16A34A]' };
  };

  const badge = getStockBadge();

  return (
    <Pressable
      onPress={onPress}
      className="bg-white rounded-[14px] p-4 flex-row items-center border border-[#E5E7EB] shadow-sm"
      style={{ elevation: 1, shadowColor: '#14532D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8 }}
    >
      {/* Thumbnail */}
      <View className="h-16 w-16 rounded-xl bg-[#F8FAF5] items-center justify-center overflow-hidden border border-[#E5E7EB]">
        {product.imageUri ? (
          <Image source={{ uri: product.imageUri }} className="h-full w-full" resizeMode="cover" />
        ) : (
          <Package size={24} color="#059669" />
        )}
      </View>

      {/* Infos */}
      <View className="flex-1 ml-4 justify-center">
        <View className="flex-row justify-between items-start mb-1">
          <AppText variant="titleMd" color="primary" numberOfLines={1} className="flex-1 mr-2">
            {product.name}
          </AppText>
          <View className={`px-2 py-1 rounded-full ${badge.bg}`}>
            <AppText variant="labelSm" style={{ color: badge.text }} className="font-semibold">
              {badge.label}
            </AppText>
          </View>
        </View>

        <AppText variant="bodySm" color="textSecondary" className="mb-2">
          {product.sku} • {product.category}
        </AppText>

        <View className="flex-row justify-between items-center">
          <AppText variant="titleSm" color="primary" style={{ fontVariant: ['tabular-nums'] }}>
            {product.sellingPrice.toFixed(2)} FBU
          </AppText>
          <AppText variant="bodySm" color="textSecondary">
            Qty: <AppText variant="titleSm" style={{ fontVariant: ['tabular-nums'] }}>{product.quantity}</AppText> {product.unit}
          </AppText>
        </View>
      </View>
    </Pressable>
  );
}