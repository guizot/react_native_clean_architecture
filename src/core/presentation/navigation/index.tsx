import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { useTheme } from "../theme/ThemeProvider";
import LinkingConfiguration from "./LinkingConfiguration";
import RootNavigator from "./RootNavigator";

export default function Navigation() {
  const { theme } = useTheme();

  return (
    <>
      <StatusBar style={theme.isDark ? "light" : "dark"} />
      <NavigationContainer
        linking={LinkingConfiguration}
        theme={theme.navigationTheme}
      >
        <RootNavigator />
      </NavigationContainer>
    </>
  );
}
