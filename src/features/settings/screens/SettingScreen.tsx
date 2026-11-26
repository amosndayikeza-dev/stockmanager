import React, { useState } from 'react';
import { View, ScrollView, Switch, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Store, Bell, Save, LogOut, User } from 'lucide-react-native'; // ✅ Ajout de LogOut et User

import { AppText, AppCard, AppInput } from '../../../components/ui';
import { useSettingsStore } from '../store/settings.store';
import { useAuthStore } from '../../auth/store/auth.store'; // ✅ Import du store auth

export default function SettingsScreen() {
  const { 
    storeName, lowStockAlertsEnabled, outOfStockAlertsEnabled, updateSettings 
  } = useSettingsStore();
  
  // ✅ Récupération de l'utilisateur et de la fonction logout
  const { user, logout } = useAuthStore();

  const [localStoreName, setLocalStoreName] = useState(storeName);

  const handleSave = () => {
    updateSettings({ storeName: localStoreName });
    Alert.alert('Success', 'Settings saved successfully!');
  };

  // ✅ Fonction de déconnexion avec confirmation
  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout from your account?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => logout(),
        },
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F8FAF5]" edges={['top']}>
      <View className="h-14 flex-row items-center px-4 bg-white border-b border-[#E5E7EB]">
        <AppText variant="titleMd" color="primary">Settings</AppText>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 100 }}>
        
        {/* Store Info */}
        <AppCard padding="lg">
          <View className="mb-4 flex-row items-center gap-2">
            <Store size={20} color="#059669" />
            <AppText variant="titleMd">Store Information</AppText>
          </View>
          <AppInput
            value={localStoreName}
            onChangeText={setLocalStoreName}
            placeholder="Enter store name"
          />
          <Pressable 
            onPress={handleSave} 
            className="mt-4 h-[44px] bg-[#14532D] rounded-lg items-center justify-center flex-row gap-2"
          >
            <Save size={18} color="#FFF" />
            <AppText variant="labelLg" color="textInverse">Save Info</AppText>
          </Pressable>
        </AppCard>

        {/* Alert Preferences */}
        <AppCard padding="lg">
          <View className="mb-4 flex-row items-center gap-2">
            <Bell size={20} color="#059669" />
            <AppText variant="titleMd">Notifications</AppText>
          </View>
          
          <View className="flex-row items-center justify-between py-3 border-b border-[#F1F5F0]">
            <AppText variant="bodyMd">Low Stock Alerts</AppText>
            <Switch
              value={lowStockAlertsEnabled}
              onValueChange={(val) => updateSettings({ lowStockAlertsEnabled: val })}
              trackColor={{ false: '#E5E7EB', true: '#D1FAE5' }}
              thumbColor={lowStockAlertsEnabled ? '#059669' : '#FFF'}
            />
          </View>
          
          <View className="flex-row items-center justify-between py-3">
            <AppText variant="bodyMd">Out of Stock Alerts</AppText>
            <Switch
              value={outOfStockAlertsEnabled}
              onValueChange={(val) => updateSettings({ outOfStockAlertsEnabled: val })}
              trackColor={{ false: '#E5E7EB', true: '#D1FAE5' }}
              thumbColor={outOfStockAlertsEnabled ? '#059669' : '#FFF'}
            />
          </View>
        </AppCard>

        {/* ✅ NOUVELLE SECTION : Account */}
        <AppCard padding="lg">
          <View className="mb-4 flex-row items-center gap-2">
            <User size={20} color="#059669" />
            <AppText variant="titleMd">Account</AppText>
          </View>

          {/* Info utilisateur */}
          <View className="flex-row items-center py-3 border-b border-[#F1F5F0] mb-4">
            <View className="h-12 w-12 rounded-full bg-[#D1FAE5] items-center justify-center mr-3">
              <AppText variant="titleMd" color="primary">
                {user?.firstName?.charAt(0) || 'U'}
              </AppText>
            </View>
            <View className="flex-1">
              <AppText variant="titleSm" color="primary">
                {user?.firstName} {user?.lastName}
              </AppText>
              <AppText variant="bodySm" color="textSecondary">
                {user?.email}
              </AppText>
            </View>
          </View>

          {/* Bouton Logout (Danger Red) */}
          <Pressable
            onPress={handleLogout}
            className="h-[48px] rounded-[12px] items-center justify-center flex-row gap-2 border-2 border-[#DC2626]"
          >
            <LogOut size={18} color="#DC2626" />
            <AppText variant="labelLg" style={{ color: '#DC2626' }}>
              Logout
            </AppText>
          </Pressable>
        </AppCard>

      </ScrollView>
    </SafeAreaView>
  );
}