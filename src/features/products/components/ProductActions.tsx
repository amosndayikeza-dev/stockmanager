import React from 'react';
import { View , Pressable} from 'react-native';
import { AppButton, AppText } from '../../../components/ui';
import { Pencil, Trash2 } from 'lucide-react-native';

interface Props {
  onEdit: () => void;
  onDelete: () => void;
}

export default function ProductActions({ onEdit, onDelete }: Props) {
  return (
    <View className="gap-3">
      <Pressable
        onPress={onEdit}
        className='w-full items-center justify-center rounded-[12px] bg-[#14532D] border-2 border-white shadow-md'
        style={{
          height: 48,
          flexDirection: 'row',
          gap:8,
        }}
      >
        <Pencil size={18} color="#FFFFFF" strokeWidth={2.5} />
        <AppText variant='labelLg' color="textInverse" >
          Edit Product
        </AppText>
      </Pressable>
      <Pressable
        onPress={onDelete}
        className="w-full items-center justify-center rounded-[12px] bg-[#DC2626] border-2 border-white shadow-md"
        style={{
          height: 48,
          flexDirection: 'row',
          gap: 8,
        }}
      >
        <Trash2 size={18} color="#FFFFFF" strokeWidth={2.5} />
        <AppText variant="labelLg" color="textInverse">
          Delete Product
        </AppText>
      </Pressable>
    </View>
  );
}