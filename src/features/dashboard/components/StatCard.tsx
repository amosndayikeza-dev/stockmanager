
import { View } from 'react-native';

import {
  AppText,
  AppCard,
} from '../../../components/ui';

import type { StatisticItem } from '../types/dashboard.types';

interface StatCardProps {
  item: StatisticItem;
}

export default function StatCard({ item }: StatCardProps) {
  const Icon = item.icon;

  const descriptionColor =
    item.id === 'low-stock'
      ? 'warning'
      : item.id === 'out-stock'
        ? 'danger'
        : 'success';

  return (
    <View className="w-[48%] flex-grow">

      <AppCard padding="md">

        <View className="gap-3">

          <View className="flex-row items-center justify-between">

            <View
              className="h-10 w-10 items-center justify-center rounded-xl"
              style={{
                backgroundColor: item.background,
              }}
            >
              <Icon
                size={20}
                color={item.color}
                strokeWidth={1.75}
              />
            </View>

          </View>

          <View className="gap-1">

            <AppText
              variant="bodySm"
              color="textSecondary"
            >
              {item.title}
            </AppText>

            <AppText
              variant="headlineMd"
              color="text"
            >
              {item.value}
            </AppText>

            <AppText
              variant="labelSm"
              color={descriptionColor}
            >
              {item.description}
            </AppText>

          </View>

        </View>

      </AppCard>

    </View>
  );
}
