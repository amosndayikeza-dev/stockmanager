
import {
  View,
  ScrollView,
} from 'react-native';

import { Plus } from 'lucide-react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import {
  AppText,
  AppButton,
} from '../../../components/ui';

import { colors } from '../../../theme/colors';

import {
  DashboardHeader,
  StatisticsGrid,
  StockFlowCard,
  RecentActivityList,
} from '../components';

export default function DashboardScreen() {
  return (
    <View className="flex-1 bg-background">

      <SafeAreaView
        edges={['top']}
        style={{ flex: 1 }}
      >

        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1 }}
        >

          <View className="gap-6 p-4 pb-10">

            {/* Dashboard Header */}
            <DashboardHeader />

            {/* Quick Action */}
            <AppButton
              onPress={() => {
                // TODO: Navigate to AddProductScreen
              }}
              fullWidth
            >
              <View className="flex-row items-center justify-center gap-2">

                <Plus
                  size={19}
                  color={colors.textInverse}
                />

                <AppText
                  variant="labelLg"
                  color="textInverse"
                >
                  Add Product
                </AppText>

              </View>
            </AppButton>

            {/* Inventory Overview */}
            <View className="gap-4">

              <AppText variant="titleMd">
                Inventory Overview
              </AppText>

              <StatisticsGrid />

            </View>

            {/* Weekly Stock Flow */}
            <StockFlowCard />

            {/* Recent Stock Activity */}
            <RecentActivityList />

          </View>

        </ScrollView>

      </SafeAreaView>

    </View>
  );
}
