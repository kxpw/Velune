import { Link } from "@tanstack/react-router";
import { Moon, Sun } from "lucide-react";
import { Box, Button, Flex, Text, ThemeToggle } from "velune/react";
import { usePortalTheme } from "../../theme-context";
import { DocCallout, DocCode, DocSection, DocsShell } from "./DocsShell";

const themeSwitcherCode = `import { useState } from "react";
import { ThemeProvider, ThemeToggle } from "velune/react";

export function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  return (
    <ThemeProvider theme={theme}>
      <header className="flex justify-end border-b border-gs-border-default p-gs-3">
        <ThemeToggle
          theme={theme}
          onThemeChange={(next) => {
            if (next !== "system") setTheme(next);
          }}
        />
      </header>
      <Routes />
    </ThemeProvider>
  );
}`;

const customThemeToggleCode = `import { Moon, Sun } from "lucide-react";
import {
  Button,
  ThemeProvider,
  useThemeToggle,
} from "velune/react";

export function CustomThemeToggle() {
  const { resolvedTheme, toggleTheme } = useThemeToggle({
    storageKey: "app-theme",
    defaultTheme: "system",
  });
  const isDark = resolvedTheme === "dark";

  return (
    <ThemeProvider theme={resolvedTheme}>
      <Button
        type="button"
        variant="secondary"
        size="sm"
        aria-label={\`Switch to \${isDark ? "light" : "dark"} theme\`}
        onClick={toggleTheme}
      >
        <Button.Leading>
          {isDark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
        </Button.Leading>
      </Button>
    </ThemeProvider>
  );
}`;

const themeScriptCode = `import { ThemeScript } from "velune/react";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}`;

function ThemeSwitcherDemo() {
  const { theme, setTheme } = usePortalTheme();

  return (
    <Flex
      align="center"
      justify="between"
      gap="4"
      wrap
      className="rounded-gs-sm bg-gs-surface-mist px-gs-4 py-gs-5 sm:px-gs-5"
    >
      <Box>
        <Text as="p" size="sm" weight="medium">
          ThemeToggle
        </Text>
        <Text as="p" size="xs" tone="muted" className="mt-gs-1">
          Ready-made control with sun/moon icons and accessible labels.
        </Text>
      </Box>
      <ThemeToggle
        theme={theme}
        onThemeChange={(next) => {
          if (next !== "system") setTheme(next);
        }}
      />
    </Flex>
  );
}

function CustomThemeToggleDemo() {
  const { theme, toggleTheme } = usePortalTheme();
  const isDark = theme === "dark";

  return (
    <Flex
      align="center"
      justify="between"
      gap="4"
      wrap
      className="rounded-gs-sm bg-gs-surface-mist px-gs-4 py-gs-5 sm:px-gs-5"
    >
      <Box>
        <Text as="p" size="sm" weight="medium">
          useThemeToggle
        </Text>
        <Text as="p" size="xs" tone="muted" className="mt-gs-1">
          Build your own chrome when ThemeToggle is not enough.
        </Text>
      </Box>
      <Button
        type="button"
        variant="secondary"
        size="sm"
        aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
        onClick={toggleTheme}
      >
        <Button.Leading>
          {isDark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
        </Button.Leading>
      </Button>
    </Flex>
  );
}

export function ThemePage() {
  return (
    <DocsShell
      title="Theme"
      description="Control light, dark, high-contrast, reduced-motion, and brand-derived themes through one semantic Token contract."
      previous="/docs/colors"
      next="/docs/agent-skills"
      toc={[
        "ThemeToggle",
        "useThemeToggle",
        "Prevent theme flash",
        "Theme provider",
        "Generate a brand theme",
        "Override semantic tokens",
        "Server-rendered CSS",
        "Theme contract",
      ]}
    >
      <DocSection
        title="ThemeToggle"
        description="Drop-in control that toggles light and dark with sun/moon icons. Wire it to a controlled ThemeProvider."
      >
        <ThemeSwitcherDemo />
        <Box className="mt-gs-4">
          <DocCode
            code={themeSwitcherCode}
            label="App.tsx"
            expanded
          />
        </Box>
      </DocSection>

      <DocSection
        title="useThemeToggle"
        description="Use the hook when you need custom persistence, layout, or chrome. It returns theme, resolvedTheme, setTheme, and toggleTheme."
      >
        <CustomThemeToggleDemo />
        <Box className="mt-gs-4">
          <DocCode
            code={customThemeToggleCode}
            label="CustomThemeToggle.tsx"
            expanded
          />
        </Box>
        <Box className="mt-gs-4 border-y border-gs-border-default">
          {[
            ["theme", '"light" | "dark" | "system" preference'],
            ["resolvedTheme", '"light" | "dark" after resolving system'],
            ["setTheme", "(theme) => void"],
            ["toggleTheme", "() => void"],
            ["storageKey", 'localStorage key. Default: "velune-theme"'],
            ["persist", "boolean. Default: true"],
            ["applyToDocument", "boolean. Default: true"],
          ].map(([name, value]) => (
            <Flex
              key={name}
              align="start"
              justify="between"
              gap="4"
              className="border-b border-gs-border-default py-gs-3 last:border-b-0"
            >
              <Text as="code" family="mono" size="xs" weight="medium">
                {name}
              </Text>
              <Text as="code" family="mono" size="xs" tone="muted" align="end">
                {value}
              </Text>
            </Flex>
          ))}
        </Box>
      </DocSection>

      <DocSection
        title="Prevent theme flash"
        description="useThemeToggle starts from defaultTheme so SSR and hydration agree, then reads localStorage in an effect. Inject ThemeScript (or getThemeScript()) in the document head so an explicit dark preference is applied before first paint."
      >
        <DocCode
          code={themeScriptCode}
          label="root.tsx"
          expanded
        />
        <Box className="mt-gs-4">
          <DocCallout>
            CSS{" "}
            <Text as="code" family="mono" size="sm">
              prefers-color-scheme
            </Text>{" "}
            already covers{" "}
            <Text as="code" family="mono" size="sm">
              system
            </Text>
            . The bootstrap script is what prevents a light flash when the user
            previously chose dark while the OS stays on light.
          </DocCallout>
        </Box>
      </DocSection>

      <DocSection
        title="Theme provider"
        description="Place one provider near the application root. Pass brandColor to derive a contrast-checked scale; overlays mirror the same contract onto the document root."
      >
        <DocCode
          code={`import { ThemeProvider } from "velune/react";

export function App() {
  return (
    <ThemeProvider
      theme="system"
      brandColor="#96683f"
      mood="porcelain"
      base="porcelain"
      contrastRatio="AA"
      highContrast={false}
      reducedMotion={false}
    >
      <Routes />
    </ThemeProvider>
  );
}`}
        />
        <Box className="mt-gs-4">
          <DocCallout>
            Modes are{" "}
            <Text as="code" family="mono" size="sm">
              light
            </Text>
            ,{" "}
            <Text as="code" family="mono" size="sm">
              dark
            </Text>
            , and{" "}
            <Text as="code" family="mono" size="sm">
              system
            </Text>
            . When{" "}
            <Text as="code" family="mono" size="sm">
              brandColor
            </Text>{" "}
            is set, the provider also stamps{" "}
            <Text as="code" family="mono" size="sm">
              data-brand
            </Text>
            . Static applications can apply the same contract with data
            attributes and CSS alone.
          </DocCallout>
        </Box>
        <Box className="mt-gs-4 border-y border-gs-border-default">
          {[
            ["theme", '"light" | "dark" | "system"'],
            ["brandColor", "hex seed for generateTheme()"],
            ["mood", '"porcelain" | "futuristic" | "warm" | "mono"'],
            ["base", '"porcelain" | "neutral" | "stone" | "zinc" | "slate"'],
            ["contrastRatio", '"AA" | "AAA"'],
            ["highContrast", "boolean"],
            ["reducedMotion", "boolean"],
            ["customTokens", "Record<string, string>"],
          ].map(([name, value]) => (
            <Flex
              key={name}
              align="start"
              justify="between"
              gap="4"
              className="border-b border-gs-border-default py-gs-3 last:border-b-0"
            >
              <Text as="code" family="mono" size="xs" weight="medium">
                {name}
              </Text>
              <Text as="code" family="mono" size="xs" tone="muted" align="end">
                {value}
              </Text>
            </Flex>
          ))}
        </Box>
      </DocSection>

      <DocSection
        title="Generate a brand theme"
        description="Derive a contrast-checked brand scale and semantic light, dark, and high-contrast maps from one seed color—imperatively, or via ThemeProvider brand props."
      >
        <DocCode
          code={`import { generateTheme, applyTheme } from "velune/react";

const theme = generateTheme({
  brand: "#96683f",
  mood: "porcelain",
  base: "porcelain",
  contrastRatio: "AA",
});

applyTheme(theme, document.documentElement, "light");`}
        />
        <Box className="mt-gs-4">
          <DocCallout>
            Try it live in{" "}
            <Link
              to="/theme-playground"
              className="font-gs-medium text-gs-text-accent underline"
            >
              Theme studio
            </Link>
            : pick a brand color, preview every mode, and copy the generated
            CSS.
          </DocCallout>
        </Box>
        <Box className="mt-gs-4 border-y border-gs-border-default">
          {[
            ["brand", "hex seed color"],
            ["mood", '"porcelain" | "futuristic" | "warm" | "mono"'],
            ["base", '"porcelain" | "neutral" | "stone" | "zinc" | "slate"'],
            ["contrastRatio", '"AA" | "AAA"'],
            ["output", "10-step brand scale + semantic mode variables"],
          ].map(([name, value]) => (
            <Flex
              key={name}
              align="start"
              justify="between"
              gap="4"
              className="border-b border-gs-border-default py-gs-3 last:border-b-0"
            >
              <Text as="code" family="mono" size="xs" weight="medium">
                {name}
              </Text>
              <Text as="code" family="mono" size="xs" tone="muted" align="end">
                {value}
              </Text>
            </Flex>
          ))}
        </Box>
      </DocSection>

      <DocSection
        title="Override semantic tokens"
        description="Use custom tokens for a scoped product requirement without changing component implementation variables."
      >
        <DocCode
          code={`<ThemeProvider
  theme="dark"
  brandColor="#96683f"
  customTokens={{
    "--color-primary": "#c79a6b",
    "--radius-sm": "8px",
  }}
>
  <App />
</ThemeProvider>`}
        />
      </DocSection>

      <DocSection
        title="Server-rendered CSS"
        description="Serialize a generated theme for a server style tag, then reuse the same object during hydration."
      >
        <DocCode
          code={`import { generateTheme, getThemeCss } from "velune/react";

const theme = generateTheme({ brand: "#96683f" });
const css = getThemeCss(theme);

// Render css inside a <style> element in the document head.`}
        />
      </DocSection>

      <DocSection title="Theme contract">
        <Box className="border-y border-gs-border-default">
          {[
            ["data-theme", '"light" | "dark" | "system"'],
            ["data-high-contrast", '"true"'],
            ["data-reduced-motion", '"true"'],
            ["data-brand", '"true" when brandColor is set'],
          ].map(([attribute, values]) => (
            <Flex
              key={attribute}
              align="center"
              justify="between"
              gap="4"
              className="min-h-gs-12 border-b border-gs-border-default last:border-b-0"
            >
              <Text as="code" family="mono" size="xs">
                {attribute}
              </Text>
              <Text as="code" family="mono" size="xs" tone="muted">
                {values}
              </Text>
            </Flex>
          ))}
        </Box>
      </DocSection>
    </DocsShell>
  );
}
