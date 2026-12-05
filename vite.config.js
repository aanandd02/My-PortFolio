import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "favicon.svg",
        "favicon.png",
        "Anand_Shukla_Resume.pdf",
        "Anand_Shukla_Resume_preview.png",
        "apple-touch-icon.png",
        "masked-icon.svg",
      ],
      workbox: {
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
        navigateFallbackDenylist: [/\.pdf$/i, /^\/api\//],
        globPatterns: ["**/*.{js,css,html,ico,png,svg,webp,pdf}"],
      },
      manifest: {
        name: "Anand Shukla — Data Engineer",
        short_name: "Anand Shukla",
        description:
          "Portfolio of Anand Shukla — Data Engineer (Python, SQL, AWS, YugabyteDB, AI & RAG Systems)",
        theme_color: "#04070f",
        background_color: "#04070f",
        display: "standalone",
        icons: [
          {
            src: "/pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },
    }),
  ],
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom"],
          three: ["three", "@react-three/fiber", "@react-three/drei"],
          motion: ["framer-motion"],
          icons: ["react-icons", "lucide-react"],
          prism: ["prismjs"],
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
