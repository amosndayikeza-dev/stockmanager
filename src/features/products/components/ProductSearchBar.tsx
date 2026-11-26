import React from 'react';
import { View, TextInput, Pressable } from 'react-native';
import { Search, ScanLine, SlidersHorizontal } from 'lucide-react-native';

interface Props {
  value: string;
  onChangeText: (text: string) => void;
  onFilterPress: () => void;
}

export default function ProductSearchBar({ value, onChangeText, onFilterPress }: Props) {
  return (
    <View className="flex-row items-center gap-2">
      <View className="flex-1 flex-row items-center bg-white h-[44px] rounded-[12px] px-3 border border-[#E5E7EB]">
        <Search size={20} color="#6B7280" />
        <TextInput
          className="flex-1 ml-2 text-[15px] text-[#1F2937]"
          placeholder="Search products, SKU..."
          placeholderTextColor="#6B7280"
          value={value}
          onChangeText={onChangeText}
        />
        <Pressable className="p-1">
          <ScanLine size={20} color="#14532D" />
        </Pressable>
      </View>
      
      <Pressable 
        onPress={onFilterPress}
        className="h-[44px] w-[44px] bg-white items-center justify-center rounded-[12px] border border-[#E5E7EB]"
      >
        <SlidersHorizontal size={20} color="#14532D" />
      </Pressable>
    </View>
  );
}