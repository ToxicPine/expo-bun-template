import type { ExpoConfig } from "expo/config";

const experiments: ExpoConfig["experiments"] & {
  noxcturnalTransformWorker: boolean;
} = {
  reactCompiler: true,
  noxcturnalTransformWorker: true,
};

const ICON_GROUND = "#E6F4FE";

const config: ExpoConfig = {
  name: "Expo Bun Template",
  slug: "expo-bun-template",
  version: "1.0.0",
  scheme: "expo-bun-template",
  icon: "./assets/icon.png",
  userInterfaceStyle: "automatic",
  ios: {
    bundleIdentifier: "com.example.expobuntemplate",
    supportsTablet: true,
    infoPlist: { ITSAppUsesNonExemptEncryption: false },
  },
  android: {
    package: "com.example.expobuntemplate",
    // Off: with it, Android 16 delivers Back to no handler of React Native's, and
    // Back from any screen sent the app to the background.
    predictiveBackGestureEnabled: false,
    adaptiveIcon: {
      backgroundColor: ICON_GROUND,
      foregroundImage: "./assets/android-icon-foreground.png",
      backgroundImage: "./assets/android-icon-background.png",
      monochromeImage: "./assets/android-icon-monochrome.png",
    },
  },
  web: { bundler: "metro", output: "static", favicon: "./assets/favicon.png" },
  plugins: [
    "expo-router",
    "expo-dev-client",
    [
      "expo-splash-screen",
      {
        image: "./assets/splash-icon.png",
        imageWidth: 160,
        backgroundColor: ICON_GROUND,
      },
    ],
  ],
  experiments,
};

export default config;
