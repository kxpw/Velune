import type { CSSProperties } from "react";
import { Stack } from "../stack";
import { Text } from "./Text";

const meta = {
  title: "React/Text",
  component: Text,
  parameters: { layout: "padded" },
};

export default meta;

const shell: CSSProperties = { padding: "var(--space-6)", maxWidth: 560 };

export const Default = {
  render: () => (
    <div style={shell}>
      <Text>Body text</Text>
    </div>
  ),
};

export const Sizes = {
  render: () => (
    <div style={shell}>
      <Stack gap="3">
        <Text size="xs">Extra small</Text>
        <Text size="sm">Small</Text>
        <Text size="md">Medium</Text>
        <Text size="lg">Large</Text>
        <Text size="xl">Extra large</Text>
        <Text size="2xl" weight="medium">
          Heading 2xl
        </Text>
        <Text size="3xl" weight="medium" as="h2">
          Heading 3xl
        </Text>
        <Text size="4xl" weight="medium" as="h1">
          Heading 4xl
        </Text>
      </Stack>
    </div>
  ),
};

export const Tones = {
  render: () => (
    <div style={shell}>
      <Stack gap="2">
        <Text>Default</Text>
        <Text tone="muted">Muted</Text>
        <Text tone="accent">Accent</Text>
        <Text tone="success">Success</Text>
        <Text tone="warning">Warning</Text>
        <Text tone="error">Error</Text>
        <Text family="mono" size="sm">
          mono: const value = 42
        </Text>
      </Stack>
    </div>
  ),
};

export const Truncate = {
  render: () => (
    <div style={{ ...shell, maxWidth: 280 }}>
      <Stack gap="3">
        <Text truncate>
          Single line truncation for a very long sentence that should ellipsis.
        </Text>
        <Text lines={2}>
          Multi-line clamp keeps two rows of copy and hides the rest of this
          paragraph once it overflows the available width of the container.
        </Text>
      </Stack>
    </div>
  ),
};

export const Cjk = {
  render: () => (
    <div style={shell}>
      <Stack gap="4">
        <Text lang="zh" as="p">
          中文排版会根据语言自动使用适合中日韩文字的字距与行高。
        </Text>
        <Text lang="ja" as="p">
          日本語の組版では、言語に適した文字間隔と行間を使用します。
        </Text>
        <Text lang="en" cjk as="p">
          Explicit CJK typography for content without a matching language tag.
        </Text>
      </Stack>
    </div>
  ),
};
