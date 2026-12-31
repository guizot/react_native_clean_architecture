import { DarkTheme, DefaultTheme } from "@react-navigation/native";
import { AccentColor, AccentPreset, AppTheme, ThemeColors } from "./types";

export const ZINC = {
  white: "#FFFFFF",
  50: "#FAFAFA",
  100: "#F4F4F5",
  200: "#E4E4E7",
  300: "#D4D4D8",
  400: "#A1A1AA",
  500: "#71717A",
  600: "#52525B",
  700: "#3F3F46",
  800: "#27272A",
  900: "#18181B",
  950: "#09090B",
} as const;

export const ACCENT_PRESETS: AccentPreset[] = [
  {
    id: "zinc",
    label: "Zinc",
    lightPrimary: ZINC[900],
    onLightPrimary: ZINC[50],
    lightContainer: ZINC[200],
    darkPrimary: ZINC[50],
    onDarkPrimary: ZINC[900],
    darkContainer: ZINC[800],
  },
  {
    id: "blue",
    label: "Blue",
    lightPrimary: "#2563EB",
    onLightPrimary: ZINC.white,
    lightContainer: "#DBEAFE",
    darkPrimary: "#60A5FA",
    onDarkPrimary: ZINC[950],
    darkContainer: "#1E3A8A",
  },
  {
    id: "green",
    label: "Green",
    lightPrimary: "#16A34A",
    onLightPrimary: ZINC.white,
    lightContainer: "#DCFCE7",
    darkPrimary: "#4ADE80",
    onDarkPrimary: ZINC[950],
    darkContainer: "#14532D",
  },
  {
    id: "purple",
    label: "Purple",
    lightPrimary: "#7C3AED",
    onLightPrimary: ZINC.white,
    lightContainer: "#EDE9FE",
    darkPrimary: "#A78BFA",
    onDarkPrimary: ZINC[950],
    darkContainer: "#4C1D95",
  },
  {
    id: "amber",
    label: "Amber",
    lightPrimary: "#D97706",
    onLightPrimary: ZINC.white,
    lightContainer: "#FEF3C7",
    darkPrimary: "#FBBF24",
    onDarkPrimary: ZINC[950],
    darkContainer: "#78350F",
  },
  {
    id: "red",
    label: "Red",
    lightPrimary: "#DC2626",
    onLightPrimary: ZINC.white,
    lightContainer: "#FEE2E2",
    darkPrimary: "#F87171",
    onDarkPrimary: ZINC[950],
    darkContainer: "#7F1D1D",
  },
];

export function isValidAccentColor(value: string): value is AccentColor {
  return ACCENT_PRESETS.some((preset) => preset.id === value);
}

export function getAccentPreset(accent: AccentColor): AccentPreset {
  return ACCENT_PRESETS.find((preset) => preset.id === accent) ?? ACCENT_PRESETS[0];
}

export function buildAppTheme(
  isDark: boolean,
  accent: AccentColor = "zinc"
): AppTheme {
  const preset = getAccentPreset(accent);

  const colors: ThemeColors = isDark
    ? {
        background: ZINC[950],
        surface: ZINC[900],
        surfaceSubtle: ZINC[800],
        surfaceElevated: ZINC[700],
        border: ZINC[800],
        borderStrong: ZINC[700],
        textPrimary: ZINC[50],
        textSecondary: ZINC[400],
        primary: preset.darkPrimary,
        onPrimary: preset.onDarkPrimary,
        primaryContainer: preset.darkContainer,
        onPrimaryContainer: ZINC[50],
        inverseSurface: ZINC[100],
        inverseOnSurface: ZINC[900],
        inverseAction: preset.id === "zinc" ? ZINC[900] : preset.lightPrimary,
        destructive: "#F87171",
        onDestructive: ZINC[950],
        destructiveBorder: "#7F1D1D",
        favoriteActive: "#FB7185",
      }
    : {
        background: ZINC[50],
        surface: ZINC.white,
        surfaceSubtle: ZINC[100],
        surfaceElevated: ZINC[200],
        border: ZINC[200],
        borderStrong: ZINC[300],
        textPrimary: ZINC[950],
        textSecondary: ZINC[500],
        primary: preset.lightPrimary,
        onPrimary: preset.onLightPrimary,
        primaryContainer: preset.lightContainer,
        onPrimaryContainer: ZINC[950],
        inverseSurface: ZINC[900],
        inverseOnSurface: ZINC[50],
        inverseAction: preset.id === "zinc" ? ZINC[50] : preset.darkPrimary,
        destructive: "#DC2626",
        onDestructive: ZINC.white,
        destructiveBorder: "#FECACA",
        favoriteActive: "#E11D48",
      };

  const baseNavTheme = isDark ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...baseNavTheme,
    dark: isDark,
    colors: {
      ...baseNavTheme.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.textPrimary,
      border: colors.border,
      notification: colors.destructive,
    },
  };

  return {
    isDark,
    accent: preset.id,
    colors,
    navigationTheme,
  };
}
