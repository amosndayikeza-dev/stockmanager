
import React from 'react';
import { View, Pressable } from 'react-native';

import { AppCard, AppText } from '../../../components/ui';
import ProductFormField from './ProductFormField';
import { ProductUnit } from '../types/products.types';
import { Package } from 'lucide-react-native';

interface Props {
  quantity: string;
  minStock: string;
  unit: ProductUnit;
  onQuantityChange: (value: string) => void;
  onMinStockChange: (value: string) => void;
  onUnitChange: (value: ProductUnit) => void;
}

const units: ProductUnit[] = ['pcs', 'kg', 'L', 'box'];

export default function ProductStockForm({
  quantity,
  minStock,
  unit,
  onQuantityChange,
  onMinStockChange,
  onUnitChange,
}: Props) {
  return (
    <AppCard padding="lg">
      <View className="mb-5 flex-row items-center gap-3">
        <View className="h-9 w-9 items-center justify-center rounded-xl bg-green-100">
          <Package size={19} color="#14532D" />
        </View>

        <AppText variant="titleMd">
          Stock & Units
        </AppText>
      </View>

      <View className="flex-row gap-3">
        <View className="flex-1">
          <ProductFormField
            label="Initial Stock"
            value={quantity}
            onChangeText={onQuantityChange}
            placeholder="0"
            keyboardType="numeric"
          />
        </View>

        <View className="flex-1">
          <ProductFormField
            label="Min. Threshold"
            value={minStock}
            onChangeText={onMinStockChange}
            placeholder="5"
            keyboardType="numeric"
          />
        </View>
      </View>

      <View className="mt-5 gap-3">
        <AppText variant="labelMd">
          Unit of Measurement
        </AppText>

        <View className="flex-row gap-2">
          {units.map((item) => {
            const selected = item === unit;

            return (
              <Pressable
                key={item}
                onPress={() => onUnitChange(item)}
                className={`flex-1 items-center rounded-full py-3 ${
                  selected ? 'bg-green-800' : 'bg-[#F1F5F0]'
                }`}
              >
                <AppText
                  variant="labelMd"
                  color={selected ? 'textInverse' : 'textSecondary'}
                >
                  {item}
                </AppText>
              </Pressable>
            );
          })}
        </View>

        <AppText variant="bodySm" color="textSecondary">
          Low stock alerts trigger when quantity drops below the threshold.
        </AppText>
      </View>
    </AppCard>
  );
}
