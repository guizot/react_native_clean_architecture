export const githubQueryKeys = {
  all: ["github"] as const,
  users: (query: string) => ["github", "users", query] as const,
  detail: (username: string) => ["github", "detail", username] as const,
  favorites: () => ["github", "favorites"] as const,
  favoriteByLogin: (login: string) =>
    ["github", "favorites", login.toLowerCase()] as const,
};
