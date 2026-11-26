
export const typography = {
  // Headlines
  headlineLg: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    lineHeight: 34,
    letterSpacing: -0.56,
  },
  headlineMd: {
    fontSize: 22,
    fontFamily: 'Inter-Bold',
    lineHeight: 28,
    letterSpacing: -0.33,
  },
  headlineSm: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    lineHeight: 24,
    letterSpacing: -0.18,
  },

  // Titles
  titleMd: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    lineHeight: 22,
    letterSpacing: -0.08,
  },
  titleSm: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    lineHeight: 20,
    letterSpacing: 0,
  },

  // Body
  bodyLg: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    lineHeight: 24,
    letterSpacing: 0,
  },
  bodyMd: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    lineHeight: 20,
    letterSpacing: 0,
  },
  bodySm: {
    fontSize: 13,
    fontFamily: 'Inter-Regular',
    lineHeight: 18,
    letterSpacing: 0.065,
  },

  // Labels
  labelLg: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    lineHeight: 20,
    letterSpacing: 0.14,
  },
  labelMd: {
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
    lineHeight: 16,
    letterSpacing: 0.24,
  },
  labelSm: {
    fontSize: 11,
    fontFamily: 'Inter-Medium',
    lineHeight: 14,
    letterSpacing: 0.33,
  },
} as const;

export type TypographyName = keyof typeof typography;
