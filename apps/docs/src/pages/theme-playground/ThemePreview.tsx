import { type CSSProperties } from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  Flex,
  Input,
  Select,
  Stack,
  Switch,
  Tabs,
  Tag,
  Text,
} from "velune/react";
import { ThemePlaygroundCatalog } from "./catalog";
import {
  previewModes,
  previewViews,
  type GeneratedTheme,
  type PlaygroundConfig,
  type PlaygroundMode,
} from "./playground-config";

function DashboardPreview() {
  const activity = [
    ["Maya Chen", "Published the release notes", "MC"],
    ["Noah Williams", "Approved the design review", "NW"],
    ["Ari Morgan", "Updated workspace access", "AM"],
  ] as const;

  return (
    <Box>
      <Flex align="center" justify="between" gap="4" wrap>
        <Box>
          <Text
            as="p"
            size="2xs"
            tone="muted"
            className="font-gs-mono uppercase tracking-[0.14em]"
          >
            Product operations
          </Text>
          <Text
            as="h2"
            size="2xl"
            weight="medium"
            className="mt-gs-1 tracking-tight"
          >
            Good morning, Maya
          </Text>
        </Box>
        <Flex align="center" gap="2">
          <Button type="button" variant="secondary" size="sm">
            Share
          </Button>
          <Button type="button" size="sm">
            New project
          </Button>
        </Flex>
      </Flex>

      <Box display="grid" className="mt-gs-6 gap-gs-3 sm:grid-cols-3">
        {[
          ["Active projects", "24", "+12%"],
          ["Review queue", "08", "3 due today"],
          ["Cycle progress", "68%", "On track"],
        ].map(([label, value, detail]) => (
          <Card key={label} variant="filled" size="sm">
            <Card.Header>
              <Card.Title>{label}</Card.Title>
            </Card.Header>
            <Card.Body>
              <Text as="p" size="2xl" weight="medium">
                {value}
              </Text>
              <Text as="p" size="xs" tone="muted" className="mt-gs-1">
                {detail}
              </Text>
            </Card.Body>
          </Card>
        ))}
      </Box>

      <Box display="grid" className="mt-gs-4 gap-gs-4 xl:grid-cols-[1.25fr_0.75fr]">
        <Card variant="outlined">
          <Card.Header>
            <Card.Title>Delivery overview</Card.Title>
            <Card.Action>
              <Tag tone="success" size="sm">
                Healthy
              </Tag>
            </Card.Action>
          </Card.Header>
          <Card.Body>
            <Box className="grid h-44 grid-cols-8 items-end gap-gs-2 border-b border-gs-border-default pb-gs-1">
              {[42, 56, 48, 72, 64, 82, 70, 91].map((height, index) => (
                <Box
                  key={index}
                  className="min-h-gs-3 rounded-t-gs-xs bg-gs-primary"
                  style={{ height: `${height}%`, opacity: 0.5 + index * 0.06 }}
                />
              ))}
            </Box>
            <Flex justify="between" className="mt-gs-3">
              <Text size="xs" tone="muted">
                Week 01
              </Text>
              <Text size="xs" tone="muted">
                Week 08
              </Text>
            </Flex>
          </Card.Body>
        </Card>

        <Card variant="elevated">
          <Card.Header>
            <Card.Title>Recent activity</Card.Title>
          </Card.Header>
          <Card.Body>
            <Stack gap="4">
              {activity.map(([name, action, initials]) => (
                <Flex key={name} align="center" gap="3">
                  <Avatar name={name} size="sm">
                    {initials}
                  </Avatar>
                  <Box className="min-w-gs-0">
                    <Text as="p" size="sm" weight="medium" truncate>
                      {name}
                    </Text>
                    <Text as="p" size="xs" tone="muted" truncate>
                      {action}
                    </Text>
                  </Box>
                </Flex>
              ))}
            </Stack>
          </Card.Body>
        </Card>
      </Box>
    </Box>
  );
}

function FormsPreview() {
  return (
    <Box display="grid" className="gap-gs-4 xl:grid-cols-2">
      <Card variant="elevated">
        <Card.Header>
          <Card.Title>Create your workspace</Card.Title>
          <Card.Description>
            Set up the details your team will use every day.
          </Card.Description>
        </Card.Header>
        <Card.Body>
          <Stack gap="4">
            <Input defaultValue="Northstar" fullWidth>
              <Input.Label>Workspace name</Input.Label>
              <Input.Description>Visible to everyone on the team.</Input.Description>
            </Input>
            <Input type="email" defaultValue="maya@northstar.io" fullWidth>
              <Input.Label>Owner email</Input.Label>
            </Input>
            <Select defaultValue="pro" fullWidth portal={false}>
              <Select.Label>Plan</Select.Label>
              <Select.Trigger />
              <Select.Content>
                <Select.Item value="starter">Starter</Select.Item>
                <Select.Item value="pro">Professional</Select.Item>
                <Select.Item value="enterprise">Enterprise</Select.Item>
              </Select.Content>
            </Select>
          </Stack>
        </Card.Body>
        <Card.Footer>
          <Button type="button" variant="secondary">
            Save draft
          </Button>
          <Button type="button">Create workspace</Button>
        </Card.Footer>
      </Card>

      <Card variant="outlined">
        <Card.Header>
          <Card.Title>Notifications</Card.Title>
          <Card.Description>
            Choose which updates need your attention.
          </Card.Description>
        </Card.Header>
        <Card.Body>
          <Stack gap="5">
            <Switch defaultChecked>
              Product updates
              <Switch.Description>
                Releases, migrations, and maintenance windows.
              </Switch.Description>
            </Switch>
            <Switch defaultChecked>
              Review requests
              <Switch.Description>
                New approvals and comments assigned to you.
              </Switch.Description>
            </Switch>
            <Switch>
              Weekly digest
              <Switch.Description>
                A compact summary every Monday morning.
              </Switch.Description>
            </Switch>
          </Stack>
        </Card.Body>
      </Card>
    </Box>
  );
}

export function ThemePreview({
  config,
  generatedTheme,
  previewStyle,
  updateConfig,
}: {
  config: PlaygroundConfig;
  generatedTheme: GeneratedTheme | null;
  previewStyle: CSSProperties | undefined;
  updateConfig: (patch: Partial<PlaygroundConfig>) => void;
}) {
  return (
    <Box
      as="section"
      aria-label="Theme preview"
      data-testid="theme-playground-preview"
      data-theme={config.mode === "dark" ? "dark" : "light"}
      data-high-contrast={
        config.mode === "highContrast" ? "true" : undefined
      }
      style={previewStyle}
      className="flex h-full min-h-gs-0 min-w-gs-0 flex-col bg-gs-canvas text-gs-text"
    >
      <Flex
        align="center"
        justify="between"
        gap="3"
        wrap
        className="border-b border-gs-border-default bg-gs-surface px-gs-3 py-gs-2 sm:px-gs-4"
      >
        <Tabs.List aria-label="Preview view" className="min-w-gs-0">
          {previewViews.map((view) => (
            <Tabs.Trigger key={view.value} value={view.value}>
              {view.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        <Tabs
          value={config.mode}
          onValueChange={(mode) =>
            updateConfig({ mode: mode as PlaygroundMode })
          }
          variant="block"
          className="!gap-gs-0 shrink-0"
        >
          <Tabs.List aria-label="Preview mode">
            {previewModes.map((item) => {
              const Icon = item.icon;
              return (
                <Tabs.Trigger
                  key={item.value}
                  value={item.value}
                  aria-label={item.label}
                  title={item.label}
                >
                  <Icon size={14} aria-hidden="true" className="shrink-0" />
                  <Text
                    as="span"
                    size="xs"
                    className="hidden leading-gs-none sm:inline"
                  >
                    {item.shortLabel}
                  </Text>
                </Tabs.Trigger>
              );
            })}
          </Tabs.List>
        </Tabs>
      </Flex>

      <Box className="min-h-gs-0 flex-1 overflow-auto p-gs-4 sm:p-gs-6 xl:p-gs-8">
        <Box key={`${config.mode}-${config.preview}`}>
          <Tabs.Content value="components" className="!py-gs-0">
            <ThemePlaygroundCatalog
              contrast={config.contrastRatio}
              mode={config.mode}
              previewStyle={previewStyle}
            />
          </Tabs.Content>
          <Tabs.Content value="dashboard" className="!py-gs-0">
            <DashboardPreview />
          </Tabs.Content>
          <Tabs.Content value="forms" className="!py-gs-0">
            <FormsPreview />
          </Tabs.Content>
        </Box>
      </Box>

      {generatedTheme ? (
        <Box className="border-t border-gs-border-default bg-gs-surface px-gs-4 py-gs-3">
          <Flex
            className="gap-gs-1"
            aria-label="Generated brand color scale"
          >
            {Object.entries(generatedTheme.scale).map(([stop, value]) => (
              <Box
                key={stop}
                title={`Brand ${stop}: ${value}`}
                className="h-gs-5 min-w-gs-0 flex-1 rounded-gs-xs"
                style={{ background: value }}
              />
            ))}
          </Flex>
        </Box>
      ) : (
        <Box className="border-t border-gs-border-default bg-gs-surface px-gs-4 py-gs-3">
          <Text size="sm" tone="muted">
            Enter a valid brand color to generate a theme.
          </Text>
        </Box>
      )}
    </Box>
  );
}
