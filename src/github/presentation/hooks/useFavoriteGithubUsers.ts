import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAppContainer } from "src/core/presentation/providers/AppProviders";
import { FavoriteGithubUser } from "../../domain/entities/FavoriteGithubUser";
import { githubQueryKeys } from "./githubQueryKeys";

export function useFavoriteGithubUsers() {
  const { githubRepository } = useAppContainer();
  const queryClient = useQueryClient();

  const favoritesQuery = useQuery({
    queryKey: githubQueryKeys.favorites(),
    queryFn: () => githubRepository.getFavoriteUsers(),
  });

  const deleteMutation = useMutation({
    mutationFn: async (user: FavoriteGithubUser) => {
      await githubRepository.deleteFavoriteUser(user.id);
      return user;
    },
    onSuccess: async (user) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: githubQueryKeys.favorites(),
        }),
        queryClient.invalidateQueries({
          queryKey: githubQueryKeys.favoriteByLogin(user.login),
        }),
      ]);
    },
  });

  const restoreMutation = useMutation({
    mutationFn: async (user: FavoriteGithubUser) => {
      await githubRepository.saveFavoriteUser(user);
      return user;
    },
    onSuccess: async (user) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: githubQueryKeys.favorites(),
        }),
        queryClient.invalidateQueries({
          queryKey: githubQueryKeys.favoriteByLogin(user.login),
        }),
      ]);
    },
  });

  return {
    favorites: favoritesQuery.data ?? [],
    isLoading: favoritesQuery.isLoading,
    isRefetching: favoritesQuery.isRefetching,
    error: favoritesQuery.error,
    refetch: favoritesQuery.refetch,
    deleteFavorite: deleteMutation.mutateAsync,
    restoreFavorite: restoreMutation.mutateAsync,
  };
}
