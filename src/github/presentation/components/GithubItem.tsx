import React, { useRef } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ReanimatedSwipeable, {
  SwipeableMethods,
} from "react-native-gesture-handler/ReanimatedSwipeable";
import Animated, {
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "src/core/presentation/theme/ThemeProvider";

interface GithubItemProps {
  login: string;
  subtitle: string;
  avatarUrl: string;
  onPress: () => void;
  onShare?: () => void;
  onDelete?: () => void;
  shareLabel?: string;
  deleteLabel?: string;
}

interface SwipeRightActionsProps {
  progress: SharedValue<number>;
  onShare?: () => void;
  onDelete?: () => void;
  shareLabel: string;
  deleteLabel: string;
  onClose: () => void;
}

const SwipeRightActions = ({
  progress,
  onShare,
  onDelete,
  shareLabel,
  deleteLabel,
  onClose,
}: SwipeRightActionsProps) => {
  const { theme } = useTheme();
  const { colors } = theme;

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 0.08], [0, 1], Extrapolation.CLAMP),
  }));

  return (
    <Animated.View style={[styles.actionsRow, animatedStyle]}>
      {onShare ? (
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: colors.primary }]}
          onPress={() => {
            onClose();
            onShare();
          }}
        >
          <Ionicons
            name="share-social-outline"
            size={20}
            color={colors.onPrimary}
          />
          <Text style={[styles.actionText, { color: colors.onPrimary }]}>
            {shareLabel}
          </Text>
        </TouchableOpacity>
      ) : null}
      {onDelete ? (
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: colors.destructive }]}
          onPress={() => {
            onClose();
            onDelete();
          }}
        >
          <Ionicons
            name="trash-outline"
            size={20}
            color={colors.onDestructive}
          />
          <Text style={[styles.actionText, { color: colors.onDestructive }]}>
            {deleteLabel}
          </Text>
        </TouchableOpacity>
      ) : null}
    </Animated.View>
  );
};

export const GithubItem = ({
  login,
  subtitle,
  avatarUrl,
  onPress,
  onShare,
  onDelete,
  shareLabel = "Share",
  deleteLabel = "Delete",
}: GithubItemProps) => {
  const swipeableRef = useRef<SwipeableMethods>(null);
  const { theme } = useTheme();
  const { colors } = theme;

  const hasActions = Boolean(onShare || onDelete);

  const renderRightActions = (progress: SharedValue<number>) => (
    <SwipeRightActions
      progress={progress}
      onShare={onShare}
      onDelete={onDelete}
      shareLabel={shareLabel}
      deleteLabel={deleteLabel}
      onClose={() => swipeableRef.current?.close()}
    />
  );

  const card = (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.item,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
      activeOpacity={0.75}
    >
      <View style={styles.tile}>
        {avatarUrl ? (
          <Image
            source={{ uri: avatarUrl }}
            style={[styles.leading, { backgroundColor: colors.surfaceSubtle }]}
          />
        ) : (
          <View
            style={[
              styles.leading,
              styles.avatarFallback,
              { backgroundColor: colors.surfaceSubtle },
            ]}
          >
            <Ionicons
              name="person-outline"
              size={26}
              color={colors.textSecondary}
            />
          </View>
        )}
        <View style={styles.textContainer}>
          <Text
            style={[styles.title, { color: colors.textPrimary }]}
            numberOfLines={1}
          >
            {login}
          </Text>
          <Text
            style={[styles.subtitle, { color: colors.textSecondary }]}
            numberOfLines={2}
          >
            {subtitle}
          </Text>
        </View>
        <Ionicons
          name="chevron-forward-outline"
          size={22}
          color={colors.textSecondary}
          style={styles.trailing}
        />
      </View>
    </TouchableOpacity>
  );

  if (!hasActions) {
    return card;
  }

  return (
    <ReanimatedSwipeable
      ref={swipeableRef}
      friction={2}
      rightThreshold={40}
      renderRightActions={renderRightActions}
      overshootRight={false}
    >
      {card}
    </ReanimatedSwipeable>
  );
};

export default GithubItem;

const styles = StyleSheet.create({
  item: {
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
  tile: {
    flexDirection: "row",
    alignItems: "center",
  },
  leading: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 14,
  },
  avatarFallback: {
    alignItems: "center",
    justifyContent: "center",
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
  },
  subtitle: {
    marginTop: 2,
    fontSize: 13,
  },
  trailing: {
    marginLeft: 8,
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 8,
    gap: 6,
  },
  actionButton: {
    width: 78,
    height: "100%",
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  actionText: {
    fontSize: 12,
    fontWeight: "600",
  },
});
