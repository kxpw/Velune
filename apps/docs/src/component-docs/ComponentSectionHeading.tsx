import { Text } from "velune/react";

export function ComponentSectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <>
      <Text as="h2" size="xl" weight="medium" className="tracking-tight">
        {title}
      </Text>
      <Text
        as="p"
        size="sm"
        tone="muted"
        className="mt-gs-1 mb-gs-5 leading-6"
      >
        {description}
      </Text>
    </>
  );
}
