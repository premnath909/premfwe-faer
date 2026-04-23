import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "app.lovable.preparena",
  appName: "PrepArena",
  webDir: "dist",
  server: {
    // For hot-reload from Lovable preview during development.
    // Remove `url` before building the final Playstore release so the app
    // loads the bundled `dist/` instead of the sandbox preview.
    url: "https://2f1dd447-6644-4e2d-a34b-a1c892465593.lovableproject.com?forceHideBadge=true",
    cleartext: true,
  },
  plugins: {
    AdMob: {
      // Replace with your real AdMob App ID before publishing.
      // Test App ID is safe for development.
      appId: "ca-app-pub-3940256099942544~3347511713",
    },
  },
};

export default config;
