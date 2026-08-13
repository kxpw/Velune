import { Blocks, CornerDownLeft, FileText } from "lucide-react";
import { Box, Text } from "velune/react";
import type { SearchEntry } from "./types";

export const COMMAND_PALETTE_LISTBOX_ID = "docs-command-palette-listbox";

export function commandPaletteOptionId(index: number) {
  return `docs-command-palette-option-${index}`;
}

function SearchResultIcon({ kind }: { kind: SearchEntry["kind"] }) {
  const Icon = kind === "component" ? Blocks : FileText;
  return <Icon size={15} className="flex-none" aria-hidden="true" />;
}

export function CommandPaletteResults({
  query,
  results,
  activeIndex,
  onActiveIndexChange,
  onSelect,
}: {
  query: string;
  results: SearchEntry[];
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  onSelect: (entry: SearchEntry) => void;
}) {
  return (
    <Box
      role="listbox"
      id={COMMAND_PALETTE_LISTBOX_ID}
      aria-label="Search results"
      className="min-h-gs-0 flex-1 overflow-y-auto p-gs-1"
    >
      {results.length ? (
        results.map((entry, index) => (
          <Box
            key={entry.id}
            role="option"
            id={commandPaletteOptionId(index)}
            aria-selected={index === activeIndex}
            className={`flex cursor-pointer items-center gap-gs-3 rounded-gs-xs px-gs-3 py-gs-2 ${
              index === activeIndex
                ? "bg-gs-surface-mist text-gs-text"
                : "text-gs-text-secondary"
            }`}
            onMouseEnter={() => onActiveIndexChange(index)}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => onSelect(entry)}
          >
            <SearchResultIcon kind={entry.kind} />
            <Box className="min-w-gs-0 flex-1">
              <Text as="p" size="sm" weight="medium" truncate>
                {entry.title}
              </Text>
              <Text
                as="p"
                size="xs"
                tone="muted"
                truncate
                className="hidden sm:block"
              >
                {entry.description}
              </Text>
            </Box>
            <Text
              size="2xs"
              family="mono"
              tone="muted"
              className="hidden flex-none uppercase tracking-[0.14em] sm:block"
            >
              {entry.hint}
            </Text>
            {index === activeIndex ? (
              <CornerDownLeft
                size={14}
                className="flex-none text-gs-text-secondary"
                aria-hidden="true"
              />
            ) : null}
          </Box>
        ))
      ) : (
        <Box role="status" className="px-gs-3 py-gs-6 text-center">
          <Text as="p" size="sm" tone="muted">
            No results for “{query.trim()}”.
          </Text>
        </Box>
      )}
    </Box>
  );
}
