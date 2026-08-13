import {
  lazy,
  Suspense,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
} from "react";
import { Code2 } from "lucide-react";
import {
  Box,
  Button,
  Flex,
  Spinner,
  Text,
  generateTheme,
  getThemeCss,
} from "velune/react";
import { usePortalTheme } from "../../theme-context";
import { ThemeControls } from "./ThemeControls";
import { ThemePreview } from "./ThemePreview";
import {
  buildConfigCode,
  copyText,
  customTokens,
  previewComponentTokens,
  previewSurfaceTokens,
  readInitialConfig,
  serializeCustomTokens,
  type PlaygroundConfig,
} from "./playground-config";

const LazyExportDialog = lazy(() =>
  import("./ExportDialog").then(({ ExportDialog }) => ({
    default: ExportDialog,
  })),
);

export function ThemePlaygroundPage() {
  const { theme } = usePortalTheme();
  const [config, setConfig] = useState(readInitialConfig);
  const [exportOpen, setExportOpen] = useState(false);
  const [copiedTarget, setCopiedTarget] = useState<"css" | "react" | null>(
    null,
  );

  const updateConfig = (patch: Partial<PlaygroundConfig>) => {
    setConfig((current) => ({ ...current, ...patch }));
  };

  const generatedTheme = useMemo(() => {
    try {
      return generateTheme({
        brand: config.brandColor,
        mood: config.mood,
        base: config.base,
        contrastRatio: config.contrastRatio,
      });
    } catch {
      return null;
    }
  }, [config.base, config.brandColor, config.contrastRatio, config.mood]);

  const tokens = useMemo(() => customTokens(config), [config]);

  const previewStyle = useMemo(() => {
    if (!generatedTheme) return undefined;
    return {
      ...generatedTheme.tokens,
      ...generatedTheme.cssVars[theme],
      ...previewSurfaceTokens(generatedTheme, theme),
      ...previewComponentTokens(theme),
      ...tokens,
    } as CSSProperties;
  }, [generatedTheme, theme, tokens]);

  const themeCss = useMemo(() => {
    if (!generatedTheme) return "";
    return `@import "velune/react/theme.css";

${getThemeCss(generatedTheme)}

:root, .gs-theme-root {
${serializeCustomTokens(tokens)}
}`;
  }, [generatedTheme, tokens]);

  const configCode = useMemo(() => buildConfigCode(), []);

  useEffect(() => {
    const params = new URLSearchParams();
    params.set("brand", config.brandColor.replace("#", ""));
    params.set("mood", config.mood);
    params.set("base", config.base);
    params.set("contrast", config.contrastRatio);
    params.set("radius", config.radius);
    params.set("font", config.font);
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}?${params}`,
    );
  }, [config]);

  const markCopied = (target: "css" | "react") => {
    setCopiedTarget(target);
    window.setTimeout(() => setCopiedTarget(null), 1600);
  };

  const handleCopy = (target: "css" | "react", value: string) => {
    void copyText(value).then((success) => {
      if (success) markCopied(target);
    });
  };

  const downloadCss = () => {
    if (!themeCss) return;
    const href = URL.createObjectURL(
      new Blob([themeCss], { type: "text/css" }),
    );
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.download = "velune-theme.css";
    anchor.click();
    URL.revokeObjectURL(href);
  };

  return (
    <Box
      data-testid="theme-playground"
      className="flex h-full min-h-gs-0 flex-col overflow-y-auto bg-gs-canvas"
    >
      <Flex
        align="center"
        justify="between"
        gap="3"
        className="border-b border-gs-border-default px-gs-4 py-gs-4 md:hidden"
      >
        <Text as="h1" size="md" weight="medium">
          Theme Studio
        </Text>
        <Button
          type="button"
          size="sm"
          disabled={!themeCss}
          onClick={() => setExportOpen(true)}
        >
          <Button.Leading>
            <Code2 size={15} aria-hidden="true" />
          </Button.Leading>
          Export
        </Button>
      </Flex>
      <Box className="theme-playground-workspace mx-auto grid min-h-gs-0 w-full max-w-[1680px] flex-none md:flex-1 md:grid-cols-[240px_minmax(0,1fr)]">
        <ThemeControls
          config={config}
          updateConfig={updateConfig}
          canExport={Boolean(themeCss)}
          onExport={() => setExportOpen(true)}
        />
        <ThemePreview
          config={config}
          generatedTheme={generatedTheme}
          previewStyle={previewStyle}
        />
      </Box>

      {exportOpen ? (
        <Suspense
          fallback={
            <Box
              role="status"
              className="fixed inset-gs-0 z-50 grid place-items-center bg-[color-mix(in_oklab,var(--color-canvas)_72%,transparent)]"
            >
              <Spinner label="Loading export options" />
            </Box>
          }
        >
          <LazyExportDialog
            open={exportOpen}
            onOpenChange={setExportOpen}
            css={themeCss}
            configCode={configCode}
            copiedTarget={copiedTarget}
            onCopy={handleCopy}
            onDownload={downloadCss}
            previewStyle={previewStyle}
          />
        </Suspense>
      ) : null}
    </Box>
  );
}
