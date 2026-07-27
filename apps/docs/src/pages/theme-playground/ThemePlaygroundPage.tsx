import {
  useEffect,
  useMemo,
  useReducer,
  useState,
  type CSSProperties,
} from "react";
import { Box, Tabs, generateTheme, getThemeCss } from "velune/react";
import { ExportDialog } from "./ExportDialog";
import { ThemeControls } from "./ThemeControls";
import { ThemePreview } from "./ThemePreview";
import {
  buildConfigCode,
  copyText,
  customTokens,
  historyReducer,
  previewComponentTokens,
  previewSurfaceTokens,
  readInitialConfig,
  serializeCustomTokens,
  type PlaygroundConfig,
  type PreviewView,
  type ThemeHistory,
} from "./playground-config";

export function ThemePlaygroundPage() {
  const [{ config, past, future }, dispatch] = useReducer(
    historyReducer,
    undefined,
    (): ThemeHistory => ({
      config: readInitialConfig(),
      past: [],
      future: [],
    }),
  );
  const [exportOpen, setExportOpen] = useState(false);
  const [copiedTarget, setCopiedTarget] = useState<
    "css" | "react" | "link" | null
  >(null);

  const updateConfig = (patch: Partial<PlaygroundConfig>) => {
    dispatch({ type: "update", patch });
  };

  const undo = () => dispatch({ type: "undo" });
  const redo = () => dispatch({ type: "redo" });
  const reset = () => dispatch({ type: "reset" });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const meta = event.metaKey || event.ctrlKey;
      if (!meta || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target?.closest(
          "input, textarea, select, [contenteditable=true], [role='textbox']",
        )
      ) {
        return;
      }
      const key = event.key.toLowerCase();
      if (key === "z" && event.shiftKey) {
        event.preventDefault();
        redo();
        return;
      }
      if (key === "y") {
        event.preventDefault();
        redo();
        return;
      }
      if (key === "z") {
        event.preventDefault();
        undo();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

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
      ...generatedTheme.cssVars[config.mode],
      ...previewSurfaceTokens(generatedTheme, config.mode),
      ...previewComponentTokens(config.mode),
      ...tokens,
    } as CSSProperties;
  }, [config.mode, generatedTheme, tokens]);

  const themeCss = useMemo(() => {
    if (!generatedTheme) return "";
    return `@import "velune/react/theme/tokens.css";
@import "velune/react/theme/base.css";
@import "velune/react/tailwind.css";

${getThemeCss(generatedTheme)}

:root, .gs-theme-root {
${serializeCustomTokens(tokens)}
}`;
  }, [generatedTheme, tokens]);

  const configCode = useMemo(() => buildConfigCode(config), [config]);

  useEffect(() => {
    const params = new URLSearchParams();
    params.set("brand", config.brandColor.replace("#", ""));
    params.set("mood", config.mood);
    params.set("base", config.base);
    params.set("contrast", config.contrastRatio);
    params.set("mode", config.mode);
    params.set("preview", config.preview);
    params.set("radius", config.radius);
    params.set("font", config.font);
    window.history.replaceState(null, "", `${window.location.pathname}?${params}`);
  }, [config]);

  const markCopied = (target: "css" | "react" | "link") => {
    setCopiedTarget(target);
    window.setTimeout(() => setCopiedTarget(null), 1600);
  };

  const handleCopy = (target: "css" | "react", value: string) => {
    void copyText(value).then((success) => {
      if (success) markCopied(target);
    });
  };

  const share = () => {
    void copyText(window.location.href).then((success) => {
      if (success) markCopied("link");
    });
  };

  const downloadCss = () => {
    if (!themeCss) return;
    const href = URL.createObjectURL(new Blob([themeCss], { type: "text/css" }));
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.download = "velune-theme.css";
    anchor.click();
    URL.revokeObjectURL(href);
  };

  return (
    <Box
      data-testid="theme-playground"
      className="flex h-full min-h-gs-0 flex-col overflow-hidden bg-gs-canvas"
    >
      <Tabs
        value={config.preview}
        onValueChange={(preview) =>
          updateConfig({ preview: preview as PreviewView })
        }
        variant="underline"
        className="flex min-h-gs-0 flex-1 flex-col !gap-gs-0"
      >
        <Box className="mx-auto flex min-h-gs-0 w-full max-w-[1680px] flex-1 flex-col gap-gs-3 overflow-hidden p-gs-3 sm:p-gs-4 lg:flex-row lg:gap-gs-4 lg:p-gs-5">
          <Box className="flex max-h-[min(70dvh,560px)] w-full shrink-0 flex-col overflow-hidden rounded-gs-sm border border-gs-border-default bg-gs-surface lg:max-h-none lg:h-auto lg:min-h-gs-0 lg:w-[300px] lg:self-stretch">
            <ThemeControls
              config={config}
              updateConfig={updateConfig}
              canUndo={past.length > 0}
              canRedo={future.length > 0}
              canExport={Boolean(themeCss)}
              copiedLink={copiedTarget === "link"}
              onUndo={undo}
              onRedo={redo}
              onReset={reset}
              onShare={share}
              onExport={() => setExportOpen(true)}
            />
          </Box>
          <Box className="flex min-h-[min(64dvh,640px)] min-w-gs-0 flex-1 flex-col overflow-hidden rounded-gs-sm border border-gs-border-default bg-gs-surface lg:min-h-gs-0">
            <ThemePreview
              config={config}
              generatedTheme={generatedTheme}
              previewStyle={previewStyle}
              updateConfig={updateConfig}
            />
          </Box>
        </Box>
      </Tabs>

      <ExportDialog
        open={exportOpen}
        onOpenChange={setExportOpen}
        css={themeCss}
        configCode={configCode}
        copiedTarget={
          copiedTarget === "css" || copiedTarget === "react"
            ? copiedTarget
            : null
        }
        onCopy={handleCopy}
        onDownload={downloadCss}
        mode={config.mode}
        previewStyle={previewStyle}
      />
    </Box>
  );
}
