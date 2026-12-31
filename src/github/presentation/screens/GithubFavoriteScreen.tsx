import React, { useCallback, useLayoutEffect } from "react";
import { FlatList, RefreshControl, Share, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { EmptyState } from "src/core/presentation/components/EmptyState";
import { ErrorState } from "src/core/presentation/components/ErrorState";
import { SkeletonList } from "src/core/presentation/components/SkeletonList";
import { useToast } from "src/core/presentation/components/ToastProvider";
import { useI18n } from "src/core/presentation/hooks/useI18n";
import { RootStackScreenProps } from "src/core/presentation/navigation/types";
import { useTheme } from "src/core/presentation/theme/ThemeProvider";
import { FavoriteGithubUser } from "../../domain/entities/FavoriteGithubUser";
import { GithubItem } from "../components/GithubItem";
import { useFavoriteGithubUsers } from "../hooks/useFavoriteGithubUsers";

export default function GithubFavoriteScreen({
  navigation,
}: RootStackScreenProps<"GithubFavorite">) {
  const i18n = useI18n();
  const { showToast } = useToast();
  const { theme } = useTheme();
  const { colors } = theme;
  const insets = useSafeAreaInsets();
  const {
    favorites,
    isLoading,
    isRefetching,
    error,
    refetch,
    deleteFavorite,
    restoreFavorite,
  } = useFavoriteGithubUsers();

  useLayoutEffect(() => {
    navigation.setOptions({
      title: i18n.t("github.screens.GithubFavorite.title"),
    });
  }, [navigation, i18n]);

  const handleDelete = useCallback(
    async (user: FavoriteGithubUser) => {
      await deleteFavorite(user);
      showToast({
        message: i18n.t("github.screens.GithubFavorite.removedToast", {
          login: user.login,
        }),
        actionLabel: i18n.t("core.actions.undo"),
        onAction: () => {
          void restoreFavorite(user);
        },
      });
    },
    [deleteFavorite, restoreFavorite, showToast, i18n]
  );

  const handleShare = useCallback(async (user: FavoriteGithubUser) => {
    await Share.share({
      message: `GITHUB: ${user.login} - URL: ${user.htmlUrl}`,
    });
  }, []);

  if (isLoading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <SkeletonList count={5} />
      </View>
    );
  }

  if (error) {
    const message =
      error instanceof Error ? error.message : i18n.t("core.errors.generic");
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ErrorState
          message={message}
          retryLabel={i18n.t("core.actions.retry")}
          onRetry={() => void refetch()}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: 12 + insets.bottom },
          favorites.length === 0 && styles.emptyList,
        ]}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={() => void refetch()}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        renderItem={({ item }) => (
          <GithubItem
            login={item.login}
            subtitle={item.htmlUrl}
            avatarUrl={item.avatarUrl}
            shareLabel={i18n.t("core.actions.share")}
            deleteLabel={i18n.t("core.actions.delete")}
            onPress={() =>
              navigation.navigate("GithubDetail", { username: item.login })
            }
            onShare={() => void handleShare(item)}
            onDelete={() => void handleDelete(item)}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            icon="heart-outline"
            title={i18n.t("github.screens.GithubFavorite.emptyTitle")}
            subtitle={i18n.t("github.screens.GithubFavorite.emptySubtitle")}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  separator: {
    height: 12,
  },
  emptyList: {
    flexGrow: 1,
  },
});
