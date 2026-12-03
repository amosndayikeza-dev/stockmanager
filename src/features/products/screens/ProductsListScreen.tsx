import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { View, Pressable, ActivityIndicator, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, AlertCircle } from 'lucide-react-native';

import ProductsHeader from '../components/ProductsHeader';
import ProductSearchBar from '../components/ProductSearchBar';
import ProductCategoryFilter from '../components/ProductCategoryFilter';
import ProductsList from '../components/ProductList';
import { AppText } from '../../../components/ui';

import { useProductsStore } from '../store/products.store';
import type { ProductsListScreenProps } from '../navigation/types';

export default function ProductsListScreen({ navigation }: ProductsListScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [refreshing, setRefreshing] = useState(false);

  //  Récupération via le store (qui appelle maintenant l'API)
  const products = useProductsStore((s) => s.products);
  const isLoading = useProductsStore((s) => s.isLoading);
  const error = useProductsStore((s) => s.error);
  const fetchProducts = useProductsStore((s) => s.fetchProducts);

  //  Chargement au montage
  useEffect(() => {
    fetchProducts().catch(() => {
      /* erreur déjà dans le store */
    });
  }, []);

  // Pull-to-refresh
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await fetchProducts();
    } finally {
      setRefreshing(false);
    }
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  // État de chargement initial
  if (isLoading && products.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-[#F8FAF5] items-center justify-center" edges={['top']}>
        <ActivityIndicator size="large" color="#14532D" />
        <AppText variant="bodyMd" color="textSecondary" className="mt-4">
          Loading products...
        </AppText>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#F8FAF5]" edges={['top']}>
      <ProductsList
        products={filteredProducts}
        onProductPress={(product) =>
          navigation.navigate('ProductDetails', { productId: product.id })
        }
        onClearFilters={() => {
          setSearchQuery('');
          setSelectedCategory('All');
        }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#14532D"
          />
        }
        ListHeaderComponent={
          <View className="px-4 pt-4 pb-2">
            <ProductsHeader
              onScanPress={() => {}}
              onHistoryPress={() => navigation.navigate('StockMovements')}
            />

            {/* Bandeau d'erreur */}
            {error && (
              <View className="mt-3 p-3 bg-[#FEE2E2] rounded-lg border border-[#FCA5A5] flex-row items-center gap-2">
                <AlertCircle size={18} color="#DC2626" />
                <AppText variant="bodySm" style={{ color: '#DC2626', flex: 1 }}>
                  {error}
                </AppText>
              </View>
            )}

            <View className="mt-5">
              <ProductSearchBar
                value={searchQuery}
                onChangeText={setSearchQuery}
                onFilterPress={() => {}}
              />
            </View>

            <View className="mt-4 mb-2">
              <ProductCategoryFilter
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </View>
          </View>
        }
      />

      {/* FAB */}
      <View style={{ position: 'absolute', bottom: 30, right: 24, zIndex: 10 }} pointerEvents="box-none">
        <Pressable
          onPress={() => navigation.navigate('AddProduct')}
          className="absolute bottom-8 right-6 items-center justify-center rounded-full bg-[#14532D] border-2 border-white shadow-lg"
          style={{ width: 64, height: 64, elevation: 10, zIndex: 9999 }}
        >
          <Plus size={32} color="#FFFFFF" strokeWidth={3} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}