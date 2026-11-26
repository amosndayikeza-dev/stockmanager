
import { View } from 'react-native';

import { ChevronRight } from 'lucide-react-native';

import {
  AppText,
  AppCard,
} from '../../../components/ui';

import { colors } from '../../../theme/colors';

import { recentActivities } from '../data/dashboard.data';

import RecentActivityItem from './RecentActivityItem';

export default function RecentActivityList() {
  return (
    <View className="gap-4">

      {/* Section Header */}
      <View className="flex-row items-center justify-between">

        <AppText variant="titleMd">
          Recent Stock Activity
        </AppText>

        <View className="flex-row items-center gap-1">

          <AppText variant="labelMd" color="primary">
            View All
          </AppText>

          <ChevronRight
            size={16}
            color={colors.primary}
          />

        </View>

      </View>

      {/* Activities */}
      <AppCard padding="md">

        {recentActivities.map((activity, index) => (
          <View key={activity.id}>

            <RecentActivityItem activity={activity} />

            {index !== recentActivities.length - 1 && (
              <View
                className="h-px"
                style={{
                  backgroundColor: colors.border,
                }}
              />
            )}

          </View>
        ))}

      </AppCard>

    </View>
  );
}
