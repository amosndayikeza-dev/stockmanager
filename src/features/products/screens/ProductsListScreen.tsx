import React, { useState, useMemo } from 'react';
import { View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus } from 'lucide-react-native';

import ProductsHeader from '../components/ProductsHeader';
import ProductSearchBar from '../components/ProductSearchBar';
import ProductCategoryFilter from '../components/ProductCategoryFilter';
import ProductsList from '../components/ProductList';

import { useProductsStore } from '../store/products.store';
import type { ProductsListScreenProps } from '../navigation/types';

export default function ProductsListScreen({ navigation }: ProductsListScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const products = useProductsStore((state) => state.products);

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
        ListHeaderComponent={
          <View className="px-4 pt-4 pb-2">
            {/* ✅ Ajout de la fonction pour naviguer vers l'historique */}
            <ProductsHeader 
              onScanPress={() => {}} 
              onHistoryPress={() => navigation.navigate('StockMovements')} 
            />
            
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

      {/* FAB - Floating Action Button */}
      <View 
        style={{ position: 'absolute', bottom: 30, right: 24, zIndex: 10 }} 
        pointerEvents="box-none"
      >
        <Pressable
          onPress={() => navigation.navigate('AddProduct')}
          className="absolute bottom-8 right-6 items-center justify-center rounded-full bg-[#14532D] border-2 border-white shadow-lg"
          style={{
            width: 64,
            height: 64,
            elevation: 10,
            zIndex: 9999,
          }}
        >
          <Plus size={32} color="#FFFFFF" strokeWidth={3} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}