import React, {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useColorScheme } from "react-native";
import * as SystemUI from "expo-system-ui";
import { ISettingsLocalDataSource } from "src/core/infrastructure/datasources/SettingsLocalDataSource";
import { buildAppTheme, isValidAccentColor } from "./palette";
import { AccentColor, AppTheme, ThemeMode } from "./types";

const THEME_MODE_KEY = "theme_mode";
const ACCENT_COLOR_KEY = "accent_color";

interface ThemeContextValue {
  theme: AppTheme;
  themeMode: ThemeMode;
  accentColor: AccentColor;
  setThemeMode: (mode: ThemeMode) => void;
  setAccentColor: (accent: AccentColor) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

interface ThemeProviderProps extends PropsWithChildren {
  settingsDataSource: ISettingsLocalDataSource;
}

function isValidThemeMode(value: string): value is ThemeMode {
  return value === "light" || value === "dark" || value === "system";
}

export const ThemeProvider = ({
  children,
  settingsDataSource,
}: ThemeProviderProps) => {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeModeState] = useState<ThemeMode>("system");
  const [accentColor, setAccentColorState] = useState<AccentColor>("zinc");

  useEffect(() => {
    let active = true;
    const loadSettings = async () => {
      try {
        const [storedMode, storedAccent] = await Promise.all([
          settingsDataSource.getValue(THEME_MODE_KEY),
          settingsDataSource.getValue(ACCENT_COLOR_KEY),
        ]);
        if (!active) return;
        if (storedMode && isValidThemeMode(storedMode)) {
          setThemeModeState(storedMode);
        }
        if (storedAccent && isValidAccentColor(storedAccent)) {
          setAccentColorState(storedAccent);
        }
      } catch {
        // Fall back cleanly to Zinc system defaults if storage is unavailable
      }
    };
    void loadSettings();
    return () => {
      active = false;
    };
  }, [settingsDataSource]);

  const setThemeMode = useCallback(
    (mode: ThemeMode) => {
      setThemeModeState(mode);
      void settingsDataSource.setValue(THEME_MODE_KEY, mode).catch(() => undefined);
    },
    [settingsDataSource]
  );

  const setAccentColor = useCallback(
    (accent: AccentColor) => {
      setAccentColorState(accent);
      void settingsDataSource
        .setValue(ACCENT_COLOR_KEY, accent)
        .catch(() => undefined);
    },
    [settingsDataSource]
  );

  const isDark =
    themeMode === "dark" ||
    (themeMode === "system" && systemColorScheme === "dark");

  const theme = useMemo(
    () => buildAppTheme(isDark, accentColor),
    [isDark, accentColor]
  );

  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(theme.colors.background).catch(
      () => undefined
    );
  }, [theme.colors.background]);

  const value = useMemo(
    () => ({
      theme,
      themeMode,
      accentColor,
      setThemeMode,
      setAccentColor,
    }),
    [theme, themeMode, accentColor, setThemeMode, setAccentColor]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextValue => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("ThemeProvider is not provided.");
  }
  return ctx;
};
