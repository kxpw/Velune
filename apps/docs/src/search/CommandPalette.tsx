import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { Box, Flex, Dialog } from "velune/react";
import { filterSearchEntries, type SearchEntry } from "./index";
import {
  COMMAND_PALETTE_LISTBOX_ID,
  commandPaletteOptionId,
  CommandPaletteResults,
} from "./CommandPaletteResults";
import { CommandPaletteHints, ShortcutKey } from "./CommandPaletteHints";

export type CommandPaletteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (entry: SearchEntry) => void;
};

export function CommandPalette({
  open,
  onOpenChange,
  onNavigate,
}: CommandPaletteProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const results = useMemo(() => filterSearchEntries(query), [query]);
  const currentIndex = Math.min(activeIndex, Math.max(results.length - 1, 0));

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    document
      .getElementById(commandPaletteOptionId(currentIndex))
      ?.scrollIntoView?.({ block: "nearest" });
  }, [currentIndex, open]);

  const select = (entry: SearchEntry) => {
    onOpenChange(false);
    onNavigate(entry);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!results.length) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex(Math.min(currentIndex + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(Math.max(currentIndex - 1, 0));
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(Math.max(results.length - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const entry = results[currentIndex];
      if (entry) select(entry);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      size="md"
      initialFocusRef={inputRef}
      className="[&_.gs-modal-overlay]:sm:items-start [&_.gs-modal-overlay]:sm:pt-[12vh]"
    >
      <Dialog.Content
        aria-label="Search documentation"
        className="overflow-hidden !rounded-gs-sm !p-gs-0 sm:!max-h-[min(560px,calc(100dvh-var(--space-8)))]"
      >
        <Flex
          align="center"
          gap="2"
          className="flex-none border-b border-gs-border-default px-gs-4"
        >
          <Search
            size={16}
            className="flex-none text-gs-text-secondary"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={COMMAND_PALETTE_LISTBOX_ID}
            aria-autocomplete="list"
            aria-activedescendant={
              results.length
                ? commandPaletteOptionId(currentIndex)
                : undefined
            }
            aria-label="Search components and pages"
            placeholder="Search components and pages"
            autoComplete="off"
            spellCheck={false}
            className="h-12 w-full min-w-gs-0 flex-1 border-0 bg-transparent font-gs-sans text-gs-sm text-gs-text outline-none placeholder:text-gs-text-secondary"
            value={query}
            onChange={(event) => {
              setQuery(event.currentTarget.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
          />
          <Box className="hidden sm:block">
            <ShortcutKey>Esc</ShortcutKey>
          </Box>
        </Flex>
        <CommandPaletteResults
          query={query}
          results={results}
          activeIndex={currentIndex}
          onActiveIndexChange={setActiveIndex}
          onSelect={select}
        />
        <CommandPaletteHints />
      </Dialog.Content>
    </Dialog>
  );
}
