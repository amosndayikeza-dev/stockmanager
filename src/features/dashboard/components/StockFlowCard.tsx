import React from 'react';
import { View, ScrollView } from 'react-native';
import { AppText } from '../../../components/ui';
import { DailyTrend } from '../../../api/dashboard.api';

interface Props {
  weeklyTrend?: DailyTrend[];
}

export default function StockFlowCard({ weeklyTrend }: Props) {
  // Si pas de données, on met 7 jours vides
  const days = weeklyTrend && weeklyTrend.length > 0 ? weeklyTrend : [];

  const maxValue = Math.max(
    1,
    ...days.map((d) => Math.max(d.totalIn, d.totalOut))
  );

  return (
    <View className="gap-3">
      <AppText variant="titleMd" color="primary">
        Weekly Stock Flow
      </AppText>

      <View
        className="bg-white rounded-[14px] p-4 border border-[#E5E7EB]"
        style={{
          shadowColor: '#14532D',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.06,
          shadowRadius: 8,
          elevation: 2,
        }}
      >
        {days.length === 0 ? (
          <View className="py-8 items-center">
            <AppText variant="bodySm" color="textSecondary">
              No movement this week.
            </AppText>
          </View>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row items-end gap-3 h-[140px] pt-4">
              {days.map((day, index) => {
                const inHeight = (day.totalIn / maxValue) * 100;
                const outHeight = (day.totalOut / maxValue) * 100;
                const dayLabel = day.date.split('-').slice(1).join('/'); // "MM/DD"

                return (
                  <View key={index} className="items-center justify-end h-full w-[40px]">
                    <View className="flex-row items-end gap-1 h-[100px] mb-2">
                      {/* IN bar */}
                      <View
                        className="w-3 rounded-t bg-[#D1FAE5]"
                        style={{ height: Math.max(4, inHeight) }}
                      />
                      {/* OUT bar */}
                      <View
                        className="w-3 rounded-t bg-[#FEE2E2]"
                        style={{ height: Math.max(4, outHeight) }}
                      />
                    </View>
                    <AppText variant="labelSm" color="textSecondary">
                      {dayLabel}
                    </AppText>
                  </View>
                );
              })}
            </View>
          </ScrollView>
        )}

        {/* Légende */}
        <View className="flex-row gap-4 mt-4 pt-4 border-t border-[#F1F5F0]">
          <View className="flex-row items-center gap-2">
            <View className="h-3 w-3 rounded-sm bg-[#D1FAE5] border border-[#16A34A]" />
            <AppText variant="labelSm" color="textSecondary">IN</AppText>
          </View>
          <View className="flex-row items-center gap-2">
            <View className="h-3 w-3 rounded-sm bg-[#FEE2E2] border border-[#DC2626]" />
            <AppText variant="labelSm" color="textSecondary">OUT</AppText>
          </View>
        </View>
      </View>
    </View>
  );
}