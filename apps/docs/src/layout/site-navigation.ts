import type { LucideIcon } from "lucide-react";
import {
  Blocks,
  BookOpen,
  Braces,
  Command,
  LayoutTemplate,
  Paintbrush,
  Palette,
  Rocket,
  SunMoon,
} from "lucide-react";

export type SiteNavigationItem<Path extends string = string> = {
  label: string;
  to: Path;
  icon: LucideIcon;
  match: (pathname: string) => boolean;
  topLabel?: string;
};

const global = [
  {
    label: "Overview",
    to: "/",
    icon: Command,
    match: (pathname) => pathname === "/",
  },
  {
    label: "Documentation",
    topLabel: "Docs",
    to: "/docs/getting-started",
    icon: BookOpen,
    match: (pathname) => pathname === "/docs" || pathname.startsWith("/docs/"),
  },
  {
    label: "Components",
    topLabel: "Components",
    to: "/components",
    icon: Blocks,
    match: (pathname) => pathname.startsWith("/components"),
  },
  {
    label: "Theme Studio",
    topLabel: "Theme Studio",
    to: "/themes",
    icon: Paintbrush,
    match: (pathname) => pathname === "/themes",
  },
  {
    label: "Templates",
    topLabel: "Templates",
    to: "/templates",
    icon: LayoutTemplate,
    match: (pathname) => pathname.startsWith("/templates"),
  },
] as const satisfies readonly SiteNavigationItem[];

const docs = [
  {
    label: "Getting Started",
    to: "/docs/getting-started",
    icon: BookOpen,
    match: (pathname) =>
      pathname === "/docs" || pathname === "/docs/getting-started",
  },
  {
    label: "Quick Start",
    to: "/docs/quick-start",
    icon: Rocket,
    match: (pathname) => pathname === "/docs/quick-start",
  },
  {
    label: "Colors",
    to: "/docs/colors",
    icon: Palette,
    match: (pathname) => pathname === "/docs/colors",
  },
  {
    label: "Theme",
    to: "/docs/theme",
    icon: SunMoon,
    match: (pathname) => pathname === "/docs/theme",
  },
  {
    label: "Agent Skills",
    to: "/docs/agent-skills",
    icon: Braces,
    match: (pathname) => pathname === "/docs/agent-skills",
  },
] as const satisfies readonly SiteNavigationItem[];

export const siteNavigation = { global, docs } as const;

export type GlobalPath = (typeof siteNavigation.global)[number]["to"];
export type DocsPath = (typeof siteNavigation.docs)[number]["to"];
