import React from 'react';
import { View, Pressable } from 'react-native';
import { ArrowDownRight, ArrowUpRight, RefreshCw, History } from 'lucide-react-native';
import { AppText } from '../../../components/ui';
import { RecentMovement } from '../../../api/dashboard.api';

interface Props {
  movements?: RecentMovement[];
  onSeeAll?: () => void;
}

const getMovementStyle = (type: string) => {
  if (type === 'IN') {
    return { color: '#16A34A', bg: '#D1FAE5', sign: '+', Icon: ArrowDownRight };
  }
  if (type === 'ADJUSTMENT') {
    return { color: '#D97706', bg: '#FEF3C7', sign: '±', Icon: RefreshCw };
  }
  return { color: '#DC2626', bg: '#FEE2E2', sign: '-', Icon: ArrowUpRight };
};

export default function RecentActivityList({ movements, onSeeAll }: Props) {
  const data = movements ?? [];

  return (
    <View className="gap-3">
      <View className="flex-row justify-between items-end">
        <AppText variant="titleMd" color="primary">
          Recent Activity
        </AppText>
        {onSeeAll && (
          <Pressable onPress={onSeeAll}>
            <AppText variant="labelSm" color="primary">
              See All
            </AppText>
          </Pressable>
        )}
      </View>

      <View
        className="bg-white rounded-[14px] border border-[#E5E7EB] overflow-hidden"
        style={{
          shadowColor: '#14532D',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.06,
          shadowRadius: 8,
          elevation: 2,
        }}
      >
        {data.length === 0 ? (
          <View className="py-10 items-center">
            <History size={32} color="#9CA3AF" />
            <AppText variant="bodySm" color="textSecondary" className="mt-2">
              No recent activity.
            </AppText>
          </View>
        ) : (
          data.map((movement, index) => {
            const style = getMovementStyle(movement.type);
            const isLast = index === data.length - 1;
            const Icon = style.Icon;

            return (
              <View
                key={movement.id}
                className={`p-4 flex-row items-center ${!isLast ? 'border-b border-[#F1F5F0]' : ''}`}
              >
                <View
                  className="h-8 w-8 rounded-full items-center justify-center mr-3"
                  style={{ backgroundColor: style.bg }}
                >
                  <Icon size={16} color={style.color} strokeWidth={2.5} />
                </View>

                <View className="flex-1">
                  <AppText variant="titleSm" color="primary" numberOfLines={1}>
                    {movement.reason.replace(/_/g, ' ')}
                  </AppText>
                  <AppText variant="bodySm" color="textSecondary">
                    {new Date(movement.createdAt).toLocaleDateString()}
                  </AppText>
                </View>

                <AppText variant="titleSm" style={{ color: style.color, fontVariant: ['tabular-nums'] }}>
                  {style.sign}{movement.quantity}
                </AppText>
              </View>
            );
          })
        )}
      </View>
    </View>
  );
}