import React from 'react';
import { View, ScrollView, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Package } from 'lucide-react-native';

import { AppText } from '../../../components/ui';
import ProductDetailsHeader from '../components/ProductDetailsHeader';
import ProductStockSummary from '../components/ProductStockSummary';
import ProductInformationCard from '../components/ProductInformationCard';
import ProductActions from '../components/ProductActions';

import { useProductsStore } from '../store/products.store';
import type { ProductDetailsScreenProps } from '../navigation/types';

export default function ProductDetailsScreen({ navigation, route }: ProductDetailsScreenProps) {
  const { productId } = route.params;

  const product = useProductsStore((state) =>
    state.products.find((item) => item.id === productId)
  );

  const removeProduct = useProductsStore((state) => state.removeProduct);

    const handleDelete = () => {
    Alert.alert(
      'Delete Product',
      `Are you sure you want to remove ${product?.name} from your inventory? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            removeProduct(productId); // ✅ Supprime du store Zustand
            navigation.goBack();      // ✅ Retourne à la liste
          },
        },
      ]
    );
  };

  const handleEdit = () => {
    navigation.navigate('EditProduct', { productId });
  };
  
  if (!product) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-[#F8FAF5] px-6">
        <Package size={48} color="#14532D" />
        <AppText variant="headlineSm" style={{ marginTop: 16 }}>Product not found</AppText>
        <AppText variant="bodySm" color="textSecondary" align="center" style={{ marginTop: 8 }}>
          This product may have been deleted or is no longer available.
        </AppText>
        <Pressable onPress={() => navigation.goBack()} className="mt-6 rounded-xl bg-[#14532D] px-6 py-3">
          <AppText variant="labelLg" color="textInverse">Go Back</AppText>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#F8FAF5]" edges={['top']}>
      {/* Header */}
      <View className="h-14 flex-row items-center border-b border-[#E5E7EB] bg-white px-4">
        <Pressable onPress={() => navigation.goBack()} className="mr-3 h-10 w-10 items-center justify-center rounded-full">
          <ArrowLeft size={23} color="#14532D" />
        </Pressable>
        <AppText variant="titleMd" color="primary">Product Details</AppText>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 35, gap: 18 }}
      >
        <ProductDetailsHeader product={product} />
        <ProductInformationCard product={product} />
        <ProductStockSummary product={product} />
        <ProductActions onEdit={handleEdit} onDelete={handleDelete} />
      </ScrollView>
    </SafeAreaView>
  );
}