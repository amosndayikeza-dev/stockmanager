import React from 'react';
import { View } from 'react-native';
import { Package, DollarSign, AlertTriangle, PackageX } from 'lucide-react-native';
import { AppText } from '../../../components/ui';
import { DashboardKpi } from '../../../api/dashboard.api';

interface Props {
  data?: DashboardKpi;
}

const StatCard = ({
  title,
  value,
  icon: Icon,
  color,
  bgColor,
}: {
  title: string;
  value: string | number;
  icon: any;
  color: string;
  bgColor: string;
}) => (
  <View
    className="bg-white rounded-[14px] p-4 border border-[#E5E7EB] flex-1"
    style={{
      shadowColor: '#14532D',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
      elevation: 2,
    }}
  >
    <View className="flex-row justify-between items-start mb-3">
      <View
        className="h-8 w-8 rounded-lg items-center justify-center"
        style={{ backgroundColor: bgColor }}
      >
        <Icon size={16} color={color} strokeWidth={2.5} />
      </View>
    </View>
    <AppText
      variant="headlineMd"
      style={{ color: '#1F2937', fontVariant: ['tabular-nums'] }}
    >
      {value}
    </AppText>
    <AppText variant="bodySm" color="textSecondary" className="mt-1">
      {title}
    </AppText>
  </View>
);

export default function StatisticsGrid({ data }: Props) {
  // Dans StatisticsGrid.tsx
const formatCurrency = (val: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR' }).format(val || 0);

return (
  <View className="gap-3">
    <AppText variant="titleMd" color="primary">
      Inventory Overview
    </AppText>

    <View className="flex-row gap-3">
      <StatCard
        title="Total Products"
        // ✅ On sécurise au cas où le backend renvoie 'totalActive' au lieu de 'totalActiveProducts'
        value={data?.totalActiveProducts ?? (data as any)?.totalActive ?? 0}
        icon={Package}
        color="#14532D"
        bgColor="#D1FAE5"
      />
      <StatCard
        title="Stock Value"
        value={formatCurrency(data?.totalStockValue ?? 0)}
        icon={DollarSign}
        color="#059669"
        bgColor="#D1FAE5"
      />
    </View>

    <View className="flex-row gap-3">
      <StatCard
        title="Low Stock"
        value={data?.lowStockCount ?? 0}
        icon={AlertTriangle}
        color="#D97706"
        bgColor="#FEF3C7"
      />
      <StatCard
        title="Out of Stock"
        value={data?.outStockCount ?? 0}
        icon={PackageX}
        color="#DC2626"
        bgColor="#FEE2E2"
      />
    </View>
  </View>
);
}