import React, { useLayoutEffect } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useI18n } from "src/core/presentation/hooks/useI18n";
import { RootStackScreenProps } from "src/core/presentation/navigation/types";
import { ACCENT_PRESETS } from "src/core/presentation/theme/palette";
import { useTheme } from "src/core/presentation/theme/ThemeProvider";
import { ThemeMode } from "src/core/presentation/theme/types";

const THEME_MODES: { value: ThemeMode; labelKey: string }[] = [
  { value: "light", labelKey: "settings.themeModes.light" },
  { value: "dark", labelKey: "settings.themeModes.dark" },
  { value: "system", labelKey: "settings.themeModes.system" },
];

export default function SettingScreen({
  navigation,
}: RootStackScreenProps<"Setting">) {
  const i18n = useI18n();
  const { theme, themeMode, accentColor, setThemeMode, setAccentColor } =
    useTheme();
  const { colors, isDark } = theme;
  const insets = useSafeAreaInsets();

  useLayoutEffect(() => {
    navigation.setOptions({
      title: i18n.t("settings.title"),
    });
  }, [navigation, i18n]);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: 16 + insets.bottom },
      ]}
    >
      <View
        style={[
          styles.card,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          {i18n.t("settings.themeMode")}
        </Text>
        <View style={styles.chipRow}>
          {THEME_MODES.map((option) => {
            const selected = themeMode === option.value;
            return (
              <TouchableOpacity
                key={option.value}
                onPress={() => setThemeMode(option.value)}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                style={[
                  styles.chip,
                  {
                    backgroundColor: selected
                      ? colors.primary
                      : colors.surfaceSubtle,
                    borderColor: selected ? colors.primary : colors.border,
                  },
                ]}
              >
                {selected ? (
                  <Ionicons
                    name="checkmark"
                    size={16}
                    color={colors.onPrimary}
                  />
                ) : null}
                <Text
                  style={[
                    styles.chipText,
                    {
                      color: selected ? colors.onPrimary : colors.textPrimary,
                    },
                  ]}
                >
                  {i18n.t(option.labelKey)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View
        style={[
          styles.card,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          {i18n.t("settings.accentColor")}
        </Text>
        <View style={styles.swatchRow}>
          {ACCENT_PRESETS.map((preset) => {
            const selected = accentColor === preset.id;
            const swatchBg = isDark ? preset.darkPrimary : preset.lightPrimary;
            const checkTint = isDark
              ? preset.onDarkPrimary
              : preset.onLightPrimary;

            return (
              <TouchableOpacity
                key={preset.id}
                onPress={() => setAccentColor(preset.id)}
                accessibilityRole="button"
                accessibilityLabel={`${preset.label} accent`}
                accessibilityState={{ selected }}
                style={[
                  styles.swatch,
                  {
                    backgroundColor: swatchBg,
                    borderColor: selected
                      ? colors.textPrimary
                      : colors.borderStrong,
                    borderWidth: selected ? 2 : 1,
                  },
                ]}
              >
                {selected ? (
                  <Ionicons name="checkmark" size={18} color={checkTint} />
                ) : null}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 12,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 12,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 14,
    fontWeight: "600",
  },
  swatchRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    paddingTop: 4,
  },
  swatch: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
});
