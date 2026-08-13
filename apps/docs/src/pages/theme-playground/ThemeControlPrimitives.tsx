import { type ReactNode } from "react";
import { Box, Flex, Select, Stack, Text } from "velune/react";

export function ControlSection({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <Box
      as="section"
      className="theme-recipe-section border-b border-gs-border-default py-gs-5 last:border-b-0"
    >
      <Flex
        align="baseline"
        gap="3"
        className="theme-recipe-section-heading mb-gs-4"
      >
        <Text as="span" size="2xs" family="mono" tone="muted">
          {index}
        </Text>
        <Text as="h2" size="sm" weight="medium">
          {title}
        </Text>
      </Flex>
      {children}
    </Box>
  );
}

export function FieldSelect({
  label,
  value,
  onValueChange,
  children,
}: {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <Stack gap="1">
      <Text as="span" size="xs" weight="medium">
        {label}
      </Text>
      <Select
        value={value}
        onValueChange={onValueChange}
        size="sm"
        fullWidth
        aria-label={label}
      >
        <Select.Trigger />
        <Select.Content>{children}</Select.Content>
      </Select>
    </Stack>
  );
}
