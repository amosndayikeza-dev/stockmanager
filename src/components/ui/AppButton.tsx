import React from "react";
import { Pressable, ActivityIndicator, ViewStyle, StyleProp } from "react-native";
import { AppText } from "./AppText";

// Variantes disponibles pour les boutons
type ButtonVariant = 'primary' | 'secondary' | 'danger';
type ButtonSize = 'small' | 'medium' | 'large';

interface AppButtonProps {
  children: React.ReactNode;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  className?: string; // Ajouté pour supporter NativeWind
}

export function AppButton({
  children,
  onPress,
  variant = 'primary',
  size = 'large',
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
  className,
}: AppButtonProps) {
  
  // Couleurs exactes du Design System (Botanical Ledger)
  const variantStyles = {
    primary: {
      backgroundColor: '#059669', // Secondary Emerald Green
      borderColor: '#059669',
      textColor: 'textInverse' as const,
    },
    secondary: {
      backgroundColor: '#FFFFFF', // Surface White
      borderColor: '#E5E7EB',     // Borders Light Gray
      textColor: 'primary' as const,
    },
    danger: {
      backgroundColor: '#DC2626', // Danger Red
      borderColor: '#DC2626',
      textColor: 'textInverse' as const,
    },
  };

  const sizeStyles = {
    small: { height: 44, paddingHorizontal: 12 },
    medium: { height: 44, paddingHorizontal: 16 },
    large: { height: 48, paddingHorizontal: 20 },
  };

  const currentVariant = variantStyles[variant];
  const currentSize = sizeStyles[size];
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      className={`flex-row items-center justify-center ${className || ''}`}
      style={({ pressed }) => [
        {
          height: currentSize.height,
          paddingHorizontal: currentSize.paddingHorizontal,
          backgroundColor:
            pressed && variant === 'primary'
              ? '#14532D' // Forest Green au clic
              : currentVariant.backgroundColor,
          borderWidth: variant === 'secondary' ? 1 : 0,
          borderColor: currentVariant.borderColor,
          borderRadius: 12, // 12px radius du design system
          opacity: isDisabled ? 0.5 : 1,
          width: fullWidth ? '100%' : undefined,
        },
        style, // Fusionne le style passé en prop
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'secondary' ? '#14532D' : '#FFFFFF'}
          size="small"
        />
      ) : typeof children === 'string' ? (
        // Si c'est du texte simple, on l'enveloppe dans AppText
        <AppText variant="labelLg" color={currentVariant.textColor}>
          {children}
        </AppText>
      ) : (
        // Si c'est une icône ou une View, on l'affiche DIRECTEMENT (sans l'envelopper dans AppText)
        children
      )}
    </Pressable>
  );
}