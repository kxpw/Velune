import { ScrollArea } from "./ScrollArea";

const meta = {
  title: "React/ScrollArea",
  component: ScrollArea,
};

export default meta;

export const Default = {
  render: () => (
    <ScrollArea
      maxHeight={160}
      style={{
        inlineSize: 256,
        padding: "var(--space-3)",
        border: "var(--control-border-width) solid var(--color-border-default)",
        borderRadius: "var(--radius-sm)",
      }}
      aria-label="Long content"
    >
      {Array.from({ length: 20 }, (_, index) => (
        <p
          key={index}
          style={{
            margin: "var(--space-0)",
            paddingBlock: "var(--space-1)",
            color: "var(--color-text-primary)",
            fontSize: "var(--font-size-sm)",
          }}
        >
          Scrollable row {index + 1}
        </p>
      ))}
    </ScrollArea>
  ),
};
