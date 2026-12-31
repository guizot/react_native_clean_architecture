declare global {
  namespace NodeJS {
    interface ProcessEnv {
      EXPO_PUBLIC_API_URL?: string;
      EXPO_PUBLIC_GITHUB_TOKEN?: string;
    }
  }
}

export {};
