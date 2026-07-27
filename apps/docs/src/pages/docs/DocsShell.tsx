import { useState, type ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Braces,
  Check,
  Clipboard,
  Info,
  Palette,
  Rocket,
  SunMoon,
} from "lucide-react";
import { Box, Button, Flex, Select, Text } from "velune/react";
import { SyntaxHighlighter } from "../../shared/SyntaxHighlighter";
import { TocNav } from "../../layout/site-toc";
import {
  SiteSidebar,
  siteNavLinkActiveClassName,
  siteNavLinkClassName,
  siteWorkspaceClassName,
} from "../../layout/site-sidebar";

const docsNavigation = [
  {
    title: "Getting Started",
    to: "/docs/getting-started",
    icon: BookOpen,
  },
  {
    title: "Quick Start",
    to: "/docs/quick-start",
    icon: Rocket,
  },
  {
    title: "Colors",
    to: "/docs/colors",
    icon: Palette,
  },
  {
    title: "Theme",
    to: "/docs/theme",
    icon: SunMoon,
  },
  {
    title: "Agent Skills",
    to: "/docs/agent-skills",
    icon: Braces,
  },
] as const;

export type DocsPath = (typeof docsNavigation)[number]["to"];

/** Stable anchor slug shared by section headings and their TOC links. */
export function sectionSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function DocsNavLink({
  item,
}: {
  item: (typeof docsNavigation)[number];
}) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const active =
    pathname === item.to ||
    (pathname === "/docs" && item.to === "/docs/getting-started");
  const Icon = item.icon;

  return (
    <Link
      to={item.to}
      className={`${siteNavLinkClassName}${
        active ? ` ${siteNavLinkActiveClassName}` : ""
      }`}
      aria-current={active ? "page" : undefined}
    >
      <Icon size={15} className="flex-none" />
      <Text as="span" size="sm" weight={active ? "medium" : "regular"}>
        {item.title}
      </Text>
    </Link>
  );
}

function DocsMobileSelect() {
  const navigate = useNavigate();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const value =
    pathname === "/docs" ? "/docs/getting-started" : pathname;

  return (
    <Select
      value={value}
      aria-label="Browse documentation"
      fullWidth
      onValueChange={(to) => {
        void navigate({ to: to as DocsPath });
      }}
    >
      <Select.Trigger placeholder="Browse documentation" />
      <Select.Content>
        {docsNavigation.map((item) => (
          <Select.Item key={item.to} value={item.to}>
            {item.title}
          </Select.Item>
        ))}
      </Select.Content>
    </Select>
  );
}

export function DocsShell({
  title,
  description,
  children,
  previous,
  next,
  toc,
}: {
  title: string;
  description: string;
  children: ReactNode;
  previous?: DocsPath;
  next?: DocsPath;
  toc?: readonly string[];
}) {
  return (
    <Box className={siteWorkspaceClassName}>
      <SiteSidebar
        aria-label="Documentation navigation"
        mobile={<DocsMobileSelect />}
      >
        <Box display="grid" className="gap-gs-0.5">
          {docsNavigation.map((item) => (
            <DocsNavLink key={item.to} item={item} />
          ))}
        </Box>
      </SiteSidebar>

      <Box className="mx-auto w-full min-w-gs-0 max-w-[1200px] px-gs-4 py-gs-10 sm:px-gs-6 lg:px-gs-8 lg:py-gs-14">
        <Box className="xl:grid xl:grid-cols-[minmax(0,1fr)_200px] xl:gap-gs-12">
          <Box as="article" className="mx-auto w-full min-w-gs-0 max-w-3xl">
            <Box as="header" className="pb-gs-6">
              <Text
                as="p"
                size="2xs"
                weight="medium"
                tone="muted"
                family="mono"
                className="uppercase tracking-[0.14em]"
              >
                Velune React
              </Text>
              <Text
                as="h1"
                weight="medium"
                className="mt-gs-3 text-gs-2xl tracking-tight"
              >
                {title}
              </Text>
              <Text
                as="p"
                size="sm"
                tone="muted"
                className="mt-gs-3 leading-6 text-pretty"
              >
                {description}
              </Text>
            </Box>

            <Box className="py-gs-8">{children}</Box>

            <Box
              as="footer"
              display="grid"
              className="gap-gs-3 pt-gs-8 sm:grid-cols-2"
            >
              {previous ? <DocsPagerLink to={previous} previous /> : <Box />}
              {next ? <DocsPagerLink to={next} /> : null}
            </Box>
          </Box>

          {toc && toc.length ? (
            <Box
              as="aside"
              className="hidden xl:block"
              aria-label="On this page"
            >
              <Box className="sticky top-[calc(56px+2rem)]">
                <TocNav
                  items={toc.map((entry) => ({
                    id: sectionSlug(entry),
                    title: entry,
                  }))}
                />
              </Box>
            </Box>
          ) : null}
        </Box>
      </Box>
    </Box>
  );
}

function DocsPagerLink({
  to,
  previous = false,
}: {
  to: DocsPath;
  previous?: boolean;
}) {
  const item = docsNavigation.find((entry) => entry.to === to)!;
  return (
    <Link
      to={to}
      className={`group flex min-w-gs-0 flex-col gap-gs-1.5 rounded-gs-sm bg-gs-surface-mist p-gs-4 no-underline transition-colors duration-gs-fast ease-gs-standard hover:bg-gs-action-hover ${
        previous ? "" : "sm:items-end sm:text-right"
      }`}
    >
      <Flex align="center" gap="1">
        {previous ? (
          <ArrowLeft size={13} className="text-gs-text-secondary" />
        ) : null}
        <Text
          as="span"
          size="2xs"
          tone="muted"
          family="mono"
          className="uppercase tracking-[0.14em]"
        >
          {previous ? "Previous" : "Next"}
        </Text>
        {!previous ? (
          <ArrowRight size={13} className="text-gs-text-secondary" />
        ) : null}
      </Flex>
      <Text
        as="span"
        size="sm"
        weight="medium"
        className="text-gs-text transition-colors duration-gs-fast group-hover:text-gs-text-accent"
      >
        {item.title}
      </Text>
    </Link>
  );
}

export function DocSection({
  title,
  children,
  description,
  id,
}: {
  title: string;
  children: ReactNode;
  description?: string;
  id?: string;
}) {
  return (
    <Box
      as="section"
      id={id ?? sectionSlug(title)}
      className="mb-gs-10 scroll-mt-24 last:mb-gs-0"
    >
      <Text as="h2" size="lg" weight="medium" className="tracking-tight">
        {title}
      </Text>
      {description ? (
        <Text as="p" size="sm" tone="muted" className="mt-gs-2 leading-6">
          {description}
        </Text>
      ) : null}
      <Box className="mt-gs-5">{children}</Box>
    </Box>
  );
}

export function DocCode({
  code,
  language = "tsx",
  label,
  expanded = false,
}: {
  code: string;
  language?: "bash" | "tsx" | "css";
  label?: string;
  expanded?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <Box className="overflow-hidden rounded-gs-sm border border-gs-border-default bg-gs-surface">
      <Flex
        align="center"
        justify="between"
        gap="3"
        className="h-gs-11 border-b border-gs-border-default px-gs-3"
      >
        <Text as="span" size="xs" family="mono" tone="muted">
          {label ?? language}
        </Text>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label={copied ? "Code copied" : "Copy code"}
          onClick={() => {
            if (!navigator.clipboard) return;
            void navigator.clipboard.writeText(code).then(() => {
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1600);
            });
          }}
        >
          <Button.Leading>
            {copied ? <Check size={14} /> : <Clipboard size={14} />}
          </Button.Leading>
        </Button>
      </Flex>
      <SyntaxHighlighter
        code={code}
        language={language}
        className={`${expanded ? "" : "max-h-105"} overflow-auto !rounded-gs-none !border-0 p-gs-4 leading-6`}
      />
    </Box>
  );
}

export function DocCallout({
  children,
  warning = false,
}: {
  children: ReactNode;
  warning?: boolean;
}) {
  const CalloutIcon = warning ? AlertTriangle : Info;
  return (
    <Flex
      align="start"
      gap="3"
      className={`rounded-gs-sm bg-gs-surface-mist border-l-2 py-gs-3 pl-gs-4 pr-gs-4 ${
        warning ? "border-gs-warning" : "border-gs-focus"
      }`}
    >
      <CalloutIcon
        size={16}
        className={warning ? "mt-gs-0.5 text-gs-warning" : "mt-gs-0.5 text-gs-text-accent"}
      />
      <Text as="div" size="sm" className="leading-6">
        {children}
      </Text>
    </Flex>
  );
}
