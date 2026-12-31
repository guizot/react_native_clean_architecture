import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAppContainer } from "src/core/presentation/providers/AppProviders";
import { mapDetailToFavorite } from "../../infrastructure/mappers/githubMappers";
import { githubQueryKeys } from "./githubQueryKeys";

export function useGithubDetail(username: string) {
  const { githubRepository } = useAppContainer();
  const queryClient = useQueryClient();

  const detailQuery = useQuery({
    queryKey: githubQueryKeys.detail(username),
    queryFn: () => githubRepository.getUserDetail(username),
    enabled: username.trim().length > 0,
  });

  const favoriteQuery = useQuery({
    queryKey: githubQueryKeys.favoriteByLogin(username),
    queryFn: () => githubRepository.getFavoriteByLogin(username),
    enabled: username.trim().length > 0,
  });

  const toggleFavoriteMutation = useMutation({
    mutationFn: async () => {
      const detail = detailQuery.data;
      if (!detail) {
        return false;
      }
      const existing = favoriteQuery.data;
      if (existing) {
        await githubRepository.deleteFavoriteUser(existing.id);
        return false;
      }
      await githubRepository.saveFavoriteUser(mapDetailToFavorite(detail));
      return true;
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: githubQueryKeys.favoriteByLogin(username),
        }),
        queryClient.invalidateQueries({
          queryKey: githubQueryKeys.favorites(),
        }),
      ]);
    },
  });

  return {
    detail: detailQuery.data ?? null,
    isLoading: detailQuery.isLoading,
    error: detailQuery.error,
    refetch: detailQuery.refetch,
    isFavorite: Boolean(favoriteQuery.data),
    isTogglingFavorite: toggleFavoriteMutation.isPending,
    toggleFavorite: toggleFavoriteMutation.mutateAsync,
  };
}
