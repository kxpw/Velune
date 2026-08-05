import { Search } from "lucide-react";
import { Box, Button, Kbd } from "velune/react";

const isApplePlatform =
  typeof navigator !== "undefined" &&
  /Mac|iPhone|iPad/.test(navigator.platform);

export function SearchButton({ onOpen }: { onOpen: () => void }) {
  return (
    <>
      <Box className="ml-auto hidden w-[min(280px,24vw)] sm:block">
        <Button
          variant="tertiary"
          size="sm"
          fullWidth
          onClick={onOpen}
          aria-label="Search components and pages"
          aria-keyshortcuts="Meta+K Control+K"
          className="[&_.gs-button-content]:w-full [&_.gs-button-icon]:!size-gs-4 [&_.gs-button-label]:min-w-gs-0 [&_.gs-button-label]:flex-1"
        >
          <Button.Leading>
            <Search size={15} aria-hidden="true" />
          </Button.Leading>
          <span className="flex min-w-gs-0 flex-1 items-center justify-between gap-gs-2 text-left">
            <span className="text-gs-sm leading-gs-small">Search</span>
            <Kbd className="flex-none">
              {isApplePlatform ? "⌘ K" : "Ctrl K"}
            </Kbd>
          </span>
        </Button>
      </Box>
      <Box className="ml-auto sm:hidden">
        <Button
          variant="ghost"
          size="sm"
          aria-label="Search components and pages"
          aria-keyshortcuts="Meta+K Control+K"
          onClick={onOpen}
          className="[&_.gs-button-icon]:!size-gs-4"
        >
          <Button.Leading>
            <Search size={17} />
          </Button.Leading>
        </Button>
      </Box>
    </>
  );
}
