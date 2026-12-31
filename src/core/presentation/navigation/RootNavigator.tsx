import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import GithubDetailScreen from "@/src/github/presentation/screens/GithubDetailScreen";
import GithubFavoriteScreen from "@/src/github/presentation/screens/GithubFavoriteScreen";
import GithubListScreen from "@/src/github/presentation/screens/GithubListScreen";
import MainScreen from "@/src/main/presentation/screens/MainScreen";
import SettingScreen from "@/src/settings/presentation/screens/SettingScreen";
import NotFoundScreen from "../screens/NotFoundScreen";
import { useTheme } from "../theme/ThemeProvider";
import { RootStackParamList } from "./types";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      initialRouteName="Main"
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerTintColor: theme.colors.textPrimary,
        headerTitleStyle: {
          fontWeight: "600",
          color: theme.colors.textPrimary,
        },
        headerShadowVisible: true,
        contentStyle: {
          backgroundColor: theme.colors.background,
        },
      }}
    >
      <Stack.Screen
        name="Main"
        component={MainScreen}
        options={{ title: "RN Arch" }}
      />
      <Stack.Screen
        name="Setting"
        component={SettingScreen}
        options={{ title: "Settings" }}
      />
      <Stack.Screen
        name="GithubList"
        component={GithubListScreen}
        options={{ title: "GitHub List" }}
      />
      <Stack.Screen
        name="GithubDetail"
        component={GithubDetailScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="GithubFavorite"
        component={GithubFavoriteScreen}
        options={{ title: "GitHub Favorites" }}
      />
      <Stack.Screen
        name="NotFound"
        component={NotFoundScreen}
        options={{ title: "Not Found" }}
      />
    </Stack.Navigator>
  );
}
