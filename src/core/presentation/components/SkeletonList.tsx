import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { useTheme } from "../theme/ThemeProvider";

interface SkeletonListProps {
  count?: number;
}

export const SkeletonList = ({ count = 8 }: SkeletonListProps) => {
  const { theme } = useTheme();
  const { colors } = theme;
  const opacity = useSharedValue(0.35);

  useEffect(() => {
    opacity.value = withRepeat(withTiming(0.85, { duration: 750 }), -1, true);
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <View style={styles.container}>
      {Array.from({ length: count }).map((_, index) => (
        <Animated.View
          key={index}
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
            animatedStyle,
          ]}
        >
          <View
            style={[styles.avatar, { backgroundColor: colors.surfaceElevated }]}
          />
          <View style={styles.content}>
            <View
              style={[
                styles.titleBar,
                { backgroundColor: colors.surfaceElevated },
              ]}
            />
            <View
              style={[
                styles.subtitleBar,
                { backgroundColor: colors.surfaceSubtle },
              ]}
            />
          </View>
        </Animated.View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    marginBottom: 12,
    borderRadius: 16,
    borderWidth: 1,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 16,
  },
  content: {
    flex: 1,
    gap: 8,
  },
  titleBar: {
    height: 16,
    width: "55%",
    borderRadius: 8,
  },
  subtitleBar: {
    height: 12,
    width: "85%",
    borderRadius: 6,
  },
});
