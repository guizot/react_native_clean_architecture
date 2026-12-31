import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeProvider";

interface ErrorStateProps {
  message: string;
  retryLabel: string;
  onRetry: () => void;
  compact?: boolean;
}

export const ErrorState = ({
  message,
  retryLabel,
  onRetry,
  compact = false,
}: ErrorStateProps) => {
  const { theme } = useTheme();
  const { colors } = theme;

  return (
    <View
      style={[
        styles.container,
        compact && [
          styles.compact,
          {
            backgroundColor: colors.surface,
            borderColor: colors.destructiveBorder,
          },
        ],
      ]}
    >
      <Ionicons
        name="alert-circle-outline"
        size={compact ? 28 : 44}
        color={colors.destructive}
      />
      <Text style={[styles.message, { color: colors.textPrimary }]}>
        {message}
      </Text>
      <TouchableOpacity
        onPress={onRetry}
        style={[styles.button, { backgroundColor: colors.primary }]}
      >
        <Text style={[styles.buttonText, { color: colors.onPrimary }]}>
          {retryLabel}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  compact: {
    flex: 0,
    padding: 16,
    marginVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
  },
  message: {
    marginTop: 8,
    marginBottom: 14,
    fontSize: 14,
    textAlign: "center",
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "600",
  },
});
