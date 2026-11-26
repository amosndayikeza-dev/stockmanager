
import React from 'react';
import {
  View,
  ViewProps,
  StyleProp,
  ViewStyle,
} from 'react-native';

import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { radius } from '../../theme/radius';

/**
 * Apparences disponibles pour une carte.
 */
type CardVariant = 'default' | 'outlined' | 'flat';

interface AppCardProps extends ViewProps {
  children: React.ReactNode;

  /**
   * Espacement intérieur de la carte.
   */
  padding?: keyof typeof spacing;

  /**
   * Apparence de la carte.
   */
  variant?: CardVariant;

  /**
   * Permet de personnaliser le style.
   */
  style?: StyleProp<ViewStyle>;
}

/**
 * AppCard
 *
 * Conteneur réutilisable de StockManager.
 *
 * Utilisation :
 * - Statistiques
 * - Produits
 * - Informations
 * - Alertes
 */
export function AppCard({
  children,
  padding = 'lg',
  variant = 'default',
  style,
  ...rest
}: AppCardProps) {
  /**
   * Styles selon la variante.
   */
  const variantStyles = {
    default: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.primary,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.06,
      shadowRadius: 8,
      elevation: 2,
    },

    outlined: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },

    flat: {
      backgroundColor: colors.background,
      borderWidth: 0,
    },
  };

  return (
    <View
      {...rest}
      style={[
        {
          padding: spacing[padding],
          borderRadius: radius.lg,
          overflow: 'hidden',
        },
        variantStyles[variant],
        style,
      ]}
    >
      {children}
    </View>
  );
}
