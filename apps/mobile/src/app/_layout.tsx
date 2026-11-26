import "../../tamagui.generated.css";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "expo-router/react-navigation";
import { Stack } from "expo-router/stack";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "react-native";
import { TamaguiProvider } from "tamagui";
import { tamaguiConfig } from "../../tamagui.config";

const convexUrl = process.env.EXPO_PUBLIC_CONVEX_URL;
const convex = convexUrl ? new ConvexReactClient(convexUrl) : null;

export default function RootLayout() {
  const scheme = useColorScheme() ?? "light";
  const content = (
    <TamaguiProvider config={tamaguiConfig} defaultTheme={scheme}>
      <ThemeProvider value={scheme === "dark" ? DarkTheme : DefaultTheme}>
        <StatusBar />
        <Stack screenOptions={{ headerShown: false }} />
      </ThemeProvider>
    </TamaguiProvider>
  );

  return convex ? (
    <ConvexProvider client={convex}>{content}</ConvexProvider>
  ) : (
    content
  );
}
