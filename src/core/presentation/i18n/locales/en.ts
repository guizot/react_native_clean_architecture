export default {
  core: {
    screens: {
      NotFound: {
        goHome: "Go to home screen",
      },
    },
    actions: {
      retry: "Retry",
      undo: "Undo",
      share: "Share",
      delete: "Delete",
      openInBrowser: "Open in Browser",
    },
    errors: {
      screenNotFound: "Screen not found",
      contextNotProvided: "{{contextName}} is not provided.",
      generic: "Something went wrong. Please try again.",
    },
  },
  github: {
    screens: {
      GithubList: {
        title: "GitHub List",
        searchPlaceholder: "Search GitHub users...",
        emptyTitle: "No users found",
        emptySubtitle: "Try another username or pull to refresh.",
        loading: "Loading...",
      },
      GithubDetail: {
        title: "GitHub Detail",
        loading: "Loading...",
        addedFavorite: "Added to favorites",
        removedFavorite: "Removed from favorites",
      },
      GithubFavorite: {
        title: "GitHub Favorites",
        emptyTitle: "No favorite users yet",
        emptySubtitle: "Tap the heart icon on a user's profile to save them here.",
        removedToast: "Removed {{login}} from favorites",
      },
    },
  },
  settings: {
    title: "Settings",
    themeMode: "Theme Mode",
    accentColor: "Accent Color",
    themeModes: {
      light: "Light",
      dark: "Dark",
      system: "System",
    },
  },
};
