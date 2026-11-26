
import { View } from 'react-native';

import {
  ArrowDownRight,
  ArrowUpRight,
} from 'lucide-react-native';

import { AppText } from '../../../components/ui';

import { colors } from '../../../theme/colors';

import type { ActivityItemData } from '../types/dashboard.types';

interface RecentActivityItemProps {
  activity: ActivityItemData;
}
export default function RecentActivityItem({
  activity,
}: RecentActivityItemProps) {
  const isPositive = activity.type === 'positive';
  const isDanger = activity.type === 'danger';

  const iconBackground = isPositive
    ? colors.successBackground
    : isDanger
      ? colors.dangerBackground
      : colors.warningBackground;

  const iconColor = isPositive
    ? colors.success
    : isDanger
      ? colors.danger
      : colors.warning;

  const quantityColor =
    isPositive
      ? 'success'
      : isDanger
        ? 'danger'
        : 'text';

  return (
    <View className="flex-row items-center gap-3 py-3">

      {/* Activity Icon */}
      <View
        className="h-10 w-10 items-center justify-center rounded-full"
        style={{
          backgroundColor: iconBackground,
        }}
      >
        {isPositive ? (
          <ArrowDownRight
            size={19}
            color={iconColor}
          />
        ) : (
          <ArrowUpRight
            size={19}
            color={iconColor}
          />
        )}
      </View>

      {/* Activity Information */}
      <View className="flex-1 gap-1">

        <AppText
          variant="labelLg"
          numberOfLines={1}
        >
          {activity.name}
        </AppText>

        <AppText
          variant="bodySm"
          color="textSecondary"
        >
          {activity.action} · {activity.time}
        </AppText>

      </View>

      {/* Quantity */}
      <AppText
        variant="labelLg"
        color={quantityColor}
      >
        {activity.quantity}
      </AppText>

    </View>
  );
}
