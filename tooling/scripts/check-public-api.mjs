import { access, readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const distDir = join(root, "packages/velune/dist/react");
const baselinePath = join(root, "docs/public-api.json");
const update = process.argv.includes("--update");

const entrypoints = ["index.d.ts"];
for (const entry of await readdir(distDir, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;

  const entrypoint = join(entry.name, "index.d.ts");
  try {
    await access(join(distDir, entrypoint));
    entrypoints.push(entrypoint);
  } catch {
    // Native CSS can create stylesheet-only directories such as `shared`.
  }
}
entrypoints.sort();

const declarationFiles = await listDeclarationFiles(distDir);
const program = ts.createProgram(declarationFiles, {
  allowJs: false,
  module: ts.ModuleKind.NodeNext,
  moduleResolution: ts.ModuleResolutionKind.NodeNext,
  skipLibCheck: true,
  target: ts.ScriptTarget.ES2022,
});
const checker = program.getTypeChecker();
const manifest = {};

for (const entrypoint of entrypoints) {
  const declarationPath = join(distDir, entrypoint);
  const sourceFile = program.getSourceFile(declarationPath);
  const moduleSymbol = sourceFile && checker.getSymbolAtLocation(sourceFile);
  if (!sourceFile || !moduleSymbol) {
    throw new Error(`Unable to inspect ${relative(root, declarationPath)}`);
  }

  const runtimePath = declarationPath.replace(/\.d\.ts$/, ".mjs");
  const runtimeExports = Object.keys(await import(pathToFileURL(runtimePath)))
    .filter((name) => name !== "default")
    .sort();
  const typeExports = checker
    .getExportsOfModule(moduleSymbol)
    .map((symbol) => describeSymbol(symbol, checker, sourceFile))
    .sort((left, right) => left.name.localeCompare(right.name));

  const publicPath =
    entrypoint === "index.d.ts"
      ? "velune/react"
      : `velune/react/${dirname(entrypoint)}`;
  manifest[publicPath] = { runtimeExports, typeExports };
}

const serialized = `${JSON.stringify(manifest, null, 2)}\n`;
if (update) {
  await writeFile(baselinePath, serialized);
  console.log(`Updated ${relative(root, baselinePath)}.`);
} else {
  const baseline = await readFile(baselinePath, "utf8").catch(() => "");
  if (baseline !== serialized) {
    throw new Error(
      "Public API changed. Review the change, add a changeset, then run `pnpm api:update` to accept it.",
    );
  }
  console.log(`Public API matches ${entrypoints.length} frozen entrypoints.`);
}

function describeSymbol(symbol, checker, location) {
  const resolved =
    symbol.flags & ts.SymbolFlags.Alias
      ? checker.getAliasedSymbol(symbol)
      : symbol;
  const hasValue = Boolean(resolved.flags & ts.SymbolFlags.Value);
  const hasType = Boolean(resolved.flags & ts.SymbolFlags.Type);
  const description = { name: symbol.name };
  if (hasValue) {
    description.value = checker.typeToString(
      checker.getTypeOfSymbolAtLocation(resolved, location),
      location,
      ts.TypeFormatFlags.NoTruncation |
        ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope,
    );
  }
  if (hasType) {
    description.type = checker.typeToString(
      checker.getDeclaredTypeOfSymbol(resolved),
      location,
      ts.TypeFormatFlags.NoTruncation |
        ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope,
    );
    description.declarations = (resolved.declarations ?? [])
      .filter((declaration) =>
        declaration.getSourceFile().fileName.startsWith(distDir),
      )
      .map((declaration) => declaration.getText())
      .sort();
  }
  return description;
}

async function listDeclarationFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) return listDeclarationFiles(path);
      return entry.name.endsWith(".d.ts") ? [path] : [];
    }),
  );
  return nested.flat();
}
