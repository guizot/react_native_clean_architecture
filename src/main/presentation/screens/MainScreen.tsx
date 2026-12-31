import React, { useLayoutEffect } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { RootStackScreenProps } from "src/core/presentation/navigation/types";
import { useTheme } from "src/core/presentation/theme/ThemeProvider";

interface ShowcaseItem {
  id: "GithubList";
  title: string;
  subtitle: string;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "GithubList",
    title: "GitHub List",
    subtitle: "REST API, React Query pagination, expo-sqlite favorites",
  },
];

export default function MainScreen({
  navigation,
}: RootStackScreenProps<"Main">) {
  const { theme } = useTheme();
  const { colors } = theme;
  const insets = useSafeAreaInsets();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          onPress={() => navigation.navigate("Setting")}
          style={styles.headerButton}
          accessibilityLabel="Open settings"
        >
          <Ionicons
            name="settings-outline"
            size={23}
            color={colors.textPrimary}
          />
        </TouchableOpacity>
      ),
    });
  }, [navigation, colors.textPrimary]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={SHOWCASE_ITEMS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: 16 + insets.bottom },
        ]}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate(item.id)}
            style={[
              styles.item,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
            activeOpacity={0.75}
          >
            <View style={styles.tile}>
              <View style={styles.textContainer}>
                <Text style={[styles.title, { color: colors.textPrimary }]}>
                  {item.title}
                </Text>
                <Text
                  style={[styles.subtitle, { color: colors.textSecondary }]}
                >
                  {item.subtitle}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward-outline"
                size={22}
                color={colors.textSecondary}
                style={styles.trailing}
              />
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerButton: {
    padding: 4,
  },
  list: {
    padding: 16,
  },
  item: {
    padding: 16,
    marginVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  tile: {
    flexDirection: "row",
    alignItems: "center",
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
  },
  trailing: {
    marginLeft: 8,
  },
});
