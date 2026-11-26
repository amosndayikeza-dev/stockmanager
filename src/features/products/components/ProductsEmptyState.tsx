import React from 'react';
import { View } from 'react-native';
import { PackageSearch } from 'lucide-react-native';
import { AppText, AppButton } from '../../../components/ui';

interface Props {
  onClearFilters: () => void;
}

export default function ProductsEmptyState({ onClearFilters }: Props) {
  return (
    <View className="items-center justify-center py-12 px-4">
      <View className="h-[80px] w-[80px] rounded-full bg-[#D1FAE5] items-center justify-center mb-4">
        <PackageSearch size={40} color="#059669" />
      </View>
      <AppText variant="titleMd" className="mb-2 text-center">
        No products found
      </AppText>
      <AppText variant="bodyMd" color="textSecondary" className="text-center mb-6">
        We couldn't find any products matching your search or filters.
      </AppText>
      <AppButton variant="secondary" onPress={onClearFilters}>
        Clear Filters
      </AppButton>
    </View>
  );
}