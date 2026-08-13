import { Link } from "./Link";

const meta = {
  title: "React/Link",
  component: Link,
};

export default meta;

export const Default = {
  args: {
    href: "#",
    children: "Read the documentation",
  },
};

export const Variants = {
  render: () => (
    <div style={{ display: "flex", gap: "1rem" }}>
      <Link href="#">Default</Link>
      <Link href="#" variant="muted">
        Muted
      </Link>
      <Link href="#" variant="accent">
        Accent
      </Link>
    </div>
  ),
};

export const External = {
  args: {
    href: "https://example.com",
    external: true,
    children: "External reference",
  },
};
