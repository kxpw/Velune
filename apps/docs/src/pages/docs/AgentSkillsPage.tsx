import { Bot, FileCode2, RefreshCw, SearchCode, Terminal } from "lucide-react";
import { Box, Flex, Text } from "velune/react";
import { DocCallout, DocCode, DocSection, DocsShell } from "./DocsShell";

const capabilities = [
  {
    icon: Bot,
    title: "Current component APIs",
    description:
      "Public types and compound anatomy for all 48 React components.",
  },
  {
    icon: FileCode2,
    title: "Native CSS guidance",
    description:
      "Package setup, semantic tokens, component styles, and optional Tailwind utilities.",
  },
  {
    icon: SearchCode,
    title: "Source-aware queries",
    description:
      "Scripts inspect the repository first, then an installed package, then bundled references.",
  },
];

const queryScripts = [
  ["list_components.mjs", "List the current component catalog"],
  ["get_component_docs.mjs", "Read guidance, exports, and public types"],
  ["get_source.mjs", "Inspect the current component implementation"],
  ["get_styles.mjs", "Inspect a component's native stylesheet"],
  ["get_theme.mjs", "Read generated semantic theme tokens"],
] as const;

export function AgentSkillsPage() {
  return (
    <DocsShell
      title="Give agents current context"
      description="Install the Velune skill so compatible coding agents use the current React APIs, native CSS contract, and composition guidance."
      previous="/docs/theme"
      toc={["Install the skill", "Use it", "Query the source", "Machine-readable docs"]}
    >
      <DocSection
        title="Install the skill"
        description="Add the repository skill to the current project, then refresh it when Velune changes."
      >
        <Box display="grid" className="gap-gs-4 lg:grid-cols-2">
          <Box>
            <Flex align="center" gap="2" className="mb-gs-3">
              <Terminal size={15} aria-hidden="true" className="text-gs-text-secondary" />
              <Text size="xs" weight="medium" tone="muted">
                Install
              </Text>
            </Flex>
            <DocCode
              code="npx skills add kxpw/Velune"
              language="bash"
              label="Terminal"
            />
          </Box>
          <Box>
            <Flex align="center" gap="2" className="mb-gs-3">
              <RefreshCw size={15} aria-hidden="true" className="text-gs-text-secondary" />
              <Text size="xs" weight="medium" tone="muted">
                Update
              </Text>
            </Flex>
            <DocCode
              code="npx skills update velune-react -p"
              language="bash"
              label="Terminal"
            />
          </Box>
        </Box>
        <Text as="p" size="sm" tone="muted" className="mt-gs-4 leading-6">
          Agent Skills works with Codex, Claude Code, Cursor, OpenCode, and other
          compatible tools. Use the global flag when the skill was installed
          globally.
        </Text>
      </DocSection>

      <DocSection
        title="Use it"
        description="Skills are discovered automatically. Invoke Velune explicitly when a task must follow its component and styling conventions."
      >
        <DocCode
          code="$velune-react Build a settings page with accessible form controls."
          language="bash"
          label="Agent prompt"
        />
        <Box className="mt-gs-6 border-y border-gs-border-default sm:grid sm:grid-cols-3">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <Box
                key={item.title}
                className={`py-gs-5 ${
                  index > 0 ? "border-t border-gs-border-default sm:border-t-0 sm:border-l sm:pl-gs-5" : "sm:pr-gs-5"
                } ${index === 1 ? "sm:pr-gs-5" : ""}`}
              >
                <Icon size={17} aria-hidden="true" className="text-gs-text-accent" />
                <Text as="h3" size="sm" weight="medium" className="mt-gs-3">
                  {item.title}
                </Text>
                <Text as="p" size="sm" tone="muted" className="mt-gs-1 leading-6">
                  {item.description}
                </Text>
              </Box>
            );
          })}
        </Box>
      </DocSection>

      <DocSection
        title="Query the source"
        description="Use the bundled scripts before relying on remembered API shapes. Set SKILL_DIR to the installed velune-react skill directory."
      >
        <DocCode
          code={`node "$SKILL_DIR/scripts/get_component_docs.mjs" Button Dialog
node "$SKILL_DIR/scripts/get_styles.mjs" Button
node "$SKILL_DIR/scripts/get_theme.mjs"`}
          language="bash"
          label="Terminal"
        />
        <Box as="dl" className="mt-gs-5 border-y border-gs-border-default">
          {queryScripts.map(([name, description]) => (
            <Box
              key={name}
              display="grid"
              className="gap-gs-1 border-b border-gs-border-default py-gs-3 last:border-b-0 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-gs-5"
            >
              <Text as="dt" family="mono" size="xs" weight="medium">
                {name}
              </Text>
              <Text as="dd" size="sm" tone="muted">
                {description}
              </Text>
            </Box>
          ))}
        </Box>
      </DocSection>

      <DocSection
        title="Machine-readable docs"
        description="Use the text catalogs when an agent needs broad discovery without loading the full skill package."
      >
        <DocCallout>
          Docs publish{" "}
          <Text as="code" family="mono" size="sm">
            /llms.txt
          </Text>{" "}
          for the catalog and{" "}
          <Text as="code" family="mono" size="sm">
            /llms-full.txt
          </Text>{" "}
          for expanded documentation. Prefer the skill when implementation
          requires live source, types, or native CSS.
        </DocCallout>
      </DocSection>
    </DocsShell>
  );
}
