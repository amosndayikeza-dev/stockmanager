
import { View } from 'react-native';

import StatCard from './StatCard';

import { statistics } from '../data/dashboard.data';

export default function StatisticsGrid() {
  return (
    <View className="flex-row flex-wrap gap-3">
      {statistics.map((item) => (
        <StatCard
          key={item.id}
          item={item}
        />
      ))}
    </View>
  );
}
