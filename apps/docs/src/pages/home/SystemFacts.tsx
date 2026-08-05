import { Box, Text } from "velune/react";
import { componentCount } from "../../component-docs/component-data";

const facts = [
  { value: String(componentCount), label: "Documented components" },
  { value: "Native CSS", label: "No runtime styling dependency" },
  {
    value: "Keyboard complete",
    label: "Behavior ships with the component",
  },
];

export function SystemFacts() {
  return (
    <Box as="section" className="border-y border-gs-border-default bg-gs-canvas">
      <Box className="mx-auto grid w-full max-w-[var(--site-content-width)] md:grid-cols-3">
        {facts.map((fact) => (
          <SystemFact key={fact.value} {...fact} />
        ))}
      </Box>
    </Box>
  );
}

function SystemFact({ value, label }: { value: string; label: string }) {
  return (
    <Box className="border-b border-gs-border-default px-gs-4 py-gs-6 last:border-b-0 sm:px-gs-6 md:border-r md:border-b-0 md:last:border-r-0 lg:px-gs-8">
      <Text as="p" size="lg" weight="medium">
        {value}
      </Text>
      <Text as="p" size="xs" tone="muted" className="mt-gs-1">
        {label}
      </Text>
    </Box>
  );
}
