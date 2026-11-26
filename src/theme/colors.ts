
export const colors = {
  // Couleurs principales
  primary: "#14532D",
  secondary: "#059669",
  accent: "#22C55E",
  lightGreen: "#D1FAE5",

  // Surfaces
  background: "#F8FAF5",
  surface: "#FFFFFF",
  border: "#E5E7EB",

  // Textes
  text: "#1F2937",
  textSecondary: "#6B7280",
  textInverse: "#FFFFFF",

  // États
  success: "#16A34A",
  warning: "#F59E0B",
  danger: "#DC2626",

  // Arrière-plans des états
  successBackground: "#D1FAE5",
  warningBackground: "#FEF3C7",
  dangerBackground: "#FEE2E2",

  // Effets
  overlay: "rgba(31, 41, 55, 0.45)",
} as const;

export type ColorName = keyof typeof colors;
