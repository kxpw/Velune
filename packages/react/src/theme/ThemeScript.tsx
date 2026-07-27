import type { ThemeScriptOptions } from "@velune/hooks";
import { getThemeScript } from "@velune/hooks";

export type ThemeScriptProps = ThemeScriptOptions & {
  /** CSP nonce for the inline bootstrap script. */
  nonce?: string;
};

/**
 * Blocking theme bootstrap for SSR / static HTML shells. Renders an inline
 * `<script>` that reads the persisted preference and sets `data-theme` plus
 * `light`/`dark` classes on `document.documentElement` before paint.
 */
export function ThemeScript({
  storageKey,
  defaultTheme,
  nonce,
}: ThemeScriptProps) {
  return (
    <script
      nonce={nonce}
      dangerouslySetInnerHTML={{
        __html: getThemeScript({
          ...(storageKey !== undefined ? { storageKey } : {}),
          ...(defaultTheme !== undefined ? { defaultTheme } : {}),
        }),
      }}
    />
  );
}
