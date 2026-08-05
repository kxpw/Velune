import { Link } from "@tanstack/react-router";
import { Moon, Sun } from "lucide-react";
import { Box, Button, Flex, Tabs, Text, ThemeToggle } from "velune/react";
import { usePortalTheme } from "../../theme-context";
import { DocCallout, DocCode, DocSection, DocsShell } from "./DocsShell";

const themeToggleCode = `import { useState } from "react";
import { ThemeProvider, ThemeToggle } from "velune/react";

export function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  return (
    <ThemeProvider theme={theme}>
      <ThemeToggle theme={theme} onThemeChange={setTheme} />
      <Routes />
    </ThemeProvider>
  );
}`;

const customToggleCode = `import { Moon, Sun } from "lucide-react";
import { Button, useThemeToggle } from "velune/react";

export function CustomThemeToggle() {
  const { resolvedTheme, toggleTheme } = useThemeToggle({
    storageKey: "app-theme",
    defaultTheme: "system",
  });
  const isDark = resolvedTheme === "dark";

  return (
    <Button
      type="button"
      variant="secondary"
      aria-label={\`Switch to \${isDark ? "light" : "dark"} theme\`}
      onClick={toggleTheme}
    >
      <Button.Leading>
        {isDark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
      </Button.Leading>
    </Button>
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

function DefinitionRows({ rows }: { rows: Array<[string, string]> }) {
  return (
    <Box as="dl" className="border-y border-gs-border-default">
      {rows.map(([name, value]) => (
        <Box
          key={name}
          display="grid"
          className="gap-gs-1 border-b border-gs-border-default py-gs-3 last:border-b-0 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-gs-5"
        >
          <Text as="dt" family="mono" size="xs" weight="medium">
            {name}
          </Text>
          <Text
            as="dd"
            family="mono"
            size="xs"
            tone="muted"
            className="min-w-gs-0 break-words sm:text-right"
          >
            {value}
          </Text>
        </Box>
      ))}
    </Box>
  );
}

function ThemeToggleDemo({ custom = false }: { custom?: boolean }) {
  const { theme, setTheme, toggleTheme } = usePortalTheme();
  const isDark = theme === "dark";

  return (
    <Flex
      align="center"
      justify="between"
      gap="4"
      wrap
      className="min-h-24 border-y border-gs-border-default py-gs-5"
    >
      <Box>
        <Text as="p" size="sm" weight="medium">
          {custom ? "Custom control" : "Current appearance"}
        </Text>
        <Text as="p" size="sm" tone="muted" className="mt-gs-1">
          {isDark ? "Dark theme" : "Light theme"}
        </Text>
      </Box>
      {custom ? (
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
      ) : (
        <ThemeToggle
          theme={theme}
          onThemeChange={(next) => {
            if (next !== "system") setTheme(next);
          }}
        />
      )}
    </Flex>
  );
}

export function ThemePage() {
  return (
    <DocsShell
      title="Theme your application"
      description="Control appearance, accessibility preferences, and brand-derived colors through one semantic theme contract."
      previous="/docs/colors"
      next="/docs/agent-skills"
      toc={[
        "Choose a mode",
        "Prevent theme flash",
        "Configure the provider",
        "Generate a brand theme",
        "Override tokens",
        "DOM contract",
      ]}
    >
      <DocSection
        title="Choose a mode"
        description="Use ThemeToggle for the standard control. Reach for useThemeToggle only when custom persistence or chrome is required."
      >
        <Tabs defaultValue="component">
          <Tabs.List aria-label="Theme control approach">
            <Tabs.Trigger value="component">ThemeToggle</Tabs.Trigger>
            <Tabs.Trigger value="hook">Custom hook</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="component">
            <ThemeToggleDemo />
            <Box className="mt-gs-4">
              <DocCode code={themeToggleCode} label="App.tsx" expanded />
            </Box>
          </Tabs.Content>
          <Tabs.Content value="hook">
            <ThemeToggleDemo custom />
            <Box className="mt-gs-4">
              <DocCode code={customToggleCode} label="ThemeControl.tsx" expanded />
            </Box>
          </Tabs.Content>
        </Tabs>
      </DocSection>

      <DocSection
        title="Prevent theme flash"
        description="Apply a saved preference before the application paints so server markup and hydration begin in the same mode."
      >
        <DocCode code={themeScriptCode} label="root.tsx" expanded />
        <Box className="mt-gs-4">
          <DocCallout>
            CSS handles the system preference. ThemeScript prevents a light
            flash when someone explicitly chose dark while the operating system
            remains light.
          </DocCallout>
        </Box>
      </DocSection>

      <DocSection
        title="Configure the provider"
        description="Place one provider near the application root. Portaled overlays inherit the same document-level contract."
      >
        <DocCode
          label="App.tsx"
          code={`import { ThemeProvider } from "velune/react";

export function App() {
  return (
    <ThemeProvider
      theme="system"
      brandColor="#96683f"
      mood="porcelain"
      contrastRatio="AA"
      highContrast={false}
      reducedMotion={false}
    >
      <Routes />
    </ThemeProvider>
  );
}`}
        />
        <Box className="mt-gs-5">
          <DefinitionRows
            rows={[
              ["theme", '"light" | "dark" | "system"'],
              ["brandColor", "Hex seed for generateTheme()"],
              ["mood", '"porcelain" | "futuristic" | "warm" | "mono"'],
              ["base", '"porcelain" | "neutral" | "stone" | "zinc" | "slate"'],
              ["contrastRatio", '"AA" | "AAA"'],
              ["highContrast", "boolean"],
              ["reducedMotion", "boolean"],
              ["customTokens", "Record<string, string>"],
            ]}
          />
        </Box>
      </DocSection>

      <DocSection
        title="Generate a brand theme"
        description="Create contrast-checked light, dark, and high-contrast semantic maps from one seed color."
      >
        <DocCode
          code={`import { applyTheme, generateTheme } from "velune/react";

const theme = generateTheme({
  brand: "#96683f",
  mood: "porcelain",
  base: "porcelain",
  contrastRatio: "AA",
});

applyTheme(theme, document.documentElement, "light");`}
        />
        <Text as="p" size="sm" tone="muted" className="mt-gs-4 leading-6">
          Use the{" "}
          <Link
            to="/themes"
            className="font-gs-medium text-gs-text-accent underline underline-offset-4"
          >
            Theme studio
          </Link>{" "}
          to preview generated colors against real component states before
          exporting CSS.
        </Text>
      </DocSection>

      <DocSection
        title="Override tokens"
        description="Apply scoped product requirements through public semantic variables instead of targeting component internals."
      >
        <DocCode
          code={`<ThemeProvider
  theme="dark"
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
        title="DOM contract"
        description="The provider reflects active preferences as data attributes so native CSS and non-React surfaces can share the same state."
      >
        <DefinitionRows
          rows={[
            ["data-theme", '"light" | "dark" | "system"'],
            ["data-high-contrast", '"true"'],
            ["data-reduced-motion", '"true"'],
            ["data-brand", '"true" when brandColor is set'],
          ]}
        />
        <Box className="mt-gs-5">
          <DocCode
            label="server.ts"
            language="ts"
            code={`import { generateTheme, getThemeCss } from "velune/react";

const theme = generateTheme({ brand: "#96683f" });
const css = getThemeCss(theme);`}
          />
        </Box>
      </DocSection>
    </DocsShell>
  );
}
