import {
  parseComponentApiReference,
  type ComponentApiReference,
} from "./api-reference-core";

export type {
  ApiProp,
  ApiPropGroup,
  ApiTypeAlias,
  ComponentApiReference,
} from "./api-reference-core";

const typeSourceLoaders = import.meta.glob(
  [
    "../../../../packages/react/src/*/*.types.ts",
    "../../../../packages/react/src/shared/*.ts",
    "!../../../../packages/react/src/shared/*.test.ts",
  ],
  {
    query: "?raw",
    import: "default",
  },
) as Record<string, () => Promise<unknown>>;

const typeSourceCount = Object.keys(typeSourceLoaders).length;
const referenceCache = new Map<string, ComponentApiReference>();
const sourceCache = new Map<string, string | undefined>();
const sourceLoadersBySlug = new Map<
  string,
  Array<{ path: string; load: () => Promise<unknown> }>
>();
const sourceLoadersByPath = new Map<string, () => Promise<unknown>>();

for (const [path, loader] of Object.entries(typeSourceLoaders)) {
  const normalizedPath = path.replace(/\\/g, "/");
  sourceLoadersByPath.set(normalizedPath, loader);
  const match = normalizedPath.match(/\/src\/([^/]+)\//);
  if (!match || match[1] === "shared") {
    continue;
  }
  const slug = match[1]!.toLowerCase();
  const group = sourceLoadersBySlug.get(slug) ?? [];
  group.push({ path: normalizedPath, load: loader });
  sourceLoadersBySlug.set(slug, group);
}

function resolveRelativeModulePath(fromPath: string, specifier: string): string {
  const segments = fromPath.split("/");
  segments.pop();
  for (const segment of specifier.split("/")) {
    if (segment === "..") segments.pop();
    else if (segment !== ".") segments.push(segment);
  }
  return `${segments.join("/")}.ts`;
}

async function loadSource(path: string): Promise<string | undefined> {
  if (sourceCache.has(path)) return sourceCache.get(path);
  const load = sourceLoadersByPath.get(path);
  const source = load ? asSourceText(await load()) : undefined;
  sourceCache.set(path, source);
  return source;
}

async function collectImportedAliases(
  source: string,
  sourcePath: string,
  aliases: Map<string, string>,
  visited: Set<string>,
): Promise<void> {
  const imports = Array.from(
    source.matchAll(/from\s+["'](\.\.[^"']+)["']/g),
    (match) => match[1]!,
  );

  for (const specifier of imports) {
    const importedPath = resolveRelativeModulePath(sourcePath, specifier);
    if (visited.has(importedPath)) continue;
    visited.add(importedPath);
    const importedSource = await loadSource(importedPath);
    if (!importedSource) continue;
    await collectImportedAliases(
      importedSource,
      importedPath,
      aliases,
      visited,
    );
    for (const alias of parseComponentApiReference(importedSource).aliases) {
      aliases.set(alias.name, alias.value);
    }
  }
}

function asSourceText(value: unknown): string | undefined {
  if (typeof value === "string" && value.length > 0) return value;
  if (value && typeof value === "object" && "default" in value) {
    const nested = (value as { default: unknown }).default;
    if (typeof nested === "string" && nested.length > 0) return nested;
  }
  return undefined;
}

export async function getComponentApiReference(slug: string) {
  const normalizedSlug = slug.toLowerCase();
  const cached = referenceCache.get(normalizedSlug);
  if (cached) return cached;

  const loaders = sourceLoadersBySlug.get(normalizedSlug) ?? [];
  for (const { path, load } of loaders) {
    const text = asSourceText(await load());
    if (text) {
      sourceCache.set(path, text);
      const externalAliases = new Map<string, string>();
      await collectImportedAliases(text, path, externalAliases, new Set([path]));
      const reference = parseComponentApiReference(text, externalAliases);
      referenceCache.set(normalizedSlug, reference);
      return reference;
    }
  }

  const empty = parseComponentApiReference(undefined);
  referenceCache.set(normalizedSlug, empty);
  return empty;
}

/** Test helper: how many type modules the docs glob resolved. */
export function getApiTypeSourceCount(): number {
  return typeSourceCount;
}
