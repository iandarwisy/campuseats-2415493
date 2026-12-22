import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    // Lab 10: Workbox writes dist/sw.js and the manifest from this config.
    VitePWA({
      registerType: "prompt", // a new version waits for the user's Reload (B4)
      manifest: {
        name: "CampusEats: Mahallah Food Pre-order",
        short_name: "CampusEats",
        description: "Pre-order food from IIUM mahallah cafeterias.",
        start_url: "/",
        scope: "/",
        display: "standalone",
        theme_color: "#00685e",
        background_color: "#f7f8fa",
        icons: [
          {
            src: "/icons/pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/icons/pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "/icons/maskable-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
        shortcuts: [
          { name: "My orders", short_name: "Orders", url: "/orders" },
          {
            name: "My favourites",
            short_name: "Favourites",
            url: "/favourites",
          },
        ],
      },
      workbox: {
        // Precache every built file, including the lazy pages (Dashboard, Admin).
        globPatterns: ["**/*.{js,css,html,svg,png,webmanifest}"],
        // Any page URL (/vendor/abc, /orders) opens offline from index.html...
        navigateFallback: "/index.html",
        // ...except /__/auth/ (Firebase Hosting): Google sign-in needs the network.
        navigateFallbackDenylist: [/^\/__\//],
        // Each urlPattern is copied into sw.js as text: write it in full.
        runtimeCaching: [
          {
            // Menu photos: links to other sites, and a photo rarely changes.
            urlPattern: ({ request }) => request.destination === "image",
            handler: "CacheFirst",
            options: {
              cacheName: "menu-images",
              expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 30 },
              // 0 = an image from another site (an "opaque" response)
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/setupTests.js"],
  },
});
