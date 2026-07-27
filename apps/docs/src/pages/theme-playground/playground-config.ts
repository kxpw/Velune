import { Moon, ShieldCheck, Sun } from "lucide-react";
import {
  generateTheme,
  themeTokens,
  type ThemeBase,
  type ThemeContrastLevel,
  type ThemeMood,
} from "velune/react";

export type PlaygroundMode = "light" | "dark" | "highContrast";
export type PreviewView = "components" | "dashboard" | "forms";
export type RadiusPreset = "sharp" | "balanced" | "soft" | "round";
export type FontPreset = "sans" | "serif" | "system";

export type PlaygroundConfig = {
  brandColor: string;
  mood: ThemeMood;
  base: ThemeBase;
  contrastRatio: ThemeContrastLevel;
  mode: PlaygroundMode;
  preview: PreviewView;
  radius: RadiusPreset;
  font: FontPreset;
};

export type GeneratedTheme = ReturnType<typeof generateTheme>;

export const DEFAULT_CONFIG: PlaygroundConfig = {
  brandColor: "#96683f",
  mood: "porcelain",
  base: "porcelain",
  contrastRatio: "AA",
  mode: "light",
  preview: "components",
  radius: "balanced",
  font: "sans",
};

export type ThemeHistory = {
  config: PlaygroundConfig;
  past: PlaygroundConfig[];
  future: PlaygroundConfig[];
};

export type ThemeHistoryAction =
  | { type: "update"; patch: Partial<PlaygroundConfig> }
  | { type: "undo" }
  | { type: "redo" }
  | { type: "reset" };

function configsEqual(left: PlaygroundConfig, right: PlaygroundConfig): boolean {
  return (
    left.brandColor === right.brandColor &&
    left.mood === right.mood &&
    left.base === right.base &&
    left.contrastRatio === right.contrastRatio &&
    left.mode === right.mode &&
    left.preview === right.preview &&
    left.radius === right.radius &&
    left.font === right.font
  );
}

export function historyReducer(
  state: ThemeHistory,
  action: ThemeHistoryAction,
): ThemeHistory {
  if (action.type === "undo") {
    const previous = state.past.at(-1);
    if (!previous) return state;
    return {
      config: previous,
      past: state.past.slice(0, -1),
      future: [state.config, ...state.future],
    };
  }

  if (action.type === "redo") {
    const next = state.future[0];
    if (!next) return state;
    return {
      config: next,
      past: [...state.past.slice(-29), state.config],
      future: state.future.slice(1),
    };
  }

  const next =
    action.type === "reset" ? DEFAULT_CONFIG : { ...state.config, ...action.patch };
  if (configsEqual(state.config, next)) return state;

  return {
    config: next,
    past: [...state.past.slice(-29), state.config],
    future: [],
  };
}

export const brandPresets = [
  { value: "#96683f", label: "Clay" },
  { value: "#2463eb", label: "Cobalt" },
  { value: "#16805c", label: "Jade" },
  { value: "#c43d46", label: "Vermilion" },
  { value: "#6657c8", label: "Iris" },
] as const;

export const moodOptions: Array<{
  value: ThemeMood;
  label: string;
  swatch: string;
}> = [
  { value: "porcelain", label: "Porcelain", swatch: "#C4A484" },
  { value: "futuristic", label: "Futuristic", swatch: "#6B7CFF" },
  { value: "warm", label: "Warm", swatch: "#E08A3C" },
  { value: "mono", label: "Mono", swatch: "#71717A" },
];

export const baseOptions: Array<{
  value: ThemeBase;
  label: string;
  caption: string;
  light: string;
  dark: string;
}> = [
  {
    value: "porcelain",
    label: "Porcelain",
    caption: "Warm paper",
    light: "#F7F2E8",
    dark: "#1C1915",
  },
  {
    value: "neutral",
    label: "Neutral",
    caption: "Pure gray",
    light: "#FAFAFA",
    dark: "#171717",
  },
  {
    value: "stone",
    label: "Stone",
    caption: "Warm gray",
    light: "#FAFAF9",
    dark: "#1C1917",
  },
  {
    value: "zinc",
    label: "Zinc",
    caption: "Cool gray",
    light: "#FAFAFA",
    dark: "#18181B",
  },
  {
    value: "slate",
    label: "Slate",
    caption: "Blue gray",
    light: "#F8FAFC",
    dark: "#0F172A",
  },
];

export const radiusOptions: Array<{
  value: RadiusPreset;
  label: string;
  radius: string;
}> = [
  { value: "sharp", label: "Sharp", radius: "2px" },
  { value: "balanced", label: "Balanced", radius: "8px" },
  { value: "soft", label: "Soft", radius: "14px" },
  { value: "round", label: "Round", radius: "22px" },
];

export const fontOptions: Array<{
  value: FontPreset;
  label: string;
  sample: string;
}> = [
  { value: "sans", label: "Inter", sample: "Aa" },
  { value: "serif", label: "Source Serif", sample: "Ag" },
  { value: "system", label: "System", sample: "Rr" },
];

export const fontTokens: Record<FontPreset, string> = {
  sans: "'Inter', 'Noto Sans SC', system-ui, sans-serif",
  serif: "'Source Serif 4', 'Noto Serif SC', Georgia, serif",
  system: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
};

export const radiusTokens: Record<RadiusPreset, Record<string, string>> = {
  sharp: {
    "--radius-xs": "2px",
    "--radius-sm": "5px",
    "--radius-lg": "8px",
  },
  balanced: {
    "--radius-xs": "6px",
    "--radius-sm": "10px",
    "--radius-lg": "16px",
  },
  soft: {
    "--radius-xs": "8px",
    "--radius-sm": "16px",
    "--radius-lg": "24px",
  },
  round: {
    "--radius-xs": "12px",
    "--radius-sm": "22px",
    "--radius-lg": "30px",
  },
};

export function previewComponentTokens(
  mode: PlaygroundMode,
): Record<string, string> {
  const overrides =
    mode === "dark"
      ? themeTokens.componentDark
      : mode === "highContrast"
        ? themeTokens.componentHighContrast
        : {};

  // Component aliases are normally declared on :root. Re-declaring the
  // complete contract on the preview root makes every component resolve
  // against this local generated palette instead of inherited defaults.
  return Object.fromEntries(
    Object.entries({ ...themeTokens.component, ...overrides }).map(
      ([name, value]) => [`--${name}`, value],
    ),
  );
}

export function previewSurfaceTokens(
  generatedTheme: GeneratedTheme,
  mode: PlaygroundMode,
): Record<string, string> {
  if (mode === "highContrast") return {};

  const surfaces = generatedTheme.cssVars[mode];
  const tint = (name: string, amount: number) =>
    `color-mix(in oklab, ${surfaces[name]} ${100 - amount}%, var(--color-primary) ${amount}%)`;

  // Keep mist untinted: block Tabs and chrome use text-secondary on mist,
  // and generateTheme only guarantees that contrast against the base mist.
  return {
    "--color-canvas": tint("--color-canvas", 6),
    "--color-surface": tint("--color-surface", 4),
    "--color-surface-raised": tint("--color-surface-raised", 4),
  };
}

export const previewModes = [
  { value: "light", label: "Light", shortLabel: "Light", icon: Sun },
  { value: "dark", label: "Dark", shortLabel: "Dark", icon: Moon },
  {
    value: "highContrast",
    label: "High contrast",
    shortLabel: "Contrast",
    icon: ShieldCheck,
  },
] as const;

export const previewViews: Array<{ value: PreviewView; label: string }> = [
  { value: "components", label: "Components" },
  { value: "dashboard", label: "Dashboard" },
  { value: "forms", label: "Forms" },
];

const isOneOf = <T extends string>(
  value: string | null,
  options: ReadonlyArray<T>,
): value is T => value != null && options.includes(value as T);

export function isValidHex(value: string): boolean {
  return /^#[0-9a-f]{6}$/i.test(value);
}

export function readInitialConfig(): PlaygroundConfig {
  if (typeof window === "undefined") return DEFAULT_CONFIG;
  const params = new URLSearchParams(window.location.search);
  const brand = params.get("brand");
  const mood = params.get("mood");
  const base = params.get("base");
  const contrast = params.get("contrast");
  const mode = params.get("mode");
  const preview = params.get("preview");
  const radius = params.get("radius");
  const font = params.get("font");
  const normalizedBrand = brand
    ? brand.startsWith("#")
      ? brand
      : `#${brand}`
    : "";

  return {
    brandColor: isValidHex(normalizedBrand)
      ? normalizedBrand
      : DEFAULT_CONFIG.brandColor,
    mood: isOneOf(mood, moodOptions.map((option) => option.value))
      ? mood
      : DEFAULT_CONFIG.mood,
    base: isOneOf(base, baseOptions.map((option) => option.value))
      ? base
      : DEFAULT_CONFIG.base,
    contrastRatio: isOneOf(contrast, ["AA", "AAA"])
      ? contrast
      : DEFAULT_CONFIG.contrastRatio,
    mode: isOneOf(mode, ["light", "dark", "highContrast"])
      ? mode
      : DEFAULT_CONFIG.mode,
    preview: isOneOf(preview, ["components", "dashboard", "forms"])
      ? preview
      : DEFAULT_CONFIG.preview,
    radius: isOneOf(radius, ["sharp", "balanced", "soft", "round"])
      ? radius
      : DEFAULT_CONFIG.radius,
    font: isOneOf(font, ["sans", "serif", "system"])
      ? font
      : DEFAULT_CONFIG.font,
  };
}

export function customTokens(config: PlaygroundConfig): Record<string, string> {
  return {
    ...radiusTokens[config.radius],
    "--font-family-sans": fontTokens[config.font],
  };
}

export function serializeCustomTokens(tokens: Record<string, string>): string {
  return Object.entries(tokens)
    .map(([name, value]) => `  ${name}: ${value};`)
    .join("\n");
}

export function buildConfigCode(config: PlaygroundConfig): string {
  const tokens = customTokens(config);
  const modeProps =
    config.mode === "highContrast"
      ? 'theme="light"\n      highContrast'
      : `theme="${config.mode}"`;
  return `import { ThemeProvider } from "velune/react";

const customTokens = ${JSON.stringify(tokens, null, 2)};

export function AppTheme({ children }) {
  return (
    <ThemeProvider
      ${modeProps}
      brandColor="${config.brandColor}"
      mood="${config.mood}"
      base="${config.base}"
      contrastRatio="${config.contrastRatio}"
      customTokens={customTokens}
    >
      {children}
    </ThemeProvider>
  );
}`;
}

export async function copyText(value: string): Promise<boolean> {
  if (!navigator.clipboard) return false;
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return false;
  }
}
