
import React from 'react';
import { View } from 'react-native';

import { AppInput, AppText } from '../../../components/ui';

interface ProductFormFieldProps {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  helperText?: string;
  error?: string;
  keyboardType?: 'default' | 'numeric' | 'decimal-pad';
  required?: boolean;
}

export default function ProductFormField({
  label,
  value,
  onChangeText,
  placeholder,
  helperText,
  error,
  keyboardType = 'default',
  required = false,
}: ProductFormFieldProps) {
  return (
    <View className="gap-2">
      <AppText variant="labelMd" color="text">
        {label}{required ? ' *' : ''}
      </AppText>

      <AppInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        error={error}
      />

      {helperText && !error && (
        <AppText variant="bodySm" color="textSecondary">
          {helperText}
        </AppText>
      )}
    </View>
  );
}
