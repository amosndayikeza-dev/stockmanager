import React, { useState, useEffect, useCallback } from 'react';
import { View, FlatList, Pressable, ActivityIndicator, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, ArrowDownRight, ArrowUpRight, History, Plus, AlertCircle } from 'lucide-react-native';

import { AppText } from '../../../components/ui';
import { useStockMovementsStore } from '../store/stockMovements.store';
import AddMovementModal from '../components/AddMovementModal';

export default function StockMovementsScreen({ navigation }: any) {
  const movements = useStockMovementsStore((s) => s.movements);
  const isLoading = useStockMovementsStore((s) => s.isLoading);
  const error = useStockMovementsStore((s) => s.error);
  const fetchMovements = useStockMovementsStore((s) => s.fetchMovements);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // ✅ Chargement au montage
  useEffect(() => {
    fetchMovements().catch(() => {});
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await fetchMovements();
    } finally {
      setRefreshing(false);
    }
  }, []);

  const renderItem = ({ item }: any) => {
    const isIn = item.type === 'IN';
    const isAdjustment = item.type === 'ADJUSTMENT';
    const Icon = isIn ? ArrowDownRight : ArrowUpRight;
    const color = isIn ? '#16A34A' : isAdjustment ? '#F59E0B' : '#DC2626';
    const bgColor = isIn ? '#D1FAE5' : isAdjustment ? '#FEF3C7' : '#FEE2E2';
    const sign = isIn ? '+' : isAdjustment ? '±' : '-';

    return (
      <View className="bg-white p-4 rounded-[14px] border border-[#E5E7EB] flex-row items-center mb-3 shadow-sm">
        <View
          className="h-10 w-10 rounded-full items-center justify-center mr-3"
          style={{ backgroundColor: bgColor }}
        >
          <Icon size={20} color={color} strokeWidth={2.5} />
        </View>

        <View className="flex-1">
          <AppText variant="titleSm" color="primary" numberOfLines={1}>
            {item.productName}
          </AppText>
          <AppText variant="bodySm" color="textSecondary">
            {new Date(item.createdAt).toLocaleDateString()} •{' '}
            {item.reason.replace(/_/g, ' ')}
          </AppText>
        </View>

        <View className="items-end">
          <AppText variant="titleMd" style={{ color }}>
            {sign}{item.quantity}
          </AppText>
          <AppText variant="labelSm" color="textSecondary">
            Stock: {item.stockAfter}
          </AppText>
        </View>
      </View>
    );
  };

  // Chargement initial
  if (isLoading && movements.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-[#F8FAF5]" edges={['top']}>
        <View className="h-14 flex-row items-center px-4 bg-white border-b border-[#E5E7EB]">
          <Pressable
            onPress={() => navigation.goBack()}
            className="mr-3 h-10 w-10 items-center justify-center rounded-full"
          >
            <ArrowLeft size={23} color="#14532D" />
          </Pressable>
          <AppText variant="titleMd" color="primary">Stock History</AppText>
        </View>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#14532D" />
          <AppText variant="bodyMd" color="textSecondary" className="mt-4">
            Loading movements...
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#F8FAF5]" edges={['top']}>
      {/* Header */}
      <View className="h-14 flex-row items-center px-4 bg-white border-b border-[#E5E7EB]">
        <Pressable
          onPress={() => navigation.goBack()}
          className="mr-3 h-10 w-10 items-center justify-center rounded-full"
        >
          <ArrowLeft size={23} color="#14532D" />
        </Pressable>
        <AppText variant="titleMd" color="primary">Stock History</AppText>
      </View>

      <FlatList
        data={movements}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#14532D"
            colors={['#14532D']}
          />
        }
        ListHeaderComponent={
          error ? (
            <View className="mb-3 p-3 bg-[#FEE2E2] rounded-lg border border-[#FCA5A5] flex-row items-center gap-2">
              <AlertCircle size={18} color="#DC2626" />
              <AppText variant="bodySm" style={{ color: '#DC2626', flex: 1 }}>
                {error}
              </AppText>
            </View>
          ) : undefined
        }
        ListEmptyComponent={
          <View className="items-center justify-center py-20">
            <View
              className="h-[80px] w-[80px] rounded-full items-center justify-center mb-4"
              style={{ backgroundColor: '#D1FAE5' }}
            >
              <History size={40} color="#059669" strokeWidth={1.75} />
            </View>
            <AppText variant="titleMd" className="text-center">No movements yet</AppText>
            <AppText variant="bodyMd" color="textSecondary" className="text-center mt-2">
              Start adding or removing stock to see history here.
            </AppText>
          </View>
        }
      />

      {/* FAB */}
      <View
        style={{ position: 'absolute', bottom: 30, right: 24, zIndex: 10 }}
        pointerEvents="box-none"
      >
        <Pressable
          onPress={() => setIsModalVisible(true)}
          className="items-center justify-center rounded-full bg-[#14532D] border-2 border-white shadow-lg"
          style={{ width: 64, height: 64, elevation: 10, zIndex: 9999 }}
        >
          <Plus size={32} color="#FFFFFF" strokeWidth={3} />
        </Pressable>
      </View>

      <AddMovementModal
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
      />
    </SafeAreaView>
  );
}