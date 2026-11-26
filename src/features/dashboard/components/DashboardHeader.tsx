
import { View } from 'react-native';

import { RefreshCw } from 'lucide-react-native';

import { AppText } from '../../../components/ui';

import { colors } from '../../../theme/colors';

export default function DashboardHeader() {
  return (
    <View className="flex-row items-start justify-between gap-2">

      <View className="flex-1 gap-1">

        <AppText variant="labelMd" color="primary">
          GREENLEAF MARKET · DOWNTOWN
        </AppText>

        <AppText variant="headlineLg">
          Welcome back, Alex
        </AppText>

        <AppText variant="bodySm" color="textSecondary">
          Thursday, Oct 24 · Morning Shift
        </AppText>

      </View>

      <View
        className="flex-row items-center gap-1 rounded-full px-3 py-2"
        style={{
          backgroundColor: colors.successBackground,
        }}
      >
        <RefreshCw
          size={14}
          color={colors.success}
        />

        <AppText variant="labelSm" color="success">
          Live Sync
        </AppText>

      </View>

    </View>
  );
}
