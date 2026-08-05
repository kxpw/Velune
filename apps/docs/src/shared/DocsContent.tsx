import { Box, Text } from "velune/react";

export function PageHeader({
  eyebrow = "Velune React",
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <Box
      as="header"
      className="border-b border-gs-border-default pb-gs-8"
    >
      <Text
        as="p"
        size="2xs"
        weight="medium"
        tone="muted"
        family="mono"
        className="uppercase tracking-[0.14em]"
      >
        {eyebrow}
      </Text>
      <Text
        as="h1"
        weight="medium"
        className="mt-gs-3 text-gs-4xl leading-gs-tight text-balance"
      >
        {title}
      </Text>
      <Text
        as="p"
        size="md"
        tone="muted"
        className="mt-gs-4 max-w-[68ch] leading-7 text-pretty"
      >
        {description}
      </Text>
    </Box>
  );
}

export function SectionHeading({
  id,
  title,
  description,
}: {
  id: string;
  title: string;
  description?: string | undefined;
}) {
  return (
    <>
      <Text
        id={id}
        as="h2"
        size="xl"
        weight="medium"
        className="max-w-[68ch] text-balance"
      >
        {title}
      </Text>
      {description ? (
        <Text
          as="p"
          size="sm"
          tone="muted"
          className="mt-gs-2 max-w-[68ch] leading-6 text-pretty"
        >
          {description}
        </Text>
      ) : null}
    </>
  );
}
