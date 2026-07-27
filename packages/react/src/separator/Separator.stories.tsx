import type { CSSProperties } from "react";
import { Flex } from "../flex";
import { Stack } from "../stack";
import { Text } from "../text";
import { Separator } from "./Separator";

const meta = {
  title: "React/Separator",
  component: Separator,
  parameters: { layout: "padded" },
};

export default meta;

const shell: CSSProperties = { padding: "var(--space-6)", maxWidth: 480 };

export const Default = {
  render: () => (
    <div style={shell}>
      <Stack gap="4">
        <Text>Above</Text>
        <Separator />
        <Text>Below</Text>
      </Stack>
    </div>
  ),
};

export const WithLabel = {
  render: () => (
    <div style={shell}>
      <Stack gap="4">
        <Separator>Section</Separator>
        <Separator align="start">Start</Separator>
        <Separator align="end">End</Separator>
        <Separator dashed variant="subtle">
          Dashed subtle
        </Separator>
      </Stack>
    </div>
  ),
};

export const Vertical = {
  render: () => (
    <div style={shell}>
      <Flex gap="3" align="center">
        <Text>Left</Text>
        <Separator orientation="vertical" />
        <Text>Right</Text>
      </Flex>
    </div>
  ),
};
