import React from 'react';
import { ScrollView, Pressable, View } from 'react-native';
import { AppText } from '../../../components/ui';

interface Props {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const CATEGORIES = ['All', 'Beverages', 'Organic', 'Packaging', 'Dairy', 'Equipment'];

export default function ProductCategoryFilter({ selectedCategory, onSelectCategory }: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
      <View className="flex-row gap-2">
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <Pressable
              key={category}
              onPress={() => onSelectCategory(category)}
              className={`h-[34px] px-3 items-center justify-center rounded-full border ${
                isSelected 
                  ? 'bg-[#D1FAE5] border-[#14532D]' 
                  : 'bg-white border-[#E5E7EB]'
              }`}
            >
              <AppText 
                variant="labelMd" 
                style={{ color: isSelected ? '#14532D' : '#6B7280' }}
              >
                {category}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}