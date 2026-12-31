import { useMemo } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useAppContainer } from "src/core/presentation/providers/AppProviders";
import { GithubUser } from "../../domain/entities/GithubUser";
import {
  DEFAULT_GITHUB_PAGE_SIZE,
  getNextGithubPage,
  normalizeGithubSearchQuery,
} from "../../domain/policies/githubSearchPolicy";
import { githubQueryKeys } from "./githubQueryKeys";

export function useGithubUsers(rawQuery: string) {
  const { githubRepository } = useAppContainer();
  const normalizedQuery = normalizeGithubSearchQuery(rawQuery);

  const query = useInfiniteQuery({
    queryKey: githubQueryKeys.users(normalizedQuery),
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      githubRepository.searchUsers({
        query: normalizedQuery,
        page: pageParam,
        pageSize: DEFAULT_GITHUB_PAGE_SIZE,
      }),
    getNextPageParam: (lastPage, allPages) => {
      const loadedCount = allPages.reduce(
        (sum, page) => sum + page.items.length,
        0
      );
      return getNextGithubPage({
        currentPage: allPages.length,
        pageSize: DEFAULT_GITHUB_PAGE_SIZE,
        loadedCount,
        totalCount: lastPage.totalCount,
        lastPageItemCount: lastPage.items.length,
      });
    },
  });

  const users = useMemo<GithubUser[]>(() => {
    const seen = new Set<number>();
    const result: GithubUser[] = [];
    for (const page of query.data?.pages ?? []) {
      for (const item of page.items) {
        if (!seen.has(item.id)) {
          seen.add(item.id);
          result.push(item);
        }
      }
    }
    return result;
  }, [query.data]);

  return {
    users,
    isLoading: query.isLoading,
    isRefetching: query.isRefetching && !query.isFetchingNextPage,
    isFetchingNextPage: query.isFetchingNextPage,
    hasNextPage: query.hasNextPage,
    error: query.error,
    isFetchNextPageError: query.isFetchNextPageError,
    refetch: query.refetch,
    fetchNextPage: query.fetchNextPage,
  };
}
