import React, {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown, FadeOutDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../theme/ThemeProvider";

export interface ToastOptions {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  durationMs?: number;
}

interface ToastContextValue {
  showToast: (options: ToastOptions) => void;
  hideToast: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export const ToastProvider = ({ children }: PropsWithChildren) => {
  const { theme } = useTheme();
  const { colors } = theme;
  const insets = useSafeAreaInsets();
  const [toast, setToast] = useState<ToastOptions | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hideToast = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setToast(null);
  }, []);

  const showToast = useCallback((options: ToastOptions) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setToast(options);
    timerRef.current = setTimeout(() => {
      setToast(null);
      timerRef.current = null;
    }, options.durationMs ?? 3500);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, hideToast }}>
      <View style={styles.root}>
        {children}
        {toast ? (
          <Animated.View
            entering={FadeInDown.duration(180)}
            exiting={FadeOutDown.duration(160)}
            style={[
              styles.toastContainer,
              {
                backgroundColor: colors.inverseSurface,
                bottom: 20 + insets.bottom,
              },
            ]}
          >
            <Text
              style={[styles.toastText, { color: colors.inverseOnSurface }]}
              numberOfLines={2}
            >
              {toast.message}
            </Text>
            {toast.actionLabel && toast.onAction ? (
              <TouchableOpacity
                onPress={() => {
                  const action = toast.onAction;
                  hideToast();
                  action?.();
                }}
                style={styles.actionButton}
              >
                <Text
                  style={[styles.actionText, { color: colors.inverseAction }]}
                >
                  {toast.actionLabel}
                </Text>
              </TouchableOpacity>
            ) : null}
          </Animated.View>
        ) : null}
      </View>
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextValue => {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("ToastProvider is not provided.");
  }
  return ctx;
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  toastContainer: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 28,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 6,
    shadowColor: "#000000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
  },
  toastText: {
    fontSize: 14,
    flex: 1,
    marginRight: 12,
  },
  actionButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  actionText: {
    fontSize: 14,
    fontWeight: "700",
    textDecorationLine: "underline",
  },
});
