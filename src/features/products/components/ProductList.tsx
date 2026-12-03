import React from 'react';
import { FlatList, ListRenderItem } from 'react-native';
import { Product } from '../types/products.types';
import ProductCard from './ProductCard';
import ProductsEmptyState from './ProductsEmptyState';

interface Props {
  products: Product[];
  onProductPress: (product: Product) => void;
  onClearFilters: () => void;
  ListHeaderComponent?: React.ReactElement;
  refreshControl?: React.ReactElement;
}

export default function ProductList({
  products,
  onProductPress,
  onClearFilters,
  ListHeaderComponent,
  refreshControl,
}: Props) {
  const renderItem: ListRenderItem<Product> = ({ item }) => (
    <ProductCard product={item} onPress={() => onProductPress(item)} />
  );

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={<ProductsEmptyState onClearFilters={onClearFilters} />}
      contentContainerStyle={{ paddingBottom: 100, gap: 12 }} // padding pour le FAB
      showsVerticalScrollIndicator={false}
      refreshControl={refreshControl}
    />
  );
}