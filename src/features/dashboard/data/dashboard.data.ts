
import {
  Package,
  Warehouse,
  AlertTriangle,
  XCircle,
} from 'lucide-react-native';

import { colors } from '../../../theme/colors';

import type {
  StatisticItem,
  ActivityItemData,
} from '../types/dashboard.types';

export const statistics: StatisticItem[] = [
  {
    id: 'products',
    title: 'Total Products',
    value: '142',
    description: '+4 this week',
    icon: Package,
    color: colors.primary,
    background: colors.lightGreen,
  },
  {
    id: 'stock',
    title: 'Total Stock',
    value: '3,840',
    description: 'Units available',
    icon: Warehouse,
    color: colors.secondary,
    background: colors.lightGreen,
  },
  {
    id: 'low-stock',
    title: 'Low-Stock',
    value: '8',
    description: 'Reorder',
    icon: AlertTriangle,
    color: colors.warning,
    background: colors.warningBackground,
  },
  {
    id: 'out-stock',
    title: 'Out-of-Stock',
    value: '3',
    description: 'Urgent',
    icon: XCircle,
    color: colors.danger,
    background: colors.dangerBackground,
  },
];

export const recentActivities: ActivityItemData[] = [
  {
    id: '1',
    name: 'Organic Matcha Tin (100g)',
    action: 'Restocked',
    time: '10:42 AM',
    quantity: '+24',
    type: 'positive',
  },
  {
    id: '2',
    name: 'Insulated Trail Flask 24oz',
    action: 'POS Sale',
    time: '09:18 AM',
    quantity: '-6',
    type: 'negative',
  },
  {
    id: '3',
    name: 'Single-Origin Espresso 1lb',
    action: 'Depleted',
    time: 'Yesterday',
    quantity: '0 left',
    type: 'danger',
  },
];
