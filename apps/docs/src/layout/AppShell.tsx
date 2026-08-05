import { lazy, Suspense, useCallback, useState } from "react";
import { Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { Box } from "velune/react";
import type { SearchEntry } from "../search/types";
import { useCommandPaletteShortcut } from "../search/shortcut";
import { usePortalTheme } from "../theme-context";
import { MobileNavigationSheet } from "./MobileNavigationSheet";
import { RouteLoading } from "./RouteLoading";
import { SiteHeader } from "./SiteHeader";

const LazySidebarContent = lazy(() =>
  import("./SidebarContent").then(({ SidebarContent }) => ({
    default: SidebarContent,
  })),
);

const LazyCommandPalette = lazy(() =>
  import("../search/CommandPalette").then(({ CommandPalette }) => ({
    default: CommandPalette,
  })),
);

export function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchLoaded, setSearchLoaded] = useState(false);
  const navigate = useNavigate();
  const { theme, setTheme } = usePortalTheme();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const openSearch = useCallback(() => {
    setSearchLoaded(true);
    setSearchOpen(true);
  }, []);

  useCommandPaletteShortcut(
    useCallback(() => {
      setSearchLoaded(true);
      setSearchOpen((open) => !open);
    }, []),
  );

  const handleSearchNavigate = useCallback(
    (entry: SearchEntry) => {
      if (entry.kind === "component") {
        void navigate({ to: "/components/$slug", params: entry.params });
      } else {
        void navigate({ to: entry.to });
      }
    },
    [navigate],
  );

  const isHome = pathname === "/";
  const isTemplates = pathname.startsWith("/templates");
  const isComponents = pathname.startsWith("/components");
  const isDocs = pathname.startsWith("/docs");
  const isThemePlayground = pathname === "/themes";
  const hasOwnWorkspace =
    isHome || isTemplates || isComponents || isDocs || isThemePlayground;

  return (
    <Box
      className={
        isThemePlayground
          ? "flex min-h-dvh min-w-80 flex-col bg-transparent font-gs-sans text-gs-text tracking-gs-normal selection:bg-[color-mix(in_oklab,var(--color-primary)_22%,transparent)] [&_*]:[scrollbar-color:var(--color-border-strong)_transparent] [&_*]:[scrollbar-width:thin] lg:h-dvh lg:overflow-hidden"
          : "min-h-screen min-w-80 bg-transparent font-gs-sans text-gs-text tracking-gs-normal selection:bg-[color-mix(in_oklab,var(--color-primary)_22%,transparent)] [&_*]:[scrollbar-color:var(--color-border-strong)_transparent] [&_*]:[scrollbar-width:thin]"
      }
    >
      <a href="#main-content" className="site-skip-link">
        Skip to content
      </a>
      <SiteHeader
        theme={theme}
        onThemeChange={setTheme}
        onOpenNavigation={() => setMobileOpen(true)}
        onOpenSearch={openSearch}
      />

      {!hasOwnWorkspace ? (
        <Box as="aside" className="site-global-sidebar">
          <Suspense fallback={<RouteLoading label="Loading navigation" />}>
            <LazySidebarContent showLogo={false} />
          </Suspense>
        </Box>
      ) : null}

      {searchLoaded ? (
        <Suspense fallback={null}>
          <LazyCommandPalette
            open={searchOpen}
            onOpenChange={setSearchOpen}
            onNavigate={handleSearchNavigate}
          />
        </Suspense>
      ) : null}

      <MobileNavigationSheet
        open={mobileOpen}
        onOpenChange={setMobileOpen}
        onNavigate={() => setMobileOpen(false)}
      >
        <LazySidebarContent
          showLogo={false}
          onNavigate={() => setMobileOpen(false)}
        />
      </MobileNavigationSheet>

      <Box
        as="main"
        id="main-content"
        tabIndex={-1}
        className={
          isThemePlayground
            ? "min-h-gs-0 w-full flex-1 lg:overflow-hidden"
            : hasOwnWorkspace
              ? "w-full"
              : "site-shell-content"
        }
      >
        <Outlet />
      </Box>
    </Box>
  );
}
