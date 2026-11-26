import React from 'react';
import { View } from 'react-native';
import { AppCard, AppText } from '../../../components/ui';
import { Product } from '../types/products.types';
import { FileText } from 'lucide-react-native';

interface Props {
  product: Product;
}

export default function ProductInformationCard({ product }: Props) {
  return (
    <AppCard padding="lg">
      <View className="mb-4 flex-row items-center gap-2">
        <FileText size={19} color="#059669" />
        <AppText variant="titleMd" color="primary">
          Description
        </AppText>
      </View>

      <AppText variant="bodyMd" color="textSecondary">
        {product.description || 'No description available.'}
      </AppText>

      {/* Séparateur exact du Design System */}
      <View className="my-4 h-px bg-[#E5E7EB]" />

      <AppText variant="titleMd" color="primary">
        Product Information
      </AppText>

      <View className="mt-4 gap-4">
        <InformationRow label="Product Name" value={product.name} />
        <InformationRow label="SKU / Reference" value={product.sku} />
        <InformationRow label="Category" value={product.category} />
        <InformationRow label="Unit" value={product.unit} />
        <InformationRow
          label="Created At"
          value={new Date(product.createdAt).toLocaleDateString()}
        />
      </View>
    </AppCard>
  );
}

function InformationRow({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-row items-center justify-between gap-3">
      <AppText variant="bodySm" color="textSecondary">
        {label}
      </AppText>
      <View className="flex-1">
        <AppText variant="labelMd" align="right" numberOfLines={2} color="primary">
          {value}
        </AppText>
      </View>
    </View>
  );
}