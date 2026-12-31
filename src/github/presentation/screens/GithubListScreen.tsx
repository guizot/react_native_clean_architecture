import React, { useCallback, useLayoutEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Share,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { EmptyState } from "src/core/presentation/components/EmptyState";
import { ErrorState } from "src/core/presentation/components/ErrorState";
import { SkeletonList } from "src/core/presentation/components/SkeletonList";
import { useI18n } from "src/core/presentation/hooks/useI18n";
import { RootStackScreenProps } from "src/core/presentation/navigation/types";
import { useTheme } from "src/core/presentation/theme/ThemeProvider";
import { GithubUser } from "../../domain/entities/GithubUser";
import { GithubItem } from "../components/GithubItem";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { useGithubUsers } from "../hooks/useGithubUsers";

export default function GithubListScreen({
  navigation,
}: RootStackScreenProps<"GithubList">) {
  const i18n = useI18n();
  const { theme } = useTheme();
  const { colors } = theme;
  const insets = useSafeAreaInsets();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const debouncedQuery = useDebouncedValue(searchText, 500);

  const {
    users,
    isLoading,
    isRefetching,
    isFetchingNextPage,
    hasNextPage,
    error,
    isFetchNextPageError,
    refetch,
    fetchNextPage,
  } = useGithubUsers(debouncedQuery);

  const handleToggleSearch = useCallback(() => {
    setIsSearchOpen((prev) => {
      if (prev) {
        setSearchText("");
      }
      return !prev;
    });
  }, []);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: i18n.t("github.screens.GithubList.title"),
      headerRight: () => (
        <View style={styles.headerActions}>
          {!isSearchOpen ? (
            <TouchableOpacity
              onPress={() => navigation.navigate("GithubFavorite")}
              style={styles.headerButton}
              accessibilityLabel="Open favorites"
            >
              <Ionicons
                name="heart-outline"
                size={24}
                color={colors.textPrimary}
              />
            </TouchableOpacity>
          ) : null}
          <TouchableOpacity
            onPress={handleToggleSearch}
            style={styles.headerButton}
            accessibilityLabel={isSearchOpen ? "Close search" : "Open search"}
          >
            <Ionicons
              name={isSearchOpen ? "close-outline" : "search-outline"}
              size={24}
              color={colors.textPrimary}
            />
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation, i18n, isSearchOpen, handleToggleSearch, colors.textPrimary]);

  const handleShare = useCallback(async (user: GithubUser) => {
    await Share.share({
      message: `GITHUB: ${user.login} - URL: ${user.htmlUrl}`,
    });
  }, []);

  const handleLoadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage && !isFetchNextPageError) {
      void fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage]);

  const errorMessage =
    error instanceof Error ? error.message : i18n.t("core.errors.generic");

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {isSearchOpen ? (
        <View
          style={[
            styles.searchBarContainer,
            {
              backgroundColor: colors.surface,
              borderColor: colors.borderStrong,
            },
          ]}
        >
          <Ionicons
            name="search-outline"
            size={20}
            color={colors.textSecondary}
          />
          <TextInput
            value={searchText}
            onChangeText={setSearchText}
            placeholder={i18n.t("github.screens.GithubList.searchPlaceholder")}
            placeholderTextColor={colors.textSecondary}
            autoFocus
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
            style={[styles.searchInput, { color: colors.textPrimary }]}
          />
          {searchText.length > 0 ? (
            <TouchableOpacity
              onPress={() => setSearchText("")}
              accessibilityLabel="Clear search"
            >
              <Ionicons
                name="close-circle"
                size={18}
                color={colors.textSecondary}
              />
            </TouchableOpacity>
          ) : null}
        </View>
      ) : null}

      {isLoading ? (
        <SkeletonList />
      ) : error && users.length === 0 ? (
        <ErrorState
          message={errorMessage}
          retryLabel={i18n.t("core.actions.retry")}
          onRetry={() => void refetch()}
        />
      ) : (
        <FlatList
          data={users}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={[
            styles.list,
            { paddingBottom: 12 + insets.bottom },
            users.length === 0 && styles.emptyList,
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
              onPress={() =>
                navigation.navigate("GithubDetail", { username: item.login })
              }
              onShare={() => void handleShare(item)}
            />
          )}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.4}
          ListEmptyComponent={
            <EmptyState
              title={i18n.t("github.screens.GithubList.emptyTitle")}
              subtitle={i18n.t("github.screens.GithubList.emptySubtitle")}
            />
          }
          ListFooterComponent={
            isFetchingNextPage ? (
              <View style={styles.footerLoader}>
                <ActivityIndicator size="small" color={colors.primary} />
              </View>
            ) : isFetchNextPageError ? (
              <ErrorState
                compact
                message={errorMessage}
                retryLabel={i18n.t("core.actions.retry")}
                onRetry={() => void fetchNextPage()}
              />
            ) : undefined
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  headerButton: {
    padding: 4,
  },
  searchBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 0,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 1,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    padding: 0,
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
  footerLoader: {
    paddingVertical: 16,
    alignItems: "center",
  },
});
