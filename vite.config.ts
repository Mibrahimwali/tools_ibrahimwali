import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  server: { host: "127.0.0.1", port: 4175 },
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: isSsrBuild
          ? undefined
          : (id: string) => {
              if (
                id.includes("node_modules/react/") ||
                id.includes("node_modules/react-dom/") ||
                id.includes("node_modules/scheduler/")
              )
                return "react-vendor";
              if (id.endsWith("/data/ai-prompts.ts")) return "ai-catalog";
            },
      },
    },
  },
}));
