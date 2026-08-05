import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { bundleAsync } from "lightningcss";

const workspaceRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const reactPackage = resolve(workspaceRoot, "packages/react");
const sourceFile = resolve(reactPackage, "src/theme/index.css");
const outputFile = resolve(reactPackage, "dist/theme/index.css");
const componentManifest = resolve(reactPackage, "src/component-styles.css");

const version = (major, minor = 0, patch = 0) =>
  (major << 16) | (minor << 8) | patch;

const result = await bundleAsync({
  filename: sourceFile,
  minify: true,
  projectRoot: reactPackage,
  targets: {
    chrome: version(111),
    firefox: version(113),
    safari: version(16, 2),
  },
});

if (result.warnings.length > 0) {
  throw new Error(
    `Lightning CSS emitted warnings:\n${result.warnings
      .map((warning) => warning.message)
      .join("\n")}`,
  );
}

await mkdir(dirname(outputFile), { recursive: true });
await writeFile(outputFile, result.code);

const componentManifestSource = await readFile(componentManifest, "utf8");
const componentStyles = [
  ...componentManifestSource.matchAll(/@import\s+["'](.+?\.css)["'];/g),
].map((match) => resolve(dirname(componentManifest), match[1]));

await Promise.all(
  componentStyles.map(async (componentStyle) => {
    const relativePath = componentStyle.slice(
      resolve(reactPackage, "src").length + 1,
    );
    const componentOutput = resolve(reactPackage, "dist", relativePath);
    await mkdir(dirname(componentOutput), { recursive: true });
    await copyFile(componentStyle, componentOutput);
  }),
);

console.log(
  `Built ${outputFile.slice(workspaceRoot.length + 1)} with Lightning CSS and copied ${componentStyles.length} component stylesheets.`,
);
