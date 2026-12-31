import React, { createContext, PropsWithChildren, useContext, useMemo } from "react";
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppContainer, createAppContainer } from "src/core/di/container";
import { ToastProvider } from "../components/ToastProvider";
import { ThemeProvider } from "../theme/ThemeProvider";

const AppContainerContext = createContext<AppContainer | null>(null);

interface AppProvidersProps extends PropsWithChildren {
  container?: AppContainer;
  queryClient?: QueryClient;
}

export const AppProviders = ({
  children,
  container,
  queryClient,
}: AppProvidersProps) => {
  const resolvedContainer = useMemo(
    () => container ?? createAppContainer(),
    [container]
  );

  const resolvedQueryClient = useMemo(
    () =>
      queryClient ??
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: 1,
            staleTime: 60 * 1000,
          },
        },
      }),
    [queryClient]
  );

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={styles.container}>
        <QueryClientProvider client={resolvedQueryClient}>
          <AppContainerContext.Provider value={resolvedContainer}>
            <ThemeProvider
              settingsDataSource={resolvedContainer.settingsLocalDataSource}
            >
              <ToastProvider>{children}</ToastProvider>
            </ThemeProvider>
          </AppContainerContext.Provider>
        </QueryClientProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
};

export const useAppContainer = (): AppContainer => {
  const container = useContext(AppContainerContext);
  if (!container) {
    throw new Error("AppProviders is not provided.");
  }
  return container;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
