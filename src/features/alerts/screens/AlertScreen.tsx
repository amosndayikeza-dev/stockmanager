import React from 'react';
import { View, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { AlertTriangle, CheckCircle2 } from 'lucide-react-native';

import { AppText } from '../../../components/ui';
import { useProductsStore } from '../../products/store/products.store';
import ProductCard from '../../products/components/ProductCard';

export default function AlertsScreen() {
  const navigation = useNavigation<any>();
  const products = useProductsStore((state) => state.products);

  // Filtrer les produits critiques (Rupture ou Stock faible)
  const criticalProducts = products.filter(
    (p) => p.quantity === 0 || p.quantity <= p.minStock
  );

  return (
    <SafeAreaView className="flex-1 bg-[#F8FAF5]" edges={['top']}>
      {/* Header - CustomHeader du Design System */}
      <View className="h-[56px] flex-row items-center justify-center px-4 bg-white border-b border-[#E5E7EB]">
        <AppText variant="titleMd" color="primary">Alerts</AppText>
      </View>

      <FlatList
        data={criticalProducts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 100 }}
        ListHeaderComponent={
          criticalProducts.length > 0 ? (
            <View 
              className="mb-2 p-4 rounded-[12px] flex-row items-center gap-3 border border-[#FDE68A]"
              style={{ backgroundColor: '#FEF3C7' }} // Warning Amber Orange Light
            >
              <AlertTriangle size={24} color="#F59E0B" strokeWidth={2} />
              <AppText variant="bodyMd" style={{ color: '#B45309', flex: 1 }}>
                You have <AppText variant="labelLg" style={{ color: '#B45309' }}>{criticalProducts.length}</AppText> product(s) requiring attention.
              </AppText>
            </View>
          ) : undefined
        }
        renderItem={({ item }) => (
          <ProductCard 
            product={item} 
            onPress={() => navigation.navigate('Products', { 
              screen: 'ProductDetails', 
              params: { productId: item.id } 
            })} 
          />
        )}
        ListEmptyComponent={
          <View className="items-center justify-center py-20 px-6">
            {/* EmptyState du Design System */}
            <View 
              className="h-[80px] w-[80px] rounded-full items-center justify-center mb-6"
              style={{ backgroundColor: '#D1FAE5' }} // Light Green
            >
              <CheckCircle2 size={48} color="#059669" strokeWidth={1.75} /> {/* Secondary Emerald Green */}
            </View>
            
            <AppText variant="titleMd" className="text-center mb-2">
              All stock levels are healthy!
            </AppText>
            
            <AppText variant="bodyMd" color="textSecondary" className="text-center">
              No low stock or out of stock items found. Keep up the good work!
            </AppText>
          </View>
        }
      />
    </SafeAreaView>
  );
}