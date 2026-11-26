import React from 'react';
import { View, Pressable } from 'react-native';
import { AppText } from '../../../components/ui';
import { ScanLine, History } from 'lucide-react-native'; // ✅ Ajout de History

interface Props {
  onScanPress: () => void;
  onHistoryPress: () => void; 
}

export default function ProductsHeader({ onScanPress, onHistoryPress }: Props) {
  return (
    <View className="flex-row justify-between items-center">
      <View>
        <AppText variant="headlineMd" color="primary">Inventory</AppText>
        <AppText variant="bodySm" color="textSecondary">Manage your stock</AppText>
      </View>
      
      <View className="flex-row gap-3">
        {/* ✅ Bouton Historique */}
        <Pressable 
          onPress={onHistoryPress} 
          className="h-10 w-10 bg-white rounded-full items-center justify-center border border-[#E5E7EB]"
        >
          <History size={20} color="#14532D" />
        </Pressable>

        {/* Bouton Scan (existant) */}
        <Pressable 
          onPress={onScanPress} 
          className="h-10 w-10 bg-[#D1FAE5] rounded-full items-center justify-center border border-[#059669]"
        >
          <ScanLine size={20} color="#14532D" />
        </Pressable>
      </View>
    </View>
  );
}