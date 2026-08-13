import { Kbd } from "./Kbd";

const meta = {
  title: "React/Kbd",
  component: Kbd,
};

export default meta;

export const Default = {
  render: () => <Kbd>⌘K</Kbd>,
};

export const Chord = {
  render: () => (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-1)",
        color: "var(--color-text-primary)",
      }}
    >
      <Kbd>Ctrl</Kbd>
      <span>+</span>
      <Kbd>K</Kbd>
    </span>
  ),
};
