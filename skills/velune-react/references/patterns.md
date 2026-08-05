# Velune Composition Patterns

Public prop and component names follow [`docs/api-naming.md`](../../../docs/api-naming.md)
(`onValueChange` / `onOpenChange`, Dialog / Sheet / Accordion / Separator /
DropdownMenu, `Tabs.Content`).

## Contents

- Layout and typography
- Forms and selection
- Overlays
- Navigation
- Feedback and data
- Accessibility checks

## Layout And Typography

Use `Flex` for one-dimensional layouts and `Grid` for two-dimensional layouts.
These are the primary layout systems, and their layout props accept breakpoint
objects. Use the application's styling system only for exceptional layouts:

```tsx
<Container size="lg">
  <Stack gap="6">
    <Text as="h1" size="2xl" weight="medium">
      Projects
    </Text>
    <Grid
      columns={{ base: 1, md: 3 }}
      gap={{ base: "2", md: "4" }}
      responsive={false}
    >
      {children}
    </Grid>
  </Stack>
</Container>
```

Use `Container` for page width infrastructure and `Separator` to divide
structural regions. `Box` and `Stack` are convenience primitives for semantic
wrappers and vertical rhythm; use `gap` for Stack spacing because `spacing` is
not supported. Use `AspectRatio` for media frames and `ScrollArea` for bounded,
accessible scroll regions.

## Forms And Selection

Keep labels and errors on field components. Use native form submission semantics:

```tsx
<Form initialValues={{ email: "" }} onSubmit={save}>
  <Form.Item
    name="email"
    rules={[{ required: true, message: "Email is required" }]}
  >
    <Input type="email">
      <Input.Label>Email</Input.Label>
    </Input>
  </Form.Item>
  <Button type="submit">Save</Button>
</Form>
```

- Use `Checkbox.Group` for independent selections and `Radio.Group` for one-of-many choices.
- `Switch.onValueChange` receives the next boolean: `onValueChange={setEnabled}`.
- Use controlled state only when another part of the application owns the value.
- Use `name` and `form` for native form participation. `DateRangePicker` uses `startName` and `endName` for its two serialized values.
- Let form reset restore the component's initial default. Do not dispatch business callbacks to imitate prop synchronization or reset.
- Keep checked-state label font weight stable to avoid layout shifts.

## Overlays

Compose overlays with their structural subcomponents:

```tsx
<Dialog open={open} onOpenChange={setOpen}>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Rename project</Dialog.Title>
    </Dialog.Header>
    <Dialog.Body>Project settings</Dialog.Body>
    <Dialog.Footer>
      <Button variant="ghost" onClick={() => setOpen(false)}>
        Cancel
      </Button>
      <Button onClick={save}>Save</Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog>
```

Use the same structure for `Sheet`. Let components manage focus trapping, Escape handling, outside interaction, portal placement, and scroll locking.

Use `DropdownMenu` for menu actions or menu selection, `Popover` for arbitrary interactive content, and `Tooltip` for a short nonessential explanation. Keep the trigger outside the portaled menu content and give every menu an accessible name.

## Navigation

```tsx
<Tabs defaultValue="preview">
  <Tabs.List aria-label="Example view">
    <Tabs.Trigger value="preview">Preview</Tabs.Trigger>
    <Tabs.Trigger value="code">Code</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="preview">Rendered result</Tabs.Content>
  <Tabs.Content value="code">Source code</Tabs.Content>
</Tabs>
```

Always render a matching panel for each tab trigger. Use `Accordion` for disclosure, `Pagination` for known result sets, and `Wizard` for sequential tasks.

## Feedback And Data

- Mount one `ToastProvider`; call `toast.success`, `toast.warning`, `toast.error`, or `toast.info` from actions. Imperative toasts may pass `action`; custom UIs use `ToastProvider.Action`.
- Prefer `ThemeToggle` for theme switching; use `useThemeToggle` for custom chrome (see [theming.md](theming.md)).
- Use `Progress` for measurable work and `Spinner` for indeterminate waiting.
- Prefer `Empty.Title` / `Empty.Description` / `Empty.Action` for list and table voids; use `ReliefCard` only when the empty state is the one decorated moment on the page.
- Use `Table` for normal datasets and import `VirtualTable` directly for large flat lists (no `Table` `virtualized` prop).
- Table extras: column `sortValue` / `sorter`, `fixed: "start" | "end"` with `scroll.x` and numeric `width`, and `tree` for nested `children` (sibling-only sort; selection is visible rows only).
- Use semantic `Tag`, `Badge`, and text tones (`muted`, `accent`, status) instead of custom status colors.
- Wrap third-party SVG icons with `Icon` (`label` when meaningful; omit for decorative).
- Use `Kbd` for shortcut hints.

## Accessibility Checks

- Give icon-only buttons an accessible name.
- Keep a visible `focus-visible` state; do not remove component focus styles.
- Verify arrow-key behavior in Tabs, Radio, Select, DropdownMenu, and Accordion.
- Verify locale, direction, bounds, and start/end ordering in DatePicker and DateRangePicker.
- Ensure Dialog and Sheet restore focus to their trigger.
- Avoid nesting interactive controls inside interactive Card or List roots.
- Verify 44px hit targets and responsive text containment.
- Respect disabled, invalid, loading, reduced-motion, and high-contrast states.
