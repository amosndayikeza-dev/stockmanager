
import React, { useState } from 'react';

import {
  View,
  TextInput,
  TextInputProps,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';

import { colors } from '../../theme/colors';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { AppText } from './AppText';

/**
 * Props personnalisées de AppInput.
 *
 * Nous conservons les propriétés natives de TextInput
 * de React Native.
 */
interface AppInputProps extends Omit<TextInputProps, 'style'> {
  /**
   * Label affiché au-dessus du champ.
   */
  label?: string;

  /**
   * Message d'erreur affiché sous le champ.
   */
  error?: string;

  /**
   * Texte d'aide affiché sous le champ.
   */
  helperText?: string;

  /**
   * Style du conteneur principal.
   */
  containerStyle?: StyleProp<ViewStyle>;

  /**
   * Style personnalisé du champ.
   */
  inputStyle?: StyleProp<TextStyle>;
}

/**
 * AppInput
 *
 * Champ de saisie réutilisable de StockManager.
 *
 * Fonctionnalités :
 * - Label
 * - Placeholder
 * - Gestion du focus
 * - Gestion des erreurs
 * - Texte d'aide
 * - Champs sécurisés
 * - Personnalisation des styles
 */
export function AppInput({
  label,
  error,
  helperText,
  containerStyle,
  inputStyle,
  editable = true,
  onFocus,
  onBlur,
  placeholderTextColor = colors.textSecondary,
  ...rest
}: AppInputProps) {
  /**
   * Permet de savoir si le champ est actuellement actif.
   */
  const [isFocused, setIsFocused] = useState(false);

  /**
   * Détermine la couleur de la bordure.
   *
   * Priorité :
   * 1. Erreur
   * 2. Focus
   * 3. État normal
   */
  const borderColor = error
    ? colors.danger
    : isFocused
      ? colors.secondary
      : colors.border;

  return (
    <View
      style={[
        {
          width: '100%',
          gap: spacing.sm,
        },
        containerStyle,
      ]}
    >
      {/* Label du champ */}
      {label && (
        <AppText variant="labelMd" color="text">
          {label}
        </AppText>
      )}

      {/* Champ de saisie */}
      <TextInput
        {...rest}
        editable={editable}
        placeholderTextColor={placeholderTextColor}
        onFocus={(event) => {
          setIsFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setIsFocused(false);
          onBlur?.(event);
        }}
        style={[
          {
            height: 48,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor,
            borderRadius: 10,
            paddingHorizontal: spacing.md,
            color: colors.text,
            fontSize: 14,
            fontFamily: 'Inter',
            opacity: editable ? 1 : 0.5,
          },
          inputStyle,
        ]}
      />

      {/* Message d'erreur */}
      {error ? (
        <AppText variant="bodySm" color="danger">
          {error}
        </AppText>
      ) : helperText ? (
        <AppText variant="bodySm" color="textSecondary">
          {helperText}
        </AppText>
      ) : null}
    </View>
  );
}
