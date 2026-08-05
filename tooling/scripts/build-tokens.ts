import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { format } from "prettier";
import {
  generateColorScale,
  formatOklch,
  hexToOklch,
} from "../../packages/react/src/theme/color";

type TokenMap = Record<string, string>;

const semanticColorGroups: Record<string, string[]> = {
  "color-primary": [
    "color-primary",
    "color-primary-hover",
    "color-primary-active",
    "color-primary-strong",
    "color-primary-strong-hover",
    "color-primary-strong-active",
    "color-info",
    "color-on-primary",
  ],
  "color-success": ["color-success"],
  "color-warning": ["color-warning"],
  "color-error": ["color-error", "color-on-danger"],
  "color-surface": [
    "color-canvas",
    "color-surface",
    "color-surface-raised",
    "color-surface-mist",
    "surface-highlight",
    "surface-sheen",
  ],
  "color-text": [
    "color-text-primary",
    "color-text-secondary",
    "color-text-disabled",
    "color-text-accent",
  ],
  "color-border": [
    "color-border-default",
    "color-border-strong",
    "color-border-decorative",
  ],
  "color-action": ["color-action-hover", "color-action-active"],
  "color-focus": ["color-focus-ring", "color-border-focus"],
};

const forcedColorValues: TokenMap = {
  "color-primary": "Highlight",
  "color-primary-hover": "Highlight",
  "color-primary-active": "Highlight",
  "color-primary-strong": "Highlight",
  "color-primary-strong-hover": "Highlight",
  "color-primary-strong-active": "Highlight",
  "color-success": "CanvasText",
  "color-warning": "CanvasText",
  "color-error": "CanvasText",
  "color-info": "CanvasText",
  "color-canvas": "Canvas",
  "color-surface": "Canvas",
  "color-surface-raised": "Canvas",
  "color-surface-mist": "Canvas",
  "color-text-primary": "CanvasText",
  "color-text-secondary": "CanvasText",
  "color-text-disabled": "GrayText",
  "color-text-accent": "LinkText",
  "color-border-default": "CanvasText",
  "color-border-strong": "CanvasText",
  "color-border-decorative": "CanvasText",
  "color-border-focus": "Highlight",
  "color-action-hover": "ButtonFace",
  "color-action-active": "ButtonFace",
  "color-focus-ring": "Highlight",
  "color-on-primary": "HighlightText",
  "color-on-danger": "HighlightText",
  "surface-highlight": "none",
  "surface-sheen": "none",
};

type TokenSource = {
  colorScales: Record<string, Record<string, string>>;
  semantic: Record<"light" | "dark" | "highContrast", TokenMap>;
  tokens: Record<string, TokenMap> & {
    componentDark?: TokenMap;
    componentHighContrast?: TokenMap;
    componentForcedColors?: TokenMap;
    /** Dark-mode overrides for foundation shadow tokens. */
    shadowDark?: TokenMap;
  };
};

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "../..");
const reactDir = join(rootDir, "packages/react");
const themeDir = join(reactDir, "src/theme");
const sourceFile = join(reactDir, "tokens.json");
const cssFile = join(themeDir, "tokens.css");
const foundationCssFile = join(themeDir, "foundation.css");
const foundationGroupCssDir = join(themeDir, "foundations");
const componentCssDir = join(themeDir, "components");
const tsFile = join(themeDir, "tokens.ts");
const tailwindFile = join(reactDir, "tokens.tailwind.cjs");

let source: TokenSource;
let referenceColors: TokenMap;
let foundationTokenGroups: Record<string, TokenMap>;
let foundationTokens: TokenMap;
let foundationRootTokens: TokenMap;
let componentTokens: TokenMap;
let componentDarkTokens: TokenMap;
let componentHighContrastTokens: TokenMap;
let componentForcedColorTokens: TokenMap;
let shadowDarkTokens: TokenMap;
let lightTokens: TokenMap;
let allTokens: Record<string, unknown>;

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});

async function main(): Promise<void> {
  source = JSON.parse(await readFile(sourceFile, "utf8")) as TokenSource;
  referenceColors = buildReferenceColors(source.colorScales);
  const {
    component = {},
    componentDark = {},
    componentHighContrast = {},
    componentForcedColors = {},
    shadowDark = {},
    ...foundationGroups
  } = source.tokens;
  foundationTokenGroups = Object.fromEntries(
    Object.entries(foundationGroups).map(([name, tokens]) => [
      name,
      resolveMap(tokens),
    ]),
  );
  foundationTokens = Object.assign({}, ...Object.values(foundationTokenGroups));
  componentTokens = resolveMap(component);
  componentDarkTokens = resolveMap(componentDark);
  componentHighContrastTokens = resolveMap(componentHighContrast);
  componentForcedColorTokens = resolveMap(componentForcedColors);
  shadowDarkTokens = resolveMap(shadowDark);
  lightTokens = resolveMap(source.semantic.light);
  foundationRootTokens = {
    ...referenceColors,
    ...foundationTokens,
    ...lightTokens,
  };
  allTokens = {
    reference: referenceColors,
    semantic: source.semantic,
    ...foundationGroups,
    shadowDark,
    component,
    componentDark,
    componentHighContrast,
    componentForcedColors,
  };

  await rm(componentCssDir, { recursive: true, force: true });
  await rm(foundationGroupCssDir, { recursive: true, force: true });
  validateSemanticColorGroups();
  validateShadowDarkTokens();
  validateSemanticPrimitiveAliases();
  const componentPrefixes = Array.from(
    new Set(Object.keys(componentTokens).map(tokenPrefix)),
  );
  await Promise.all([
    writeGenerated(cssFile, buildCss()),
    writeGenerated(foundationCssFile, buildFoundationCss()),
    ...Object.entries(semanticColorGroups).map(([name, tokenNames]) =>
      writeGenerated(
        join(foundationGroupCssDir, `${name}.css`),
        buildSemanticColorCss(tokenNames),
      ),
    ),
    ...Object.keys(source.colorScales).map((name) =>
      writeGenerated(
        join(foundationGroupCssDir, `color-${name}.css`),
        buildCssDocument(
          filterTokenNamespace(referenceColors, `color-${name}`),
          {},
          {},
        ),
      ),
    ),
    ...Object.entries(foundationTokenGroups).map(([name, tokens]) =>
      writeGenerated(
        join(foundationGroupCssDir, `${normalizeGroupName(name)}.css`),
        buildCssDocument(
          tokens,
          name === "shadow" ? shadowDarkTokens : {},
          {},
          {
            fontFace: name === "font",
            motionOverrides: name === "motion",
          },
        ),
      ),
    ),
    ...componentPrefixes.map((prefix) =>
      writeGenerated(
        join(componentCssDir, `${prefix}.css`),
        buildComponentCss(prefix),
      ),
    ),
    writeGenerated(tsFile, buildTs()),
    writeGenerated(tailwindFile, buildTailwindPreset()),
  ]);
}

function buildReferenceColors(
  colorScales: Record<string, Record<string, string>>,
): TokenMap {
  const colorEntries = Object.entries(colorScales).flatMap(([name, scale]) => {
    const seed = scale["500"];
    if (!seed) {
      throw new Error(`Color scale "${name}" must define a 500 stop.`);
    }

    // Keep the seed itself as `color-<name>` so semantic tokens can alias the
    // brand color exactly (scale stops intentionally re-lightness the ramp).
    const seedToken: Array<[string, string]> = [
      [`color-${name}`, formatOklch(hexToOklch(seed))],
    ];

    const resolvedScale =
      name === "neutral" ? scale : { ...generateColorScale(seed), ...scale };

    return [
      ...seedToken,
      ...Object.entries(resolvedScale).map(([stop, value]) => [
        `color-${name}-${stop}`,
        value.startsWith("#") ? formatOklch(hexToOklch(value)) : value,
      ]),
      ...(name === "neutral"
        ? [["color-neutral-1000", "var(--color-neutral-900)"]]
        : []),
    ];
  });

  return Object.fromEntries(colorEntries);
}

function resolveValue(value: string): string {
  return value.replace(/\{([^}]+)\}/g, (_, path: string) => {
    return cssVarReference(path);
  });
}

function resolveMap(map: TokenMap): TokenMap {
  return Object.fromEntries(
    Object.entries(map).map(([key, value]) => [key, resolveValue(value)]),
  );
}

/**
 * CSS custom property names are identifiers — `.` must be escaped or the
 * declaration is dropped by the browser (`--space-1.5` parses as `--space-1`
 * plus a `.5` dimension).
 */
function cssVarName(name: string): string {
  return name.replace(/\./g, "\\.");
}

function cssVarReference(name: string): string {
  return `var(--${cssVarName(name)})`;
}

function cssBlock(selector: string, tokens: TokenMap): string {
  const declarations = Object.entries(tokens)
    .map(([key, value]) => `  --${cssVarName(key)}: ${resolveValue(value)};`)
    .join("\n");
  return `${selector} {\n${declarations}\n}`;
}

function indentBlock(block: string): string {
  return block
    .split("\n")
    .map((line) => `  ${line}`)
    .join("\n");
}

function buildCss(): string {
  const prefixes = Array.from(
    new Set(Object.keys(componentTokens).map(tokenPrefix)),
  ).sort();
  const imports = [
    '@import "./foundation.css";',
    ...prefixes.map((prefix) => `@import "./components/${prefix}.css";`),
  ].join("\n");
  return [
    "/* This file is generated by tooling/scripts/build-tokens.ts. */",
    "/* Aggregates foundation + component sheets; values live in those files only. */",
    imports,
    "",
  ].join("\n");
}

function buildFoundationCss(): string {
  return buildCssDocument(
    foundationRootTokens,
    {
      ...resolveMap(source.semantic.dark),
      ...shadowDarkTokens,
    },
    resolveMap(source.semantic.highContrast),
    {
      forcedColors: Object.keys(forcedColorValues),
      motionOverrides: true,
    },
  );
}

function buildSemanticColorCss(tokenNames: string[]): string {
  return buildCssDocument(
    filterTokenNames(lightTokens, tokenNames),
    filterTokenNames(resolveMap(source.semantic.dark), tokenNames),
    filterTokenNames(resolveMap(source.semantic.highContrast), tokenNames),
    { forcedColors: tokenNames },
  );
}

function validateSemanticColorGroups(): void {
  const groupedNames = Object.values(semanticColorGroups).flat().sort();
  const semanticNames = Object.keys(source.semantic.light).sort();
  if (
    groupedNames.length !== new Set(groupedNames).size ||
    groupedNames.join("\n") !== semanticNames.join("\n")
  ) {
    throw new Error(
      "Semantic color groups must cover every light-mode token once",
    );
  }
}

function validateShadowDarkTokens(): void {
  const lightNames = Object.keys(source.tokens.shadow ?? {}).sort();
  const darkNames = Object.keys(source.tokens.shadowDark ?? {}).sort();
  if (lightNames.join("\n") !== darkNames.join("\n")) {
    throw new Error(
      "tokens.shadowDark must define the same keys as tokens.shadow",
    );
  }
}

/**
 * Light / dark / high-contrast color roles must alias the primitive ramp
 * (`{color-biscuit-500}`, `{color-neutral}`, …) or compose from other CSS
 * variables. Bare hex disconnects brand seeds from the semantic layer.
 */
function validateSemanticPrimitiveAliases(): void {
  const bareHex = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
  const failures: string[] = [];

  for (const mode of ["light", "dark", "highContrast"] as const) {
    for (const [name, value] of Object.entries(source.semantic[mode])) {
      if (!name.startsWith("color-")) {
        continue;
      }
      if (bareHex.test(value.trim())) {
        failures.push(
          `semantic.${mode}.${name} uses bare hex "${value}" — reference a primitive with {color-*}`,
        );
      }
    }
  }

  if (failures.length > 0) {
    throw new Error(
      `Semantic colors must alias primitives:\n${failures.join("\n")}`,
    );
  }
}

function buildComponentCss(prefix: string): string {
  return buildCssDocument(
    filterTokenPrefix(componentTokens, prefix),
    filterTokenPrefix(componentDarkTokens, prefix),
    filterTokenPrefix(componentHighContrastTokens, prefix),
    {
      forcedColorOverrides: filterTokenPrefix(
        componentForcedColorTokens,
        prefix,
      ),
    },
  );
}

type CssDocumentOptions = {
  fontFace?: boolean;
  forcedColors?: string[];
  forcedColorOverrides?: TokenMap;
  motionOverrides?: boolean;
};

function buildCssDocument(
  root: TokenMap,
  dark: TokenMap,
  highContrast: TokenMap,
  options: CssDocumentOptions = {},
): string {
  const blocks = [
    "/* This file is generated by tooling/scripts/build-tokens.ts. */",
  ];

  if (options.fontFace) {
    blocks.push(
      [
        "@font-face {",
        '  font-family: "Velune Sans Fallback";',
        '  src: local("Arial");',
        "  font-display: swap;",
        "  size-adjust: 100%;",
        "  ascent-override: 92%;",
        "  descent-override: 22%;",
        "  line-gap-override: 0%;",
        "}",
      ].join("\n"),
      [
        "@font-face {",
        '  font-family: "Velune Serif Fallback";',
        '  src: local("Georgia"), local("Times New Roman");',
        "  font-display: swap;",
        "  size-adjust: 100%;",
        "}",
      ].join("\n"),
    );
  }

  blocks.push(
    cssBlock(
      ':root, .gs-theme-root[data-theme="light"], .gs-theme-root[data-theme="system"]',
      root,
    ),
  );
  if (Object.keys(dark).length > 0) {
    blocks.push(
      cssBlock('[data-theme="dark"], .gs-theme-root[data-theme="dark"]', dark),
      [
        "@media (prefers-color-scheme: dark) {",
        indentBlock(
          cssBlock(
            ':root:not([data-theme="light"]), .gs-theme-root[data-theme="system"]',
            dark,
          ),
        ),
        "}",
      ].join("\n"),
    );
  }
  if (Object.keys(highContrast).length > 0) {
    blocks.push(
      cssBlock(
        '[data-high-contrast="true"], .gs-theme-root[data-high-contrast="true"]',
        highContrast,
      ),
    );
  }

  if (options.forcedColors?.length) {
    const forcedTokens = filterTokenNames(
      forcedColorValues,
      options.forcedColors,
    );
    const forcedBlocks = [
      cssBlock(
        ":root, .gs-theme-root",
        Object.fromEntries(
          Object.entries(forcedTokens).map(([name, value]) => [
            name,
            value + " !important",
          ]),
        ),
      ),
    ];
    blocks.push(
      [
        "@media (forced-colors: active) {",
        indentBlock(forcedBlocks.join("\n\n")),
        "}",
      ].join("\n"),
    );
  }

  if (
    options.forcedColorOverrides &&
    Object.keys(options.forcedColorOverrides).length > 0
  ) {
    blocks.push(
      [
        "@media (forced-colors: active) {",
        indentBlock(
          cssBlock(
            ":root, .gs-theme-root",
            Object.fromEntries(
              Object.entries(options.forcedColorOverrides).map(
                ([name, value]) => [name, `${value} !important`],
              ),
            ),
          ),
        ),
        "}",
      ].join("\n"),
    );
  }

  if (options.motionOverrides) {
    const durationResets = Object.keys(source.tokens.motion ?? {})
      .filter((name) => name.startsWith("duration-"))
      .map((name) => `  --${cssVarName(name)}: 0.01ms;`);
    blocks.push(
      [
        "@media (prefers-reduced-motion: reduce) {",
        indentBlock([":root {", ...durationResets, "}"].join("\n")),
        "}",
      ].join("\n"),
      ['[data-reduced-motion="true"] {', ...durationResets, "}"].join("\n"),
    );
  }

  return blocks.join("\n\n");
}

function tokenPrefix(name: string): string {
  return name.split("-", 1)[0] ?? name;
}

function normalizeGroupName(name: string): string {
  return name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
}

function filterTokenPrefix(tokens: TokenMap, prefix: string): TokenMap {
  return Object.fromEntries(
    Object.entries(tokens).filter(([name]) => tokenPrefix(name) === prefix),
  );
}

function filterTokenNames(tokens: TokenMap, names: string[]): TokenMap {
  const included = new Set(names);
  return Object.fromEntries(
    Object.entries(tokens).filter(([name]) => included.has(name)),
  );
}

function filterTokenNamespace(tokens: TokenMap, namespace: string): TokenMap {
  return Object.fromEntries(
    Object.entries(tokens).filter(
      ([name]) => name === namespace || name.startsWith(`${namespace}-`),
    ),
  );
}

function buildTs(): string {
  return [
    "/* This file is generated by tooling/scripts/build-tokens.ts. */",
    `export const tokens = ${JSON.stringify(allTokens, null, 2)} as const;`,
    "",
    "export type TokenCategory = keyof typeof tokens;",
    "export type ThemeSemanticMode = keyof typeof tokens.semantic;",
    "export type TokenName<TCategory extends TokenCategory> = keyof (typeof tokens)[TCategory];",
    "",
  ].join("\n");
}

function buildTailwindPreset(): string {
  const colorNames = Object.keys(referenceColors)
    .filter((name) => name.startsWith("color-"))
    .map((name) => [name.replace("color-", ""), `var(--${name})`]);

  return [
    "/* This file is generated by tooling/scripts/build-tokens.ts. */",
    "module.exports = {",
    "  theme: {",
    "    extend: {",
    `      colors: ${JSON.stringify(Object.fromEntries(colorNames), null, 8)},`,
    `      spacing: ${JSON.stringify(toTailwindScale(source.tokens.space), null, 8)},`,
    `      borderRadius: ${JSON.stringify(toTailwindScale(source.tokens.radius, "radius-"), null, 8)},`,
    `      boxShadow: ${JSON.stringify(toTailwindScale(source.tokens.shadow, "shadow-"), null, 8)},`,
    "    },",
    "  },",
    "};",
    "",
  ].join("\n");
}

function toTailwindScale(tokens: TokenMap, prefix = ""): TokenMap {
  return Object.fromEntries(
    Object.keys(tokens).map((name) => [
      prefix ? name.replace(prefix, "") : name.replace(/^[^-]+-/, ""),
      cssVarReference(name),
    ]),
  );
}

async function writeGenerated(file: string, contents: string): Promise<void> {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, await format(contents, { parser: getParser(file) }));
}

function getParser(file: string): "babel" | "css" | "typescript" {
  if (file.endsWith(".css")) {
    return "css";
  }
  if (file.endsWith(".ts")) {
    return "typescript";
  }
  return "babel";
}
