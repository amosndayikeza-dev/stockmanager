
import { View } from 'react-native';

import { TrendingUp } from 'lucide-react-native';

import {
  AppText,
  AppCard,
} from '../../../components/ui';

import { colors } from '../../../theme/colors';

const weeklyData = [35, 55, 42, 75, 60, 90, 70];

const weekDays = [
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun',
];

export default function StockFlowCard() {
  return (
    <View className="gap-4">

      {/* Section Header */}
      <View className="flex-row items-center justify-between">

        <AppText variant="titleMd">
          Weekly Stock Flow
        </AppText>

        <View className="flex-row items-center gap-1">

          <TrendingUp
            size={15}
            color={colors.success}
          />

          <AppText variant="labelMd" color="success">
            +18%
          </AppText>

        </View>

      </View>

      <AppCard padding="lg">

        {/* Statistics */}
        <View className="gap-1">

          <AppText variant="bodySm" color="textSecondary">
            Restock velocity
          </AppText>

          <AppText variant="headlineLg" color="primary">
            +18%
          </AppText>

          <AppText variant="bodySm" color="textSecondary">
            Compared with the previous week
          </AppText>

        </View>

        {/* Weekly Chart */}
        <View className="mt-6 h-32 flex-row items-end justify-around gap-2">

          {weeklyData.map((height, index) => (
            <View
              key={index}
              className="h-full flex-1 items-center justify-end"
            >

              <View
                className="w-2/3 rounded-t-md"
                style={{
                  height: `${height}%`,
                  backgroundColor:
                    index === 5
                      ? colors.secondary
                      : colors.lightGreen,
                }}
              />

            </View>
          ))}

        </View>

        {/* Week Days */}
        <View className="mt-3 flex-row justify-around">

          {weekDays.map((day) => (
            <AppText
              key={day}
              variant="labelSm"
              color="textSecondary"
            >
              {day}
            </AppText>
          ))}

        </View>

      </AppCard>

    </View>
  );
}
