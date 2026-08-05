import { AspectRatio } from "./AspectRatio";

const meta = {
  title: "React/AspectRatio",
  component: AspectRatio,
};

export default meta;

export const Default = {
  render: () => (
    <AspectRatio
      ratio="16/9"
      style={{
        maxInlineSize: 448,
        borderRadius: "var(--radius-sm)",
        background: "var(--color-surface-mist)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--color-text-secondary)",
          fontSize: "var(--font-size-sm)",
        }}
      >
        16:9
      </div>
    </AspectRatio>
  ),
};
