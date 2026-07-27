import { readdir, readFile } from "node:fs/promises";
import { builtinModules } from "node:module";
import { join, relative } from "node:path";

// Guards the published dependency graph: production source may only import
// packages declared in its own `dependencies` or `peerDependencies`. A
// devDependency import is invisible locally (pnpm installs it, and tsup happily
// inlines it) but ships the code to consumers, or fails to resolve for anyone
// who builds from source.
const PACKAGES = ["packages/react", "packages/hooks"];
const NON_PRODUCTION_FILE =
  /\.(test|type-test|stories)\.(ts|tsx)$|\/test-utils\//;
const SOURCE_FILE = /\.(ts|tsx)$/;

// Static imports, re-exports, and dynamic imports of a literal specifier.
const SPECIFIER_PATTERNS = [
  /(?:^|\n)\s*import\s+[^"';]*?from\s*["']([^"']+)["']/g,
  /(?:^|\n)\s*import\s*["']([^"']+)["']/g,
  /(?:^|\n)\s*export\s+[^"';]*?from\s*["']([^"']+)["']/g,
  /\bimport\s*\(\s*["']([^"']+)["']\s*\)/g,
];

const root = process.cwd();
const builtins = new Set([
  ...builtinModules,
  ...builtinModules.map((name) => `node:${name}`),
]);

const failures = [];
let checkedFiles = 0;
let checkedImports = 0;

for (const packageDir of PACKAGES) {
  const manifest = JSON.parse(
    await readFile(join(root, packageDir, "package.json"), "utf8"),
  );
  const allowed = new Set([
    ...Object.keys(manifest.dependencies ?? {}),
    ...Object.keys(manifest.peerDependencies ?? {}),
  ]);
  const devOnly = new Set(Object.keys(manifest.devDependencies ?? {}));

  const files = await listSourceFiles(join(root, packageDir, "src"));
  for (const file of files) {
    const relativePath = relative(root, file).replaceAll("\\", "/");
    if (NON_PRODUCTION_FILE.test(relativePath)) continue;

    checkedFiles += 1;
    const code = await readFile(file, "utf8");
    for (const specifier of collectSpecifiers(code)) {
      if (specifier.startsWith(".") || specifier.startsWith("/")) continue;
      if (builtins.has(specifier)) continue;

      checkedImports += 1;
      const name = packageNameOf(specifier);
      if (allowed.has(name)) continue;

      failures.push(
        devOnly.has(name)
          ? `${relativePath} imports "${specifier}" from devDependencies — consumers never install it`
          : `${relativePath} imports "${specifier}" which ${manifest.name} does not declare as a dependency or peerDependency`,
      );
    }
  }
}

if (failures.length > 0) {
  throw new Error(
    `Source dependency checks failed:\n${[...new Set(failures)].map((failure) => `- ${failure}`).join("\n")}`,
  );
}

console.log(
  `All ${checkedImports} external imports across ${checkedFiles} production source files resolve to declared dependencies.`,
);

function collectSpecifiers(code) {
  const specifiers = new Set();
  for (const pattern of SPECIFIER_PATTERNS) {
    for (const match of code.matchAll(pattern)) {
      specifiers.add(match[1]);
    }
  }
  return specifiers;
}

function packageNameOf(specifier) {
  const segments = specifier.split("/");
  return specifier.startsWith("@")
    ? segments.slice(0, 2).join("/")
    : segments[0];
}

async function listSourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) => {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) return listSourceFiles(path);
      return SOURCE_FILE.test(entry.name) ? [path] : [];
    }),
  );
  return files.flat();
}
