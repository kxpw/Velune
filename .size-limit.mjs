import { readFileSync } from "node:fs";

const fileOnly = ["@size-limit/esbuild"];

function packageArtifact(name, path, limit) {
  return {
    name,
    path,
    gzip: true,
    limit,
    disablePlugins: fileOnly,
  };
}

function consumerComponent(name, directory, limit) {
  return {
    name: `velune/react/${name} (first-load consumer bundle)`,
    path: `packages/velune/dist/react/${directory}/index.mjs`,
    gzip: true,
    ignore: ["react", "react-dom"],
    limit,
    modifyEsbuildConfig: configureConsumerBuild,
  };
}

function configureConsumerBuild(config) {
  return {
    ...config,
    format: "esm",
    logLevel: "silent",
    plugins: [
      ...(config.plugins ?? []),
      {
        name: "defer-optional-ui-chunks",
        setup(build) {
          build.onResolve(
            {
              filter:
                /(?:virtual-table\/VirtualTable|VirtualTable-[^/]+\.mjs|select\/SelectVirtualList|SelectVirtualList-[^/]+\.mjs|combobox\/ComboboxVirtualList|ComboboxVirtualList-[^/]+\.mjs|date-range-picker\/DateRangeCalendar|DateRangeCalendar-[^/]+\.mjs|dropdown-menu\/DropdownMenuPanel|DropdownMenuPanel-[^/]+\.mjs)$/,
            },
            (args) =>
              args.kind === "dynamic-import"
                ? { path: args.path, external: true }
                : null,
          );
        },
      },
    ],
  };
}

const componentBudgets = {
  "relief-card": "3 kB",
  alert: "3 kB",
  "aspect-ratio": "1 kB",
  avatar: "2.5 kB",
  badge: "2 kB",
  breadcrumb: "2.5 kB",
  combobox: "8.35 kB",
  slider: "3 kB",
  box: "1.5 kB",
  button: "5.2 kB",
  card: "2.5 kB",
  checkbox: "4.5 kB",
  accordion: "4 kB",
  "date-picker": "10 kB",
  "date-range-picker": "7.3 kB",
  container: "1.2 kB",
  separator: "1.5 kB",
  sheet: "5.75 kB",
  "dropdown-menu": "7.05 kB",
  empty: "1.2 kB",
  flex: "1.5 kB",
  form: "3.5 kB",
  grid: "1.5 kB",
  icon: "1 kB",
  input: "6.2 kB",
  kbd: "1 kB",
  list: "3.5 kB",
  dialog: "5.5 kB",
  pagination: "12.15 kB",
  popover: "5.55 kB",
  progress: "3.2 kB",
  radio: "5 kB",
  "scroll-area": "1 kB",
  select: "10.5 kB",
  sidebar: "12.9 kB",
  skeleton: "2.5 kB",
  spinner: "2 kB",
  stack: "1.5 kB",
  switch: "3.5 kB",
  table: "10.9 kB",
  tabs: "4 kB",
  tag: "2.5 kB",
  text: "2 kB",
  theme: "11.8 kB",
  "text-area": "4 kB",
  toast: "6.2 kB",
  tooltip: "5.1 kB",
  "virtual-table": "18 kB",
  wizard: "7 kB",
};

const reactPackage = JSON.parse(
  readFileSync(
    new URL("./packages/react/package.json", import.meta.url),
    "utf8",
  ),
);
const componentEntries = Object.entries(reactPackage.exports).flatMap(
  ([subpath, definition]) => {
    const importTarget =
      typeof definition === "object" && definition !== null
        ? typeof definition.import === "string"
          ? definition.import
          : definition.import?.default
        : null;
    const match =
      importTarget?.match(/^\.\/dist\/([^/]+)\/index\.mjs$/) ?? null;
    // ./textarea is a deprecated alias of ./text-area; measure it once.
    if (subpath === "." || subpath === "./textarea" || !match) return [];

    const name = subpath.slice(2);
    const limit = componentBudgets[name];
    if (!limit) {
      throw new Error(`Missing size budget for velune/react/${name}`);
    }

    return [consumerComponent(name, match[1], limit)];
  },
);

const unknownComponentBudgets = Object.keys(componentBudgets).filter(
  (name) =>
    !componentEntries.some(
      (entry) =>
        entry.name === `velune/react/${name} (first-load consumer bundle)`,
    ),
);
if (unknownComponentBudgets.length > 0) {
  throw new Error(
    `Size budgets do not match public React exports: ${unknownComponentBudgets.join(", ")}`,
  );
}

export default [
  packageArtifact(
    "velune/react (full package)",
    ["packages/velune/dist/react/*.mjs", "packages/velune/dist/react/*.css"],
    "182 kB",
  ),
  ...componentEntries,
  {
    name: "velune/react common basket (first-load consumer bundle)",
    path: "tooling/size-limit/react-basket.mjs",
    gzip: true,
    ignore: ["react", "react-dom"],
    limit: "24.2 kB",
    modifyEsbuildConfig: configureConsumerBuild,
  },
  packageArtifact("@velune/hooks", "packages/hooks/dist/index.mjs", "2.15 kB"),
  packageArtifact(
    "velune (framework-neutral root)",
    "packages/velune/dist/index.mjs",
    "100 B",
  ),
];
