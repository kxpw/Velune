import { Tag } from "./Tag";

<Tag onClick={() => undefined}>Interactive</Tag>;
<Tag closable onClose={() => undefined}>
  Closable
</Tag>;

// @ts-expect-error a dismiss control cannot be nested in an interactive tag
<Tag closable onClick={() => undefined}>
  Invalid
</Tag>;
