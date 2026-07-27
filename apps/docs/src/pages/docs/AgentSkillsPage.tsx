import { Check } from "lucide-react";
import { Box, Flex, List, Text } from "velune/react";
import { DocCallout, DocCode, DocSection, DocsShell } from "./DocsShell";

const includedSkillFeatures = [
  "Velune installation and Tailwind CSS v4 setup",
  "All 47 React components with public types and composition examples",
  "ThemeToggle, ThemeScript, useThemeToggle, ThemeProvider brand props, and semantic utilities",
  "Source, styles, theme, and documentation query scripts",
  "Accessibility and state-stability checks for generated interfaces",
];

export function AgentSkillsPage() {
  return (
    <DocsShell
      title="Agent Skills"
      description="Give compatible coding agents current knowledge of Velune React components, Tailwind conventions, theming, and composition patterns."
      previous="/docs/theme"
      toc={[
        "Installation",
        "Keep it current",
        "Usage",
        "What's included",
        "Structure",
        "Machine-readable catalog",
        "Source of truth",
      ]}
    >
      <DocSection title="Installation">
        <DocCode
          code="npx skills add kxpw/Velune"
          language="bash"
          label="Terminal"
        />
        <Text as="p" size="sm" tone="muted" className="mt-gs-3 leading-6">
          The standard Agent Skills package supports Codex, Claude Code, Cursor,
          OpenCode, and other compatible tools.
        </Text>
      </DocSection>

      <DocSection
        title="Keep it current"
        description="Refresh the project installation after Velune components or guidance change."
      >
        <DocCode
          code="npx skills update velune-react -p"
          language="bash"
          label="Terminal"
        />
        <Box className="mt-gs-4">
          <DocCallout>
            Use the global scope flag instead when the skill was installed with{" "}
            <Text as="code" family="mono" size="sm">
              -g
            </Text>
            . The update preserves the selected installation scope.
          </DocCallout>
        </Box>
      </DocSection>

      <DocSection
        title="Usage"
        description="Skills are discovered automatically. Invoke the skill explicitly when a task must follow Velune conventions."
      >
        <DocCode
          code="$velune-react Build a settings page with accessible form controls."
          language="bash"
          label="Agent prompt"
        />
        <Box className="mt-gs-5 rounded-gs-sm bg-gs-surface-mist px-gs-4 py-gs-2">
          {[
            "Build pages with Velune components",
            "Choose component props and compound anatomy",
            "Configure Tailwind and theme imports",
            "Customize semantic colors and utilities",
            "Inspect current component source and types",
          ].map((item) => (
            <Flex
              key={item}
              align="center"
              gap="3"
              className="min-h-gs-11"
            >
              <Check size={14} className="text-gs-success" />
              <Text size="sm">{item}</Text>
            </Flex>
          ))}
        </Box>
      </DocSection>

      <DocSection title="What's included">
        <List divided hoverable={false}>
          {includedSkillFeatures.map((feature) => (
            <List.Item key={feature}>
              <List.Content>
                <List.Title>{feature}</List.Title>
              </List.Content>
            </List.Item>
          ))}
        </List>
      </DocSection>

      <DocSection title="Structure">
        <DocCode
          language="bash"
          label="Repository"
          code={`skills/velune-react/
├── SKILL.md
├── agents/
│   └── openai.yaml
├── references/
│   ├── components.md
│   ├── patterns.md
│   ├── setup.md
│   └── theming.md
└── scripts/
    ├── list_components.mjs
    ├── get_component_docs.mjs
    ├── get_source.mjs
    ├── get_styles.mjs
    ├── get_theme.mjs
    └── get_docs.mjs`}
        />
      </DocSection>

      <DocSection
        title="Machine-readable catalog"
        description="Use llms.txt when an agent needs structured component data without loading the skill package."
      >
        <DocCallout>
          Docs serve{" "}
          <Text as="code" family="mono" size="sm">
            /llms.txt
          </Text>{" "}
          and{" "}
          <Text as="code" family="mono" size="sm">
            /llms-full.txt
          </Text>{" "}
          for agent-friendly discovery. Prefer the bundled{" "}
          <Text as="code" family="mono" size="sm">
            velune-react
          </Text>{" "}
          skill when an agent needs component APIs, examples, and theming
          guidance in-repo.
        </DocCallout>
      </DocSection>

      <DocSection title="Source of truth">
        <DocCallout>
          Query scripts prefer the current Velune repository, then the target
          project's installed package, and finally bundled references. This
          prevents agents from relying on obsolete package names or remembered
          APIs.
        </DocCallout>
      </DocSection>
    </DocsShell>
  );
}
