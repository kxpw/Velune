import { GitFork, Menu } from "lucide-react";
import { Box, Button, Flex, ThemeToggle } from "velune/react";
import type { PortalTheme } from "../theme-context";
import { PrimaryNavigation } from "./PrimaryNavigation";
import { SearchButton } from "./SearchButton";
import { SiteBrand } from "./SiteBrand";

type SiteHeaderProps = {
  onOpenNavigation: () => void;
  onOpenSearch: () => void;
  onThemeChange: (theme: PortalTheme) => void;
  theme: PortalTheme;
};

export function SiteHeader({
  onOpenNavigation,
  onOpenSearch,
  onThemeChange,
  theme,
}: SiteHeaderProps) {
  return (
    <Box as="header" className="site-header sticky top-gs-0 z-40 shrink-0">
      <Flex align="center" gap="2" className="site-header-inner">
        <Box className="lg:hidden">
          <Button
            variant="ghost"
            size="sm"
            onClick={onOpenNavigation}
            aria-label="Open navigation"
            className="[&_.gs-button-icon]:!size-gs-4"
          >
            <Button.Leading>
              <Menu size={19} />
            </Button.Leading>
          </Button>
        </Box>
        <SiteBrand />
        <PrimaryNavigation />
        <SearchButton onOpen={onOpenSearch} />
        <Flex align="center" gap="1" className="sm:ml-1">
          <Button
            as="a"
            href="https://github.com/kxpw/Velune"
            target="_blank"
            rel="noreferrer"
            variant="ghost"
            size="sm"
            aria-label="Open Velune on GitHub"
            className="[&_.gs-button-icon]:!size-gs-4"
          >
            <Button.Leading>
              <GitFork size={17} />
            </Button.Leading>
          </Button>
          <ThemeToggle
            theme={theme}
            onThemeChange={(nextTheme) => {
              if (nextTheme !== "system") onThemeChange(nextTheme);
            }}
            variant="ghost"
            size="sm"
            className="[&_.gs-button-icon]:!size-gs-4"
          />
        </Flex>
      </Flex>
    </Box>
  );
}
