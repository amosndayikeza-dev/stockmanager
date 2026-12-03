import React, { useCallback, useState } from 'react';
import {
  View,
  FlatList,
  Pressable,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import {
  AlertTriangle,
  CheckCircle2,
  PackageX,
  Bell,
} from 'lucide-react-native';

import { AppText } from '../../../components/ui';
import { useAlertsStore, LocalAlert } from '../store/alerts.store';

const getAlertStyle = (level: LocalAlert['alertLevel']) => {
  switch (level) {
    case 'OUT_OF_STOCK':
      return { bg: '#FEE2E2', border: '#FCA5A5', color: '#DC2626', icon: PackageX, label: 'Out of Stock' };
    case 'CRITICAL_DROP':
      return { bg: '#FED7AA', border: '#FDBA74', color: '#EA580C', icon: AlertTriangle, label: 'Critical Drop' };
    case 'LOW_STOCK':
    default:
      return { bg: '#FEF3C7', border: '#FDE68A', color: '#D97706', icon: AlertTriangle, label: 'Low Stock' };
  }
};

export default function AlertsScreen() {
  const navigation = useNavigation<any>();
  const alerts = useAlertsStore((s) => s.alerts);
  const isLoading = useAlertsStore((s) => s.isLoading);
  const error = useAlertsStore((s) => s.error);
  const fetchAlerts = useAlertsStore((s) => s.fetchAlerts);
  const acknowledgeAlert = useAlertsStore((s) => s.acknowledgeAlert);
  const resolveAlert = useAlertsStore((s) => s.resolveAlert);

  const [refreshing, setRefreshing] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  // ✅ CORRIGÉ : useFocusEffect au lieu de useEffect
  // Se re-déclenche à CHAQUE FOIS qu'on revient sur l'écran
  useFocusEffect(
    useCallback(() => {
      fetchAlerts({ status: 'ACTIVE' }).catch(() => {});
    }, [fetchAlerts])
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await fetchAlerts({ status: 'ACTIVE' });
    } finally {
      setRefreshing(false);
    }
  }, [fetchAlerts]);

  const handleAcknowledge = async (alert: LocalAlert) => {
    setBusyId(alert.id);
    try {
      await acknowledgeAlert(alert.id);
      await fetchAlerts({ status: 'ACTIVE' });
    } catch {
      /* erreur déjà dans le store */
    } finally {
      setBusyId(null);
    }
  };

  const handleResolve = (alert: LocalAlert) => {
    Alert.alert(
      'Resolve alert',
      `Mark "${alert.productName}" alert as resolved?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Resolve',
          style: 'destructive',
          onPress: async () => {
            setBusyId(alert.id);
            try {
              await resolveAlert(alert.id);
              await fetchAlerts({ status: 'ACTIVE' });
            } catch {
              /* ignoré */
            } finally {
              setBusyId(null);
            }
          },
        },
      ],
    );
  };

  const renderItem = ({ item }: { item: LocalAlert }) => {
    const style = getAlertStyle(item.alertLevel);
    const Icon = style.icon;
    const isOut = item.alertLevel === 'OUT_OF_STOCK';
    const isBusy = busyId === item.id;

    return (
      <View className="bg-white rounded-[14px] border border-[#E5E7EB] p-4 mb-3 shadow-sm">
        <Pressable
          onPress={() =>
            navigation.navigate('Products', {
              screen: 'ProductDetails',
              params: { productId: item.productId },
            })
          }
        >
          <View className="flex-row items-start gap-3">
            <View
              className="h-10 w-10 rounded-full items-center justify-center"
              style={{ backgroundColor: style.bg }}
            >
              <Icon size={20} color={style.color} strokeWidth={2.5} />
            </View>

            <View className="flex-1">
              <View className="flex-row items-center justify-between mb-1">
                <AppText variant="titleSm" color="primary" numberOfLines={1} className="flex-1 mr-2">
                  {item.productName}
                </AppText>
                <View className="px-2 py-1 rounded-full" style={{ backgroundColor: style.bg }}>
                  <AppText variant="labelSm" style={{ color: style.color }}>
                    {style.label}
                  </AppText>
                </View>
              </View>

              <AppText variant="bodySm" color="textSecondary">
                {isOut ? (
                  <>Out of stock (threshold: {item.thresholdAtAlert})</>
                ) : (
                  <>
                    Currently{' '}
                    <AppText variant="titleSm" style={{ color: style.color }}>
                      {item.quantityAtAlert}
                    </AppText>{' '}
                    (threshold: {item.thresholdAtAlert})
                  </>
                )}
              </AppText>
            </View>
          </View>
        </Pressable>

        <View className="flex-row gap-2 mt-3">
          <Pressable
            onPress={() => handleAcknowledge(item)}
            disabled={isBusy}
            className="flex-1 h-[36px] rounded-lg border border-[#E5E7EB] items-center justify-center flex-row gap-1"
          >
            {isBusy ? (
              <ActivityIndicator size="small" color="#14532D" />
            ) : (
              <AppText variant="labelSm" color="primary">Acknowledge</AppText>
            )}
          </Pressable>
          <Pressable
            onPress={() => handleResolve(item)}
            disabled={isBusy}
            className="flex-1 h-[36px] rounded-lg bg-[#D1FAE5] items-center justify-center"
          >
            <AppText variant="labelSm" style={{ color: '#059669' }}>Resolve</AppText>
          </Pressable>
        </View>
      </View>
    );
  };

  if (isLoading && alerts.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-[#F8FAF5]" edges={['top']}>
        <View className="h-[56px] items-center justify-center bg-white border-b border-[#E5E7EB]">
          <AppText variant="titleMd" color="primary">Alerts</AppText>
        </View>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#14532D" />
          <AppText variant="bodyMd" color="textSecondary" className="mt-4">
            Loading alerts...
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#F8FAF5]" edges={['top']}>
      <View className="h-[56px] items-center justify-center bg-white border-b border-[#E5E7EB]">
        <AppText variant="titleMd" color="primary">Alerts</AppText>
      </View>

      <FlatList
        data={alerts}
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
          <>
            {alerts.length > 0 && (
              <View
                className="mb-4 p-4 rounded-[12px] flex-row items-center gap-3 border border-[#FDE68A]"
                style={{ backgroundColor: '#FEF3C7' }}
              >
                <Bell size={24} color="#F59E0B" strokeWidth={2} />
                <AppText variant="bodyMd" style={{ color: '#B45309', flex: 1 }}>
                  You have{' '}
                  <AppText variant="labelLg" style={{ color: '#B45309' }}>
                    {alerts.length}
                  </AppText>{' '}
                  active alert(s) requiring attention.
                </AppText>
              </View>
            )}
            {error && (
              <View className="mb-4 p-3 bg-[#FEE2E2] rounded-lg border border-[#FCA5A5]">
                <AppText variant="bodySm" style={{ color: '#DC2626' }}>{error}</AppText>
              </View>
            )}
          </>
        }
        ListEmptyComponent={
          <View className="items-center justify-center py-20 px-6">
            <View
              className="h-[80px] w-[80px] rounded-full items-center justify-center mb-6"
              style={{ backgroundColor: '#D1FAE5' }}
            >
              <CheckCircle2 size={48} color="#059669" strokeWidth={1.75} />
            </View>
            <AppText variant="titleMd" className="text-center mb-2">
              All stock levels are healthy!
            </AppText>
            <AppText variant="bodyMd" color="textSecondary" className="text-center">
              No active alerts. Keep up the good work!
            </AppText>
          </View>
        }
      />
    </SafeAreaView>
  );
}