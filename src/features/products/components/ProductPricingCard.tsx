
import React from 'react';
import { View } from 'react-native';
import { AppCard, AppText } from '../../../components/ui';
import ProductFormField from './ProductFormField';
import { DollarSign } from 'lucide-react-native';

interface Props {
  purchasePrice: string;
  sellingPrice: string;
  onPurchaseChange: (value: string) => void;
  onSellingChange: (value: string) => void;
}

export default function ProductPricingCard({
  purchasePrice,
  sellingPrice,
  onPurchaseChange,
  onSellingChange,
}: Props) {
  const purchase = Number(purchasePrice);
  const selling = Number(sellingPrice);

  const margin =
    purchase >= 0 && selling > 0
      ? ((selling - purchase) / selling) * 100
      : null;

  return (
    <AppCard padding="lg">
      <View className="mb-5 flex-row items-center gap-3">
        <View className="h-9 w-9 items-center justify-center rounded-xl bg-green-100">
          <DollarSign size={19} color="#14532D" />
        </View>

        <AppText variant="titleMd">
          Pricing
        </AppText>

        <View className="flex-1" />

        {margin !== null && (
          <View className="rounded-full bg-green-100 px-3 py-1">
            <AppText variant="labelSm" color="primary">
              {margin.toFixed(0)}% margin
            </AppText>
          </View>
        )}
      </View>

      <View className="gap-5">
        <ProductFormField
          label="Purchase Price (FBU)"
          value={purchasePrice}
          onChangeText={onPurchaseChange}
          placeholder="0.00"
          keyboardType="decimal-pad"
        />

        <ProductFormField
          label="Selling Price (FBU)"
          value={sellingPrice}
          onChangeText={onSellingChange}
          placeholder="0.00"
          keyboardType="decimal-pad"
        />
      </View>
    </AppCard>
  );
}
