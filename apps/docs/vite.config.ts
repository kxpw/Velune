import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Resolve `velune` / `velune/react` through the published package exports
 * (packages/velune/dist), not the React source barrel. That keeps the docs
 * app exercising the same dual-format build, "use client" directives, and
 * export map that consumers install from npm. Run `pnpm build:packages`
 * before `dev` / `build` / `test` when dist is missing (root scripts do this).
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  optimizeDeps: {
    esbuildOptions: {
      target: "esnext",
    },
  },
  build: {
    target: "esnext",
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("/prism-react-renderer/")) return "syntax";
          const isTanStackVirtual =
            id.includes("/node_modules/.pnpm/@tanstack+react-virtual@") ||
            id.includes("/node_modules/.pnpm/@tanstack+virtual-core@");
          if (
            (id.includes("/node_modules/.pnpm/@tanstack+") &&
              !isTanStackVirtual) ||
            id.includes("/node_modules/.pnpm/react@") ||
            id.includes("/node_modules/.pnpm/react-dom@") ||
            id.includes("/node_modules/.pnpm/scheduler@") ||
            id.includes("/node_modules/.pnpm/clsx@")
          ) {
            return "framework";
          }
          return undefined;
        },
      },
    },
  },
});
