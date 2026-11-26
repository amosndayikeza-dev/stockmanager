import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Pressable,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Check, Package, Sparkles } from 'lucide-react-native';

import { AppText, AppButton, AppCard, AppInput } from '../../../components/ui';
import ProductPhotoUpload from '../components/ProductPhotoUpload';
import ProductFormField from '../components/ProductFormField';
import ProductPricingCard from '../components/ProductPricingCard';
import ProductStockForm from '../components/ProductStockForm';

import { useProductsStore } from '../store/products.store';
import { categories } from '../data/products.data'; // Import des catégories
import type { ProductCategory, ProductUnit } from '../types/products.types';
import type { AddProductScreenProps } from '../navigation/types'; // Type corrigé

export default function AddProductScreen({ navigation }: AddProductScreenProps) {
  const addProduct = useProductsStore((state) => state.addProduct);

  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [category, setCategory] = useState<Exclude<ProductCategory, 'All'>>('Beverages');
  const [description, setDescription] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');
  const [sellingPrice, setSellingPrice] = useState('');
  const [quantity, setQuantity] = useState('0');
  const [minStock, setMinStock] = useState('5');
  const [unit, setUnit] = useState<ProductUnit>('pcs');
  const [imageUri, setImageUri] = useState<string>();

  const editableCategories = categories.filter((c) => c !== 'All') as Exclude<ProductCategory, 'All'>[];

  const generateSKU = () => {
    const prefix = category.substring(0, 3).toUpperCase();
    const random = Math.floor(1000 + Math.random() * 9000);
    setSku(`${prefix}-${random}`);
  };

  const handleSave = () => {
    const normalizedSku = sku.trim().toUpperCase();

    if (!name.trim()) {
      Alert.alert('Validation', 'Product name is required.');
      return;
    }
    if (!normalizedSku) {
      Alert.alert('Validation', 'Product SKU is required.');
      return;
    }

    const duplicate = useProductsStore
      .getState()
      .products.some((product) => product.sku.toUpperCase() === normalizedSku);

    if (duplicate) {
      Alert.alert('Duplicate SKU', 'This product reference already exists.');
      return;
    }

    const purchase = Number(purchasePrice);
    const selling = Number(sellingPrice);
    const stock = Number(quantity);
    const minimum = Number(minStock);

    if (purchasePrice.trim() === '' || sellingPrice.trim() === '' || purchase < 0 || selling <= 0) {
      Alert.alert('Invalid pricing', 'Enter valid purchase and selling prices.');
      return;
    }

    if (stock < 0 || minimum < 0 || !Number.isInteger(stock) || !Number.isInteger(minimum)) {
      Alert.alert('Invalid stock', 'Enter valid non-negative whole numbers for stock.');
      return;
    }

    addProduct({
      name: name.trim(),
      sku: normalizedSku,
      category,
      description: description.trim(),
      purchasePrice: purchase,
      sellingPrice: selling,
      quantity: stock,
      minStock: minimum,
      unit,
      imageUri,
    });

    Alert.alert('Success', 'Product saved to inventory!', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F8FAF5]" edges={['top']}>
      {/* Header */}
      <View className="h-14 flex-row items-center px-4 bg-white border-b border-[#E5E7EB]">
        <Pressable onPress={() => navigation.goBack()} className="mr-3 h-10 w-10 items-center justify-center rounded-full">
          <ArrowLeft size={23} color="#14532D" />
        </Pressable>
        <AppText variant="titleMd" color="primary">Add Product</AppText>
      </View>

      <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ padding: 16, paddingBottom: 35, gap: 16 }}
        >
          <ProductPhotoUpload imageUri={imageUri} onImageSelected={setImageUri} />

          <AppCard padding="lg">
            <View className="mb-5 flex-row items-center gap-3">
              <View className="h-9 w-9 items-center justify-center rounded-xl bg-[#D1FAE5]">
                <Package size={19} color="#14532D" />
              </View>
              <AppText variant="titleMd">Basic Information</AppText>
            </View>

            <View className="gap-5">
              <ProductFormField
                label="Product Name"
                value={name}
                onChangeText={setName}
                placeholder="e.g. Organic Matcha Tin 250g"
                required
              />

              {/* SKU */}
              <View className="gap-2">
                <View className="flex-row items-center justify-between">
                  <AppText variant="labelMd">SKU / Reference *</AppText>
                  <Pressable onPress={generateSKU} className="flex-row items-center gap-1 rounded-full bg-[#D1FAE5] px-3 py-2">
                    <Sparkles size={14} color="#14532D" />
                    <AppText variant="labelSm" color="primary">Auto-generate</AppText>
                  </Pressable>
                </View>
                <AppInput
                  value={sku}
                  onChangeText={(value) => setSku(value.toUpperCase())}
                  placeholder="e.g. SKU-4092"
                  autoCapitalize="characters"
                />
                <AppText variant="bodySm" color="textSecondary">Unique identifier for barcode scanning.</AppText>
              </View>

              {/* Category */}
              <View className="gap-3">
                <AppText variant="labelMd">Category</AppText>
                <View className="flex-row flex-wrap gap-2">
                  {editableCategories.map((item) => {
                    const selected = category === item;
                    return (
                      <Pressable
                        key={item}
                        onPress={() => setCategory(item)}
                        className={`rounded-full px-3 py-2 ${selected ? 'bg-[#14532D]' : 'bg-[#F1F5F0]'}`}
                      >
                        <AppText variant="labelSm" color={selected ? 'textInverse' : 'textSecondary'}>
                          {item}
                        </AppText>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              {/* Description */}
              <View className="gap-2">
                <View className="flex-row justify-between">
                  <AppText variant="labelMd">Description</AppText>
                  <AppText variant="labelSm" color="textSecondary">{description.length}/160</AppText>
                </View>
                <AppInput
                  value={description}
                  onChangeText={(value) => setDescription(value.slice(0, 160))}
                  placeholder="Add product description..."
                  multiline
                  numberOfLines={3}
                  maxLength={160}
                  inputStyle={{ height: 90, textAlignVertical: 'top', paddingTop: 12 }}
                />
              </View>
            </View>
          </AppCard>

          <ProductPricingCard
            purchasePrice={purchasePrice}
            sellingPrice={sellingPrice}
            onPurchaseChange={setPurchasePrice}
            onSellingChange={setSellingPrice}
          />

          <ProductStockForm
            quantity={quantity}
            minStock={minStock}
            unit={unit}
            onQuantityChange={setQuantity}
            onMinStockChange={setMinStock}
            onUnitChange={setUnit}
          />

          {/* Actions */}
                    {/* ✅ ACTIONS - Version NativeWind pure (identique au FAB) */}
          <View className="flex-row gap-3 pt-2">
            
            {/* Bouton ANNULER */}
            <View style={{ flex: 1 }}>
              <Pressable
                onPress={() => navigation.goBack()}
                className="items-center justify-center rounded-[12px] bg-white border border-[#E5E7EB]"
                style={{
                  height: 48,
                }}
              >
                <AppText variant="labelLg" color="primary">
                  Cancel
                </AppText>
              </Pressable>
            </View>

            {/* Bouton SAUVEGARDER (Même technique que le FAB) */}
            <View style={{ flex: 1 }}>
              <Pressable
                onPress={handleSave}
                // ✅ J'ai mis exactement la même couleur que le FAB (#14532D) + bordure blanche
                className="items-center justify-center rounded-[12px] bg-[#14532D] border-2 border-white shadow-md"
                style={{
                  height: 48,
                  // ✅ On force le flexDirection et le gap en style pour éviter le bug de NativeWind
                  flexDirection: 'row',
                  gap: 8,
                }}
              >
                {/* ✅ J'ai mis le strokeWidth={3} comme sur le FAB */}
                <Check size={18} color="#FFFFFF" strokeWidth={3} />
                <AppText variant="labelLg" color="textInverse">
                  Save Product
                </AppText>
              </Pressable>
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}