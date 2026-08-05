import { spawnSync } from "node:child_process";
import {
  access,
  mkdir,
  mkdtemp,
  readFile,
  readdir,
  rm,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const packageDir = join(root, "packages/velune");
const reactSourceDir = join(root, "packages/react/src");
const executableExtension = process.platform === "win32" ? ".cmd" : "";
const attwBin = join(root, "node_modules/.bin", `attw${executableExtension}`);
const viteBin = join(root, "node_modules/.bin", `vite${executableExtension}`);
const npmBin = process.platform === "win32" ? "npm.cmd" : "npm";

const packageJson = JSON.parse(
  await readFile(join(packageDir, "package.json"), "utf8"),
);
const docsPackageJson = JSON.parse(
  await readFile(join(root, "apps/docs/package.json"), "utf8"),
);
const requiredPeers = ["react", "react-dom"];
for (const peer of requiredPeers) {
  if (!packageJson.peerDependencies?.[peer]) {
    throw new Error(
      `packages/velune/package.json must declare required peerDependency "${peer}"`,
    );
  }
  if (packageJson.peerDependenciesMeta?.[peer]?.optional === true) {
    throw new Error(
      `packages/velune/package.json must not mark required peer "${peer}" as optional (installers would suppress missing-peer warnings)`,
    );
  }
}
if (!packageJson.peerDependencies?.tailwindcss) {
  throw new Error(
    'packages/velune/package.json must retain the legacy "tailwindcss" peer while the adapter is exported',
  );
}
if (packageJson.peerDependenciesMeta?.tailwindcss?.optional !== true) {
  throw new Error(
    'packages/velune/package.json must mark the legacy "tailwindcss" peer optional',
  );
}

const componentNames = (await readdir(reactSourceDir, { withFileTypes: true }))
  .filter(
    (entry) =>
      entry.isDirectory() &&
      !new Set(["shared", "test-utils", "theme"]).has(entry.name),
  )
  .map((entry) => entry.name)
  .sort();
const entrypoints = [
  ".",
  "./react",
  "./react/theme",
  "./react/theme/tokens",
  ...componentNames.map((name) => `./react/${name}`),
  // Deprecated alias for ./react/text-area.
  "./react/textarea",
];
const specifiers = entrypoints.map((entrypoint) =>
  entrypoint === "." ? "velune" : `velune${entrypoint.slice(1)}`,
);

run(attwBin, [
  "--pack",
  packageDir,
  "--profile",
  "node16",
  "--entrypoints",
  ...entrypoints,
]);

const temporaryDirectory = await mkdtemp(join(tmpdir(), "velune-package-"));
try {
  const packOutput = run(
    npmBin,
    ["pack", "--json", "--pack-destination", temporaryDirectory],
    { cwd: packageDir, capture: true },
  );
  const [packMetadata] = JSON.parse(packOutput);
  if (!packMetadata?.filename || !Array.isArray(packMetadata.files)) {
    throw new Error("npm pack did not return package metadata");
  }

  const packedPaths = new Set(packMetadata.files.map((file) => file.path));
  for (const requiredPath of [
    "LICENSE",
    "README.md",
    "package.json",
    "dist/index.mjs",
    "dist/index.cjs",
    "dist/index.d.ts",
    "dist/index.d.cts",
    "dist/react/theme/index.css",
    "dist/react/tailwind.css",
    "dist/react/button/Button.css",
  ]) {
    if (!packedPaths.has(requiredPath)) {
      throw new Error(`Packed package is missing ${requiredPath}`);
    }
  }

  const leakedSources = [...packedPaths].filter(
    (path) =>
      path.startsWith("src/") ||
      /\.(?:a11y\.)?test\.[cm]?[jt]sx?$/.test(path) ||
      /\.stories\.[cm]?[jt]sx?$/.test(path),
  );
  if (leakedSources.length > 0) {
    throw new Error(
      `Packed package contains development sources:\n${leakedSources.join("\n")}`,
    );
  }

  const consumerDir = join(temporaryDirectory, "consumer");
  await mkdir(consumerDir);
  await writeFile(
    join(consumerDir, "package.json"),
    `${JSON.stringify({ name: "velune-package-smoke", private: true }, null, 2)}\n`,
  );

  const tarballPath = join(temporaryDirectory, packMetadata.filename);
  run(
    npmBin,
    [
      "install",
      "--ignore-scripts",
      "--no-audit",
      "--no-fund",
      "--package-lock=false",
      "--loglevel=error",
      tarballPath,
      "react@18.3.1",
      "react-dom@18.3.1",
    ],
    { cwd: consumerDir, capture: true },
  );
  run(
    process.execPath,
    [
      "--input-type=module",
      "--eval",
      `try {
  await import("tailwindcss");
  throw new Error("Tailwind CSS was installed for the native CSS consumer");
} catch (error) {
  if (error?.code !== "ERR_MODULE_NOT_FOUND") throw error;
}`,
    ],
    { cwd: consumerDir, capture: true },
  );

  const serializedSpecifiers = JSON.stringify(specifiers);
  run(
    process.execPath,
    [
      "--input-type=module",
      "--eval",
      `for (const specifier of ${serializedSpecifiers}) await import(specifier);`,
    ],
    { cwd: consumerDir, capture: true },
  );

  await writeFile(
    join(consumerDir, "ssr.mjs"),
    `import React from "react";
import { renderToString } from "react-dom/server";
import { Button, Input, Table } from "velune/react";

const markup = renderToString(React.createElement("main", null,
  React.createElement(Button, null, "Continue"),
  React.createElement(Input, { "aria-label": "Email", defaultValue: "ada@example.com" }),
  React.createElement(Table, {
    columns: [{ key: "name", title: "Name", dataIndex: "name" }],
    dataSource: [{ id: 1, name: "Ada" }],
    rowKey: "id",
  }),
));
if (!markup.includes("Continue") || !markup.includes("Ada")) {
  throw new Error("SSR output is missing rendered Velune content");
}
`,
  );
  run(process.execPath, ["ssr.mjs"], { cwd: consumerDir, capture: true });

  await mkdir(join(consumerDir, "src"));
  await writeFile(
    join(consumerDir, "index.html"),
    '<div id="root"></div><script type="module" src="/src/main.js"></script>\n',
  );
  await writeFile(
    join(consumerDir, "src/main.js"),
    `import React from "react";
import { createRoot } from "react-dom/client";
import { Button, Card, ThemeProvider } from "velune/react";
import "velune/react/theme.css";

createRoot(document.getElementById("root")).render(
  React.createElement(ThemeProvider, null,
    React.createElement(Card, null, React.createElement(Button, null, "Continue")),
  ),
);
`,
  );
  run(viteBin, ["build"], { cwd: consumerDir, capture: true });
  await access(join(consumerDir, "dist/index.html"));

  const installedThemeCss = await readFile(
    join(consumerDir, "node_modules/velune/dist/react/theme/index.css"),
    "utf8",
  );
  for (const selector of [".gs-button", ".gs-input", ".gs-table"]) {
    if (!installedThemeCss.includes(selector)) {
      throw new Error(
        `Packed native stylesheet is missing representative selector ${selector}`,
      );
    }
  }
  if (/@(?:import|source|theme|utility)\b/.test(installedThemeCss)) {
    throw new Error(
      "Packed native stylesheet contains unresolved imports or Tailwind-only at-rules",
    );
  }

  run(
    npmBin,
    [
      "install",
      "--ignore-scripts",
      "--no-audit",
      "--no-fund",
      "--package-lock=false",
      "--loglevel=error",
      "react@19",
      "react-dom@19",
    ],
    { cwd: consumerDir, capture: true },
  );
  run(process.execPath, ["ssr.mjs"], { cwd: consumerDir, capture: true });
  run(viteBin, ["build"], { cwd: consumerDir, capture: true });
  await access(join(consumerDir, "dist/index.html"));
  run(
    process.execPath,
    [
      "--eval",
      `for (const specifier of ${serializedSpecifiers}) require(specifier);`,
    ],
    { cwd: consumerDir, capture: true },
  );

  run(
    npmBin,
    [
      "install",
      "--ignore-scripts",
      "--no-audit",
      "--no-fund",
      "--package-lock=false",
      "--loglevel=error",
      `tailwindcss@${docsPackageJson.devDependencies.tailwindcss}`,
      `@tailwindcss/vite@${docsPackageJson.devDependencies["@tailwindcss/vite"]}`,
      `vite@${docsPackageJson.devDependencies.vite}`,
    ],
    { cwd: consumerDir, capture: true },
  );
  await writeFile(
    join(consumerDir, "vite.config.mjs"),
    `import tailwindcss from "@tailwindcss/vite";

export default { plugins: [tailwindcss()] };
`,
  );
  await writeFile(
    join(consumerDir, "index.html"),
    '<div id="root"></div><script type="module" src="/src/legacy.js"></script>\n',
  );
  await writeFile(
    join(consumerDir, "src/legacy.js"),
    `import "./legacy.css";

document.getElementById("root").innerHTML =
  '<button class="gs-button bg-gs-surface">Legacy adapter</button>';
`,
  );
  await writeFile(
    join(consumerDir, "src/legacy.css"),
    `@import "tailwindcss";
@import "velune/react/tailwind.css";
@source "./legacy.js";
`,
  );
  const consumerViteBin = join(
    consumerDir,
    "node_modules/.bin",
    `vite${executableExtension}`,
  );
  run(consumerViteBin, ["build"], { cwd: consumerDir, capture: true });
  const legacyAssets = await readdir(join(consumerDir, "dist/assets"));
  const legacyCssPath = legacyAssets.find((asset) => asset.endsWith(".css"));
  if (!legacyCssPath) {
    throw new Error("Legacy Tailwind adapter consumer emitted no CSS asset");
  }
  const legacyCss = await readFile(
    join(consumerDir, "dist/assets", legacyCssPath),
    "utf8",
  );
  for (const selector of [".gs-button", ".bg-gs-surface"]) {
    if (!legacyCss.includes(selector)) {
      throw new Error(
        `Legacy Tailwind adapter output is missing selector ${selector}`,
      );
    }
  }
  if (/@(?:import|source|theme|utility)\b/.test(legacyCss)) {
    throw new Error(
      "Legacy Tailwind adapter output contains unresolved Tailwind at-rules",
    );
  }

  const assetSpecifiers = [
    "velune/react/tailwind.css",
    "velune/react/theme.css",
    "velune/react/theme/tokens.css",
    "velune/react/theme/tokens.json",
    "velune/react/theme/tokens.tailwind.cjs",
    "velune/react/theme/foundations/color-primary.css",
    "velune/react/theme/components/input.css",
  ];
  run(
    process.execPath,
    [
      "--eval",
      `for (const specifier of ${JSON.stringify(assetSpecifiers)}) require.resolve(specifier);`,
    ],
    { cwd: consumerDir, capture: true },
  );

  console.log(
    `Packed velune, resolved ${entrypoints.length} JavaScript entrypoints, and verified native CSS plus legacy Tailwind adapter consumers on React 18 and 19.`,
  );
} finally {
  await rm(temporaryDirectory, { recursive: true, force: true });
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: options.cwd ?? root,
    encoding: "utf8",
    env: process.env,
    stdio: options.capture ? "pipe" : "inherit",
  });
  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    throw new Error(
      [
        `${command} exited with status ${result.status}`,
        result.stdout,
        result.stderr,
      ]
        .filter(Boolean)
        .join("\n"),
    );
  }
  return result.stdout ?? "";
}
