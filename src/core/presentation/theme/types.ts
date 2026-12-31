import { Theme as NavigationTheme } from "@react-navigation/native";

export type ThemeMode = "light" | "dark" | "system";
export type AccentColor = "zinc" | "blue" | "green" | "purple" | "amber" | "red";

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceSubtle: string;
  surfaceElevated: string;
  border: string;
  borderStrong: string;
  textPrimary: string;
  textSecondary: string;
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  inverseSurface: string;
  inverseOnSurface: string;
  inverseAction: string;
  destructive: string;
  onDestructive: string;
  destructiveBorder: string;
  favoriteActive: string;
}

export interface AccentPreset {
  id: AccentColor;
  label: string;
  lightPrimary: string;
  onLightPrimary: string;
  lightContainer: string;
  darkPrimary: string;
  onDarkPrimary: string;
  darkContainer: string;
}

export interface AppTheme {
  isDark: boolean;
  accent: AccentColor;
  colors: ThemeColors;
  navigationTheme: NavigationTheme;
}
