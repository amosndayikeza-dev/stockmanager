import React, { useState, useEffect } from 'react';
import {
  View,
  Modal,
  Pressable,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { X, ArrowDownRight, ArrowUpRight, Check } from 'lucide-react-native';

import { AppText } from '../../../components/ui';
import { useProductsStore } from '../../products/store/products.store';
import { useStockMovementsStore } from '../store/stockMovements.store';
import type { MovementType, MovementReason } from '../types/stock.types';

interface Props {
  visible: boolean;
  onClose: () => void;
  preselectedProductId?: string;
}

export default function AddMovementModal({ visible, onClose, preselectedProductId }: Props) {
  const products = useProductsStore((s) => s.products);
  const addMovement = useStockMovementsStore((s) => s.addMovement);
  const isSubmitting = useStockMovementsStore((s) => s.isSubmitting);

  const [productId, setProductId] = useState<string>('');
  const [type, setType] = useState<MovementType>('IN');
  const [quantity, setQuantity] = useState<string>('');
  const [reason, setReason] = useState<MovementReason>('SUPPLIER_RESTOCK');

  useEffect(() => {
    if (visible) {
      setProductId(preselectedProductId || '');
      setType('IN');
      setQuantity('');
      setReason('SUPPLIER_RESTOCK');
    }
  }, [visible, preselectedProductId]);

  const handleTypeChange = (newType: MovementType) => {
    setType(newType);
    setReason(newType === 'IN' ? 'SUPPLIER_RESTOCK' : 'POS_SALE');
  };

  const handleSave = async () => {
    const qty = Number(quantity);
    const selectedProduct = products.find((p) => p.id === productId);

    if (!selectedProduct || !qty || qty <= 0) return;

    try {
      await addMovement({
        productId: selectedProduct.id,
        type: type as any,
        reason: reason as any,
        quantity: qty,
      });
      onClose();
    } catch {
      // L'erreur est déjà stockée dans le store, on ne ferme pas la modale
    }
  };

  const reasonsIN: { label: string; value: MovementReason }[] = [
    { label: 'Supplier Restock', value: 'SUPPLIER_RESTOCK' },
    { label: 'Customer Return', value: 'CUSTOMER_RETURN' },
    { label: 'Inventory Audit', value: 'INVENTORY_AUDIT' },
  ];

  const reasonsOUT: { label: string; value: MovementReason }[] = [
    { label: 'POS Sale', value: 'POS_SALE' },
    { label: 'Breakage/Loss', value: 'BREAKAGE_DAMAGE' },
    { label: 'Expired', value: 'EXPIRED_DLUO' },
    { label: 'Gift/Sample', value: 'SAMPLE_GIFT' },
  ];

  const currentReasons = type === 'IN' ? reasonsIN : reasonsOUT;
  const canSubmit = !!productId && !!quantity && Number(quantity) > 0 && !isSubmitting;

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1 justify-end bg-black/40"
      >
        <Pressable className="flex-1" onPress={onClose} />

        <View
          className="bg-white rounded-t-[24px] px-6 pt-6 pb-8 max-h-[85%]"
          style={{
            shadowColor: '#14532D',
            shadowOffset: { width: 0, height: -4 },
            shadowOpacity: 0.1,
            shadowRadius: 12,
          }}
        >
          <View className="flex-row justify-between items-center mb-6">
            <AppText variant="headlineSm" color="primary">Stock Adjustment</AppText>
            <Pressable onPress={onClose} className="p-2 bg-[#F1F5F0] rounded-full">
              <X size={20} color="#14532D" />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Type */}
            <View className="flex-row gap-3 mb-6">
              <Pressable
                onPress={() => handleTypeChange('IN')}
                className={`flex-1 h-[48px] rounded-[12px] items-center justify-center flex-row gap-2 border-2 ${
                  type === 'IN' ? 'bg-[#D1FAE5] border-[#059669]' : 'bg-white border-[#E5E7EB]'
                }`}
              >
                <ArrowDownRight size={18} color={type === 'IN' ? '#059669' : '#6B7280'} strokeWidth={2.5} />
                <AppText variant="labelLg" style={{ color: type === 'IN' ? '#059669' : '#6B7280' }}>
                  Stock IN
                </AppText>
              </Pressable>

              <Pressable
                onPress={() => handleTypeChange('OUT')}
                className={`flex-1 h-[48px] rounded-[12px] items-center justify-center flex-row gap-2 border-2 ${
                  type === 'OUT' ? 'bg-[#FEE2E2] border-[#DC2626]' : 'bg-white border-[#E5E7EB]'
                }`}
              >
                <ArrowUpRight size={18} color={type === 'OUT' ? '#DC2626' : '#6B7280'} strokeWidth={2.5} />
                <AppText variant="labelLg" style={{ color: type === 'OUT' ? '#DC2626' : '#6B7280' }}>
                  Stock OUT
                </AppText>
              </Pressable>
            </View>

            {/* Product */}
            {!preselectedProductId && (
              <View className="mb-6">
                <AppText variant="labelMd" color="textSecondary" className="mb-2">
                  SELECT PRODUCT
                </AppText>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View className="flex-row gap-2">
                    {products.map((p) => (
                      <Pressable
                        key={p.id}
                        onPress={() => setProductId(p.id)}
                        className={`px-4 py-3 rounded-[12px] border ${
                          productId === p.id
                            ? 'bg-[#14532D] border-[#14532D]'
                            : 'bg-white border-[#E5E7EB]'
                        }`}
                      >
                        <AppText
                          variant="labelLg"
                          color={productId === p.id ? 'textInverse' : 'textSecondary'}
                        >
                          {p.name}
                        </AppText>
                      </Pressable>
                    ))}
                  </View>
                </ScrollView>
              </View>
            )}

            {/* Quantity */}
            <View className="mb-6">
              <AppText variant="labelMd" color="textSecondary" className="mb-2">
                QUANTITY
              </AppText>
              <TextInput
                value={quantity}
                onChangeText={setQuantity}
                keyboardType="numeric"
                placeholder="e.g. 10"
                placeholderTextColor="#9CA3AF"
                className="h-[48px] bg-white border border-[#E5E7EB] rounded-[10px] px-4 text-[16px] text-[#1F2937]"
              />
            </View>

            {/* Reason */}
            <View className="mb-8">
              <AppText variant="labelMd" color="textSecondary" className="mb-2">
                REASON
              </AppText>
              <View className="flex-row flex-wrap gap-2">
                {currentReasons.map((r) => (
                  <Pressable
                    key={r.value}
                    onPress={() => setReason(r.value)}
                    className={`px-4 py-2 rounded-full border ${
                      reason === r.value
                        ? 'bg-[#D1FAE5] border-[#059669]'
                        : 'bg-white border-[#E5E7EB]'
                    }`}
                  >
                    <AppText
                      variant="labelSm"
                      style={{ color: reason === r.value ? '#059669' : '#6B7280' }}
                    >
                      {r.label}
                    </AppText>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Actions */}
            <View className="flex-row gap-3 pt-2">
              <View style={{ flex: 1 }}>
                <Pressable
                  onPress={onClose}
                  disabled={isSubmitting}
                  className="items-center justify-center rounded-[12px] bg-white border border-[#E5E7EB]"
                  style={{ height: 48 }}
                >
                  <AppText variant="labelLg" color="primary">Cancel</AppText>
                </Pressable>
              </View>

              <View style={{ flex: 1 }}>
                <Pressable
                  onPress={handleSave}
                  disabled={!canSubmit}
                  className={`items-center justify-center rounded-[12px] border-2 border-white shadow-md ${
                    canSubmit ? 'bg-[#14532D]' : 'bg-gray-300'
                  }`}
                  style={{ height: 48, flexDirection: 'row', gap: 8 }}
                >
                  {isSubmitting ? (
                    <ActivityIndicator color="#FFFFFF" />
                  ) : (
                    <>
                      <Check size={18} color="#FFFFFF" strokeWidth={3} />
                      <AppText variant="labelLg" color="textInverse">Validate</AppText>
                    </>
                  )}
                </Pressable>
              </View>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}