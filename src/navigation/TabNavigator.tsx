import { useCallback } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useFocusEffect } from '@react-navigation/native';
import {
  LayoutDashboard,
  Package,
  Bell,
  Settings,
} from 'lucide-react-native';

import type { MainTabParamList } from './types';

import DashboardScreen from '../features/dashboard/screens/DashboardScreen';
import ProductsNavigator from './ProductsNavigator';
import AlertsScreen from '../features/alerts/screens/AlertScreen';
import SettingsScreen from '../features/settings/screens/SettingScreen';

import { colors } from '../theme/colors';
import { useAlertsStore } from '../features/alerts/store/alerts.store';

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function TabNavigator() {
  const alertCount = useAlertsStore((s) => s.count);
  const fetchCount = useAlertsStore((s) => s.fetchCount);

  useFocusEffect(
    useCallback(() => {
      fetchCount();
    }, [fetchCount])
  );

  return (
    <Tab.Navigator
      initialRouteName="Dashboard"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 65,
          paddingTop: 8,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontFamily: 'Inter',
        },
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <LayoutDashboard color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="Products"
        component={ProductsNavigator}
        options={{
          tabBarLabel: 'Products',
          tabBarIcon: ({ color, size }) => (
            <Package color={color} size={size} />
          ),
        }}
        listeners={({ navigation }) => ({
          tabPress: () => {
            navigation.navigate('Products', { screen: 'ProductsList' });
          },
        })}
      />

      <Tab.Screen
        name="Alerts"
        component={AlertsScreen}
        options={{
          tabBarLabel: 'Alerts',
          tabBarIcon: ({ color, size }) => <Bell color={color} size={size} />,
          tabBarBadge: alertCount > 0 ? alertCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: '#DC2626',
            color: '#FFFFFF',
            fontSize: 10,
          },
        }}
      />

      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarLabel: 'Settings',
          tabBarIcon: ({ color, size }) => (
            <Settings color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}