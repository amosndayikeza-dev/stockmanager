import React from 'react';
import { View, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Leaf, ArrowRight, ScanLine, BellRing } from 'lucide-react-native';
import { AppText } from '../../../components/ui';

export default function OnboardingScreen({ navigation }: any) {
  return (
    <SafeAreaView className="flex-1 bg-[#F8FAF5]">
      <View className="flex-1 px-6 pt-10 pb-8 justify-between">
        
        {/* Logo & Titre */}
        <View className="items-center mt-10">
          <View className="h-20 w-20 bg-[#D1FAE5] rounded-full items-center justify-center mb-6 shadow-sm">
            <Leaf size={40} color="#059669" strokeWidth={2} />
          </View>
          <AppText variant="headlineLg" color="primary" align="center">
            Botanical Ledger
          </AppText>
          <AppText variant="bodyLg" color="textSecondary" align="center" className="mt-2">
            Fast, reliable stock visibility for your retail business.
          </AppText>
        </View>

        {/* Les 3 piliers (d'après ton doc) */}
        <View className="gap-6 mt-8">
          <View className="flex-row items-center gap-4">
            <View className="h-12 w-12 bg-white rounded-xl items-center justify-center border border-[#E5E7EB]">
              <ScanLine size={24} color="#14532D" />
            </View>
            <View className="flex-1">
              <AppText variant="titleMd" color="primary">Smart Scanning</AppText>
              <AppText variant="bodySm" color="textSecondary">Instantly scan barcodes and SKUs.</AppText>
            </View>
          </View>

          <View className="flex-row items-center gap-4">
            <View className="h-12 w-12 bg-white rounded-xl items-center justify-center border border-[#E5E7EB]">
              <BellRing size={24} color="#14532D" />
            </View>
            <View className="flex-1">
              <AppText variant="titleMd" color="primary">Real-time Alerts</AppText>
              <AppText variant="bodySm" color="textSecondary">Never miss a low stock threshold.</AppText>
            </View>
          </View>
        </View>

        {/* Bouton d'action */}
        <View className="gap-4 mt-10">
          <Pressable
            onPress={() => navigation.navigate('SignIn')}
            className="items-center justify-center rounded-[12px] bg-[#14532D] shadow-md"
            style={{ height: 56, flexDirection: 'row', gap: 8 }}
          >
            <AppText variant="labelLg" color="textInverse">Get Started</AppText>
            <ArrowRight size={20} color="#FFFFFF" />
          </Pressable>
        </View>

      </View>
    </SafeAreaView>
  );
}