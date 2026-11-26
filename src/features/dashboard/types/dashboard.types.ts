
import type { LucideIcon } from 'lucide-react-native';

export interface StatisticItem {
  id: string;
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  color: string;
  background: string;
}

export type ActivityType = 'positive' | 'negative' | 'danger';

export interface ActivityItemData {
  id: string;
  name: string;
  action: string;
  time: string;
  quantity: string;
  type: ActivityType;
}
