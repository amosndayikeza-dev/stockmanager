import React, { useCallback, useState } from 'react';
import { View, ScrollView, ActivityIndicator, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { AlertCircle, Plus } from 'lucide-react-native';

import { AppButton, AppText } from '../../../components/ui';
import { useDashboardStore } from '../store/dashboard.store';
import { Pressable } from 'react-native';
import DashboardHeader from '../components/DashboardHeader';
import StatisticsGrid from '../components/StatisticsGrid';
import StockFlowCard from '../components/StockFlowCard';
import RecentActivityList from '../components/RecentActivityList';

export default function DashboardScreen( {navigation}: any ) {
  const overview = useDashboardStore((s) => s.overview);
  const isLoading = useDashboardStore((s) => s.isLoading);
  const error = useDashboardStore((s) => s.error);
  const fetchOverview = useDashboardStore((s) => s.fetchOverview);

  const [refreshing, setRefreshing] = useState(false);

  // ✅ Se recharge à chaque fois qu'on revient sur l'écran
  useFocusEffect(
    useCallback(() => {
      fetchOverview().catch(() => {});
    }, [fetchOverview])
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await fetchOverview();
    } finally {
      setRefreshing(false);
    }
  }, [fetchOverview]);

  // État de chargement initial
  if (isLoading && !overview) {
    return (
      <SafeAreaView className="flex-1 bg-[#F8FAF5] items-center justify-center" edges={['top']}>
        <ActivityIndicator size="large" color="#14532D" />
        <AppText variant="bodyMd" color="textSecondary" className="mt-4">
          Loading dashboard...
        </AppText>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#F8FAF5]" edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#14532D"
            colors={['#14532D']}
          />
        }
      >
        <View className="gap-6 p-4 pb-10">
          <DashboardHeader />
          
          {error && (
            <View className="p-3 bg-[#FEE2E2] rounded-lg border border-[#FCA5A5] flex-row items-center gap-2">
              <AlertCircle size={18} color="#DC2626" />
              <AppText variant="bodySm" style={{ color: '#DC2626', flex: 1 }}>
                {error}
              </AppText>
            </View>
          )}

          <Pressable
            onPress={() => navigation.navigate('Products', { screen: 'AddProduct' })}
            className="items-center justify-center rounded-[12px] bg-[#14532D] border-2 border-white shadow-md"
            style={{ height: 48, flexDirection: 'row', gap: 8 }}
          >
            <Plus size={19} color="#FFFFFF" strokeWidth={2.5} />
            <AppText variant="labelLg" color="textInverse">
              Add Product
            </AppText>
          </Pressable>

          {/* KPI Grid (4 cards) */}
          <StatisticsGrid data={overview?.kpi} />

          {/* Weekly Flow Chart */}
          <StockFlowCard weeklyTrend={overview?.weeklyTrends} />

          {/* Recent Movements */}
          <RecentActivityList movements={overview?.recentMovements} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}