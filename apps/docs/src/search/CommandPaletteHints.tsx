import type { ReactNode } from "react";
import { Flex, Text } from "velune/react";

export function ShortcutKey({ children }: { children: ReactNode }) {
  return (
    <Text
      as="kbd"
      family="mono"
      size="2xs"
      tone="muted"
      className="flex-none rounded-gs-xs border border-gs-border-default px-gs-1.5 py-gs-0.5"
    >
      {children}
    </Text>
  );
}

const hints = [
  { keys: "↑↓", label: "Navigate" },
  { keys: "↵", label: "Open" },
  { keys: "Esc", label: "Close" },
];

export function CommandPaletteHints() {
  return (
    <Flex
      align="center"
      gap="4"
      className="hidden flex-none border-t border-gs-border-default px-gs-4 py-gs-2 sm:flex"
    >
      {hints.map((hint) => (
        <Flex key={hint.label} align="center" className="gap-gs-1.5">
          <ShortcutKey>{hint.keys}</ShortcutKey>
          <Text size="2xs" family="mono" tone="muted">
            {hint.label}
          </Text>
        </Flex>
      ))}
    </Flex>
  );
}
