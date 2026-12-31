import React, { useCallback } from "react";
import {
  ActivityIndicator,
  Image,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { StatusBar } from "expo-status-bar";
import * as WebBrowser from "expo-web-browser";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ErrorState } from "src/core/presentation/components/ErrorState";
import { useToast } from "src/core/presentation/components/ToastProvider";
import { useI18n } from "src/core/presentation/hooks/useI18n";
import { RootStackScreenProps } from "src/core/presentation/navigation/types";
import { useTheme } from "src/core/presentation/theme/ThemeProvider";
import { useGithubDetail } from "../hooks/useGithubDetail";

const HERO_EXPANDED_HEIGHT = 250;
const TOOLBAR_HEIGHT = 56;
const COLLAPSE_RANGE = HERO_EXPANDED_HEIGHT - TOOLBAR_HEIGHT;
const HERO_SURFACE_DARK = "#18181B";
const HERO_TEXT_LIGHT = "#FAFAFA";

export default function GithubDetailScreen({
  navigation,
  route,
}: RootStackScreenProps<"GithubDetail">) {
  const { username } = route.params;
  const i18n = useI18n();
  const { showToast } = useToast();
  const { theme } = useTheme();
  const { colors } = theme;
  const insets = useSafeAreaInsets();
  const scrollY = useSharedValue(0);

  const expandedTotalHeight = insets.top + HERO_EXPANDED_HEIGHT;
  const collapsedTotalHeight = insets.top + TOOLBAR_HEIGHT;

  const {
    detail,
    isLoading,
    error,
    refetch,
    isFavorite,
    isTogglingFavorite,
    toggleFavorite,
  } = useGithubDetail(username);

  const handleToggleFavorite = useCallback(async () => {
    if (!detail || isTogglingFavorite) {
      return;
    }
    const saved = await toggleFavorite();
    showToast({
      message: saved
        ? i18n.t("github.screens.GithubDetail.addedFavorite")
        : i18n.t("github.screens.GithubDetail.removedFavorite"),
    });
  }, [detail, isTogglingFavorite, toggleFavorite, showToast, i18n]);

  const handleShare = useCallback(async () => {
    if (!detail) {
      return;
    }
    await Share.share({
      message: `GITHUB: ${detail.login} - URL: ${detail.htmlUrl}`,
    });
  }, [detail]);

  const handleOpenInBrowser = useCallback(async (url: string) => {
    const normalized = url.startsWith("http") ? url : `https://${url}`;
    await WebBrowser.openBrowserAsync(normalized);
  }, []);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const headerContainerStyle = useAnimatedStyle(() => {
    const height = interpolate(
      scrollY.value,
      [0, COLLAPSE_RANGE],
      [expandedTotalHeight, collapsedTotalHeight],
      Extrapolation.CLAMP
    );
    return { height };
  }, [expandedTotalHeight, collapsedTotalHeight]);

  const heroMediaStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollY.value,
      [0, COLLAPSE_RANGE],
      [1, 0],
      Extrapolation.CLAMP
    );
    const translateY = interpolate(
      scrollY.value,
      [-HERO_EXPANDED_HEIGHT, 0, COLLAPSE_RANGE],
      [-HERO_EXPANDED_HEIGHT * 0.25, 0, -COLLAPSE_RANGE * 0.25],
      Extrapolation.CLAMP
    );
    const scale = interpolate(
      scrollY.value,
      [-HERO_EXPANDED_HEIGHT, 0],
      [1.3, 1],
      Extrapolation.CLAMP
    );
    return {
      opacity,
      transform: [{ translateY }, { scale }],
    };
  });

  const heroTitleStyle = useAnimatedStyle(() => {
    const fontSize = interpolate(
      scrollY.value,
      [0, COLLAPSE_RANGE],
      [26, 20],
      Extrapolation.CLAMP
    );
    const right = interpolate(
      scrollY.value,
      [0, COLLAPSE_RANGE],
      [20, 104],
      Extrapolation.CLAMP
    );
    return { fontSize, right };
  });

  const displayName = detail?.name ?? detail?.login ?? username;

  type InfoRow = {
    label: string;
    value: string;
    url?: string;
  };

  const candidateRows: (InfoRow | null)[] = detail
    ? [
        detail.company ? { label: "Company", value: detail.company } : null,
        detail.location ? { label: "Location", value: detail.location } : null,
        detail.blog
          ? { label: "Website", value: detail.blog, url: detail.blog }
          : null,
        detail.email ? { label: "Email", value: detail.email } : null,
        detail.twitterUsername
          ? { label: "Twitter / X", value: `@${detail.twitterUsername}` }
          : null,
        { label: "Account Type", value: detail.type },
        detail.createdAt
          ? { label: "Joined", value: detail.createdAt.slice(0, 10) }
          : null,
      ]
    : [];
  const infoRows: InfoRow[] = candidateRows.filter(
    (row): row is InfoRow => row !== null
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar style="light" />

      {isLoading ? (
        <View
          style={[styles.centered, { paddingTop: expandedTotalHeight }]}
        >
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : error || !detail ? (
        <View
          style={[styles.centered, { paddingTop: expandedTotalHeight }]}
        >
          <ErrorState
            message={
              error instanceof Error
                ? error.message
                : i18n.t("core.errors.generic")
            }
            retryLabel={i18n.t("core.actions.retry")}
            onRetry={() => void refetch()}
          />
        </View>
      ) : (
        <Animated.ScrollView
          style={styles.scrollView}
          contentContainerStyle={{
            paddingTop: expandedTotalHeight,
            paddingBottom: 20 + insets.bottom,
          }}
          onScroll={scrollHandler}
          scrollEventThrottle={16}
        >
          <View style={styles.body}>
            <Text style={[styles.name, { color: colors.textPrimary }]}>
              {displayName}
            </Text>
            <Text style={[styles.handle, { color: colors.textSecondary }]}>
              @{detail.login}
            </Text>
            {detail.bio ? (
              <Text style={[styles.bio, { color: colors.textPrimary }]}>
                {detail.bio}
              </Text>
            ) : null}

            <View
              style={[
                styles.statsCard,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.textPrimary }]}>
                  {detail.followers}
                </Text>
                <Text
                  style={[styles.statLabel, { color: colors.textSecondary }]}
                >
                  Followers
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.textPrimary }]}>
                  {detail.following}
                </Text>
                <Text
                  style={[styles.statLabel, { color: colors.textSecondary }]}
                >
                  Following
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.textPrimary }]}>
                  {detail.publicRepos}
                </Text>
                <Text
                  style={[styles.statLabel, { color: colors.textSecondary }]}
                >
                  Repos
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.textPrimary }]}>
                  {detail.publicGists}
                </Text>
                <Text
                  style={[styles.statLabel, { color: colors.textSecondary }]}
                >
                  Gists
                </Text>
              </View>
            </View>

            {detail.htmlUrl ? (
              <TouchableOpacity
                style={[
                  styles.browserButton,
                  { backgroundColor: colors.primary },
                ]}
                onPress={() => void handleOpenInBrowser(detail.htmlUrl)}
              >
                <Ionicons
                  name="open-outline"
                  size={20}
                  color={colors.onPrimary}
                />
                <Text
                  style={[
                    styles.browserButtonText,
                    { color: colors.onPrimary },
                  ]}
                >
                  {i18n.t("core.actions.openInBrowser")}
                </Text>
              </TouchableOpacity>
            ) : null}

            {infoRows.length > 0 ? (
              <View
                style={[
                  styles.infoCard,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                  },
                ]}
              >
                {infoRows.map((row, index) => (
                  <React.Fragment key={row.label}>
                    <TouchableOpacity
                      disabled={!row.url}
                      onPress={() =>
                        row.url ? void handleOpenInBrowser(row.url) : undefined
                      }
                      style={styles.infoRow}
                    >
                      <Text
                        style={[
                          styles.infoLabel,
                          { color: colors.textSecondary },
                        ]}
                      >
                        {row.label}
                      </Text>
                      <Text
                        style={[
                          styles.infoValue,
                          { color: colors.textPrimary },
                          row.url ? styles.linkText : undefined,
                        ]}
                      >
                        {row.value}
                      </Text>
                    </TouchableOpacity>
                    {index < infoRows.length - 1 ? (
                      <View
                        style={[
                          styles.infoDivider,
                          { backgroundColor: colors.border },
                        ]}
                      />
                    ) : null}
                  </React.Fragment>
                ))}
              </View>
            ) : null}
          </View>
        </Animated.ScrollView>
      )}

      {/* Collapsing Edge-to-Edge Hero Header (matches Flutter SliverAppBar) */}
      <Animated.View
        pointerEvents="box-none"
        style={[
          styles.collapsingHeader,
          { borderBottomColor: colors.border },
          headerContainerStyle,
        ]}
      >
        <Animated.View
          pointerEvents="none"
          style={[StyleSheet.absoluteFill, heroMediaStyle]}
        >
          {detail?.avatarUrl ? (
            <>
              <Image
                source={{ uri: detail.avatarUrl }}
                style={styles.headerImage}
              />
              <View style={styles.heroScrim} />
            </>
          ) : detail ? (
            <View style={styles.avatarPlaceholder}>
              <Ionicons name="person" size={72} color="#A1A1AA" />
            </View>
          ) : null}
        </Animated.View>

        <Animated.Text
          pointerEvents="none"
          numberOfLines={1}
          style={[styles.heroTitle, heroTitleStyle]}
        >
          {displayName}
        </Animated.Text>

        <View
          pointerEvents="box-none"
          style={[styles.toolbar, { top: insets.top }]}
        >
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.toolbarButton}
            accessibilityLabel="Navigate back"
          >
            <Ionicons name="arrow-back" size={24} color={HERO_TEXT_LIGHT} />
          </TouchableOpacity>

          <View style={styles.toolbarRight}>
            {detail ? (
              <>
                <TouchableOpacity
                  onPress={() => void handleShare()}
                  style={styles.toolbarButton}
                  accessibilityLabel="Share profile"
                >
                  <Ionicons
                    name="share-social"
                    size={22}
                    color={HERO_TEXT_LIGHT}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => void handleToggleFavorite()}
                  disabled={isTogglingFavorite}
                  style={styles.toolbarButton}
                  accessibilityLabel={
                    isFavorite ? "Remove from favorites" : "Add to favorites"
                  }
                >
                  <Ionicons
                    name={isFavorite ? "heart" : "heart-outline"}
                    size={25}
                    color={
                      isFavorite ? colors.favoriteActive : HERO_TEXT_LIGHT
                    }
                  />
                </TouchableOpacity>
              </>
            ) : null}
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  collapsingHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: HERO_SURFACE_DARK,
    overflow: "hidden",
    borderBottomWidth: 1,
  },
  headerImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  heroScrim: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundImage:
      "linear-gradient(180deg, rgba(9, 9, 11, 0.54) 0%, rgba(9, 9, 11, 0.08) 45%, rgba(9, 9, 11, 0.70) 100%)",
  },
  avatarPlaceholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: HERO_SURFACE_DARK,
  },
  heroTitle: {
    position: "absolute",
    left: 72,
    bottom: 16,
    color: HERO_TEXT_LIGHT,
    fontWeight: "600",
  },
  toolbar: {
    position: "absolute",
    left: 0,
    right: 0,
    height: TOOLBAR_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 8,
  },
  toolbarRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  toolbarButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: "700",
  },
  handle: {
    fontSize: 14,
    marginTop: 4,
  },
  bio: {
    marginTop: 12,
    fontSize: 16,
    lineHeight: 23,
  },
  statsCard: {
    marginTop: 16,
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statValue: {
    fontSize: 16,
    fontWeight: "700",
  },
  statLabel: {
    marginTop: 2,
    fontSize: 11,
  },
  browserButton: {
    marginTop: 12,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  browserButtonText: {
    fontSize: 15,
    fontWeight: "600",
  },
  infoCard: {
    marginTop: 16,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  infoRow: {
    alignItems: "flex-start",
  },
  infoLabel: {
    fontSize: 12,
  },
  infoValue: {
    fontSize: 16,
    marginTop: 2,
  },
  infoDivider: {
    height: 1,
    marginVertical: 10,
  },
  linkText: {
    textDecorationLine: "underline",
  },
});
