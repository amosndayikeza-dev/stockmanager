import React from 'react';
import { Text, TextProps, StyleProp, TextStyle, } from 'react-native';
import { colors, TypographyName } from '../../theme';
import { typography } from '../../theme';

/**
 * AppTextProps
 *
 * Props personnalisées de notre composant de texte.
 */

interface AppTextProps extends TextProps{

    //style typography predefini
    variant?: TypographyName;

    /**
   * Couleur du texte provenant de notre Design System.
   */
    color?: keyof typeof colors;

    /**
   * Alignement horizontal du texte.
   */
    align?: 'left' | 'center' | 'right' | 'justify';

    /**
   * Permet d'ajouter des styles supplémentaires.
   */
    style?: StyleProp<TextStyle>;

}

/**
 * AppText
 *
 * Composant centralisé pour afficher tous les textes
 * de l'application StockManager.
 *
 * Il utilise automatiquement :
 * - La typographie définie dans theme/typography.ts
 * - Les couleurs définies dans theme/colors.ts
 * - La police Inter
 */
export function AppText({
    children,
    variant = 'bodyMd',
    color = 'text',
    align = 'left',
    style,
    ...rest
}: AppTextProps) {
    return (
        <Text
            {...rest}
            style={[
                {
                    ...typography[variant],
                    fontFamily: 'Inter',
                    color: colors[color],
                    textAlign: align,
                },
                style,
            ]}
        >
            {children}
        </Text>
    );
}