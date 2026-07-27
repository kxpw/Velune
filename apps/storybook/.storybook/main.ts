import tailwindcss from "@tailwindcss/vite";

const rootDir = process
  .cwd()
  .replace(/\\/g, "/")
  .replace(/\/apps\/storybook$/, "");

/**
 * Do not alias `velune/react` to packages/react/src — Storybook should resolve
 * the workspace `velune` package exports (dist) so it validates the published
 * surface. Colocated `*.stories.tsx` under packages/react/src still compile
 * from source for authoring; app-level imports go through the package.
 * Run `pnpm build:packages` first (root `pnpm storybook` does this).
 */
const config = {
  stories: [
    "../src/**/*.stories.@(ts|tsx)",
    "../../../packages/react/src/**/*.stories.@(ts|tsx)",
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  addons: ["@storybook/addon-a11y"],
  staticDirs: ["../public"],
  docs: {
    autodocs: true,
  },
  viteFinal(config: {
    plugins?: unknown[];
    resolve?: { alias?: Record<string, string> };
    server?: { fs?: { allow?: string[] } };
    build?: { target?: string };
    optimizeDeps?: { esbuildOptions?: { target?: string } };
  }) {
    config.plugins = [...(config.plugins ?? []), tailwindcss()];

    config.server = {
      ...config.server,
      fs: {
        ...config.server?.fs,
        allow: Array.from(
          new Set([...(config.server?.fs?.allow ?? []), rootDir]),
        ),
      },
    };

    config.build = {
      ...config.build,
      target: "esnext",
    };

    config.optimizeDeps = {
      ...config.optimizeDeps,
      esbuildOptions: {
        ...config.optimizeDeps?.esbuildOptions,
        target: "esnext",
      },
    };

    return config;
  },
};

export default config;
