# Public API Naming Conventions

Velune aligns consumer-facing component and callback names with common
shadcn/ui (Radix) patterns where practical. Source types under
`packages/react/src/` are authoritative.

## Callbacks And Controlled State

| Layer | Props |
| --- | --- |
| Native text controls (`Input`, `TextArea`) | `value` / `defaultValue` / DOM `onChange` |
| Custom value controls | `value` / `defaultValue` / `onValueChange` |
| Boolean toggles (`Switch`, `Checkbox`) | `checked` / `defaultChecked` / `onValueChange(boolean)` |
| Open state | `open` / `defaultOpen` / `onOpenChange` |
| Selection sets (`DropdownMenu`) | `selectedKeys` / `defaultSelectedKeys` / `onSelectionChange` |

Do not invent domain-specific change callbacks (`onPageChange`,
`onCheckedChange`, …). Prefer `onValueChange` with a clear value type.

## Dismissal And Activation

- Visibility state always uses the `open` / `defaultOpen` / `onOpenChange`
  triad, including dismissible feedback (`Alert`).
- Components with a built-in dismiss button expose `closable`, `closeLabel`
  (accessible name), and `onClose` (press event). Examples: `Alert`, `Tag`.
  `onClose` reports the interaction; visibility changes flow through
  `onOpenChange` where the component owns open state.
- `onDismiss` is reserved for the toast renderer contract
  (`ToastRendererProps`); do not use it on user-facing props.
- Menu-style item activation uses `onAction(key)` on both the menu root and
  individual items. Example: `DropdownMenu`.

## Variant, Tone, And Size Vocabulary

- `size` on controls is a contiguous subset of `"sm" | "md" | "lg"` starting
  at `sm`. Layout-scale components (`Avatar`, `Container`) may extend to
  `"xs"`/`"xl"`; `Dialog` adds `"fullscreen"`. Do not introduce numeric or
  novel size names.
- `tone` is semantic color intent and combines orthogonally with `variant`.
  Feedback components (`Alert`, `Toast`) alias the shared `FeedbackTone`
  (`"default" | "info" | "success" | "warning" | "error"`) instead of
  redeclaring the union. Action components use `"default" | "danger"`.
- `variant` is structural/visual style. Reuse established words before
  inventing new ones: `primary` / `secondary` / `ghost` / `text` (actions),
  `outlined` / `filled` / `elevated` (surfaces), `filled` / `plain`,
  `underline` / `block`.

## Sanctioned Exceptions

Deviations that are intentional and must not be "fixed" without a planned
breaking change:

| Component | API | Rationale |
| --- | --- | --- |
| `Pagination` | `page` / `defaultPage` / `onValueChange(page, pageSize)` | `value` would be ambiguous between page and page size |
| `Slider` | `onValueChangeEnd` | Clearer than Radix `onValueCommit`; fires once per drag |
| `Combobox` | `onInputChange` | Input text is a second axis of state next to `value` |
| `Table` | `onSortChange`, `onRowClick` | Sort descriptor and row interaction are not "the value" |
| `VirtualTable` | `onExpandedRowsChange` | Expansion set is auxiliary state |
| `Wizard` | `onBeforeNext`, `onBeforePrev`, `onComplete` | Navigation lifecycle, not value state |
| `Toast` renderer | `onDismiss(id)` | Internal renderer contract, not consumer-facing |

## Compound Slots

Prefer shadcn-style slot names: `Trigger`, `Content`, `Item`, `Label`,
`Description`, `Header`, `Footer`, `Close`.

Examples: `Dialog.Content`, `Accordion.Item`, `Tabs.Content`,
`DropdownMenu.Trigger`.

## Component Names (shadcn-aligned)

| Velune | Previous name |
| --- | --- |
| `Dialog` | Modal |
| `Sheet` | Drawer |
| `Accordion` | Collapse |
| `Separator` | Divider |
| `DropdownMenu` | Dropdown |
| `Tabs.Content` | `Tabs.Panel` |

## Class Names Vs Public API

CSS class roots keep the historical `gs-*` prefix (for example `gs-modal`,
`gs-collapse`). **Public React export names are not required to match class
roots.** Do not rename recipes solely to mirror the export name unless a
dedicated styling migration is planned.

## Out Of Scope (for now)

- Standalone `Label`, `AlertDialog`, and `Command`
- `Dialog.Trigger` (open state remains externally controlled)
- Expanding `asChild` beyond `Button`
