# Velune React Components

## Contents

- Foundations: Icon, Kbd, Text
- Layout: Flex, Grid, Container, Separator, Box, Stack, AspectRatio, ScrollArea
- Inputs: Button, Input, TextArea, Checkbox, Radio, Switch, Select, Combobox, Slider, DatePicker, DateRangePicker, Form
- Navigation: Breadcrumb, Sidebar, Tabs, Pagination, Accordion, Wizard
- Overlays: Dialog, Sheet, DropdownMenu, Popover, Tooltip
- Feedback: Alert, Progress, Spinner, Skeleton, Toast
- Data display: Card, ReliefCard, Avatar, Badge, Tag, List, Table, VirtualTable

All imports come from `velune/react`. Query current types with `node scripts/get_component_docs.mjs ComponentName`.

## ReliefCard

Signature hidden-relief card for one decorated moment per page. Accepts `title`, `description`, `headingLevel`, and children.

```tsx
<ReliefCard>
  <ReliefCard.Title>No projects</ReliefCard.Title>
  <ReliefCard.Description>Create your first project.</ReliefCard.Description>
  <ReliefCard.Action>
    <Button>Create project</Button>
  </ReliefCard.Action>
</ReliefCard>
```

## Avatar

Identity primitive with `xs | sm | md | lg | xl` sizes, circle/square shapes, image and initials fallbacks, plus `Avatar.Group`.

```tsx
<Avatar.Group max={3}>
  <Avatar name="Ada Lovelace" />
</Avatar.Group>
```

## Badge

Count, dot, or standalone status indicator. Tones: `default | primary | success | warning | error | info`.

```tsx
<Badge count={120} max={99} />
```

## Box

Convenience primitive for semantic wrappers and spacing when `Flex`, `Grid`, or
`Container` is not the right fit. Its display, padding, and margin props accept
either a value or a breakpoint object.

```tsx
<Box as="section" padding={{ base: "4", md: "6" }}>
  Content
</Box>
```

## Button

Command or link control. Variants: `primary | secondary | ghost | text`; use `tone="danger"` for destructive actions. Supports loading, icons, full-width layout, and `asChild` for one child element.

```tsx
<Button loading={saving}>
  <Button.Leading>
    <Save size={16} />
  </Button.Leading>
  Save
</Button>
```

## Card

Surface with `outlined | filled | elevated` variants and `sm | md` sizes. Compose the header from `Card.Title`, `Card.Description`, and `Card.Action`.

```tsx
<Card variant="filled">
  <Card.Header>
    <Card.Title>Project</Card.Title>
    <Card.Description>12 collaborators</Card.Description>
  </Card.Header>
  <Card.Body>Project details</Card.Body>
  <Card.Footer>
    <Button size="sm">Open</Button>
  </Card.Footer>
</Card>
```

## Alert

Semantic inline feedback with `default | info | success | warning | error` tones, optional icons, dismissal, and controlled visibility.

```tsx
<Alert tone="success" open={visible} onOpenChange={setVisible}>
  <Alert.Title>Saved</Alert.Title>
  <Alert.Description>Your changes are live.</Alert.Description>
</Alert>
```

## Breadcrumb

Accessible navigation trail composed from `Breadcrumb.Item`; the last item receives `aria-current="page"` automatically.

```tsx
<Breadcrumb>
  <Breadcrumb.Item href="/projects">Projects</Breadcrumb.Item>
  <Breadcrumb.Item>Current project</Breadcrumb.Item>
</Breadcrumb>
```

## Sidebar

Composable application rail. Wrap with `Sidebar.Provider`, then compose `Header` / `Content` / `Footer`, Group / Menu slots, and `Trigger`. Put the provider inside a `min-h-svh` (or fixed-height) parent — it uses `h-full`. Place main content as a flex sibling of `Sidebar`. Accordion with `collapsible="icon" | "offcanvas" | "none"`; pass `tooltip` on `MenuButton` for icon-rail labels; toggle with `Ctrl/Cmd+B` (opt out via `enableKeyboardShortcut={false}`; ignored in editable fields). Items that include `MenuSub` expand/collapse from the parent `MenuButton` when expanded (submenu triggers are always buttons). Override the nav name with `aria-label`. Mobile uses `Sheet`.

```tsx
<div className="min-h-svh">
  <Sidebar.Provider>
    <Sidebar collapsible="icon">
      <Sidebar.Header>Velune</Sidebar.Header>
      <Sidebar.Content>
        <Sidebar.Group>
          <Sidebar.GroupLabel>Workspace</Sidebar.GroupLabel>
          <Sidebar.GroupAction aria-label="Add">+</Sidebar.GroupAction>
          <Sidebar.GroupContent>
            <Sidebar.Menu>
              <Sidebar.MenuItem>
                <Sidebar.MenuButton tooltip="Home">Home</Sidebar.MenuButton>
                <Sidebar.MenuAction aria-label="More" showOnHover>
                  …
                </Sidebar.MenuAction>
              </Sidebar.MenuItem>
              <Sidebar.MenuItem defaultOpen>
                <Sidebar.MenuButton tooltip="Projects">
                  Projects
                </Sidebar.MenuButton>
                <Sidebar.MenuSub>
                  <Sidebar.MenuSubItem>
                    <Sidebar.MenuSubButton>Active</Sidebar.MenuSubButton>
                  </Sidebar.MenuSubItem>
                </Sidebar.MenuSub>
              </Sidebar.MenuItem>
              <Sidebar.MenuItem>
                <Sidebar.MenuButton current tooltip="Team">
                  Team
                </Sidebar.MenuButton>
                <Sidebar.MenuBadge>8</Sidebar.MenuBadge>
              </Sidebar.MenuItem>
            </Sidebar.Menu>
          </Sidebar.GroupContent>
        </Sidebar.Group>
      </Sidebar.Content>
      <Sidebar.Footer>Account</Sidebar.Footer>
    </Sidebar>
    <main className="relative flex min-h-full min-w-gs-0 flex-1 flex-col">
      <Sidebar.Trigger />
    </main>
  </Sidebar.Provider>
</div>
```

## Checkbox

Native checkbox with checked, unchecked, indeterminate, disabled, and `sm | md | lg` sizes. `Checkbox.Group` owns arrays of string values.

```tsx
<Checkbox.Group defaultValue={["email"]}>
  <Checkbox value="email">Email</Checkbox>
  <Checkbox value="push">Push</Checkbox>
</Checkbox.Group>
```

## Accordion

Accordion/disclosure with single or multiple selection and filled/plain variants. Compose `Accordion.Item`, `Accordion.Trigger`, and `Accordion.Content`.

```tsx
<Accordion defaultValue="details">
  <Accordion.Item value="details">
    <Accordion.Trigger>Details</Accordion.Trigger>
    <Accordion.Content>Project details</Accordion.Content>
  </Accordion.Item>
</Accordion>
```

## Container

Page infrastructure for centered, consistent content widths. Use `xs | sm | md
| lg | xl` sizes; `size` accepts a breakpoint object and Container supports
semantic `as`.

```tsx
<Container as="main" size={{ base: "sm", lg: "xl" }}>
  Application content
</Container>
```

## DatePicker

Accessible date field and calendar with size, locale, direction, required/invalid/disabled states, min/max bounds, and date serialization helpers.

```tsx
<DatePicker min={new Date()} required>
  <DatePicker.Label>Launch date</DatePicker.Label>
</DatePicker>
```

## DateRangePicker

Paired date fields and a shared range calendar with locale, direction, bounds, required/invalid/disabled states, external-form support, and independently named start/end values.

```tsx
<DateRangePicker startName="travelStart" endName="travelEnd" clearable>
  <DateRangePicker.Label>Travel dates</DateRangePicker.Label>
  <DateRangePicker.Description>
    Select the first and last day of your trip.
  </DateRangePicker.Description>
</DateRangePicker>
```

## Separator

Structural boundary between related sections or groups. Supports horizontal or
vertical orientation, optional labels, alignment, variants, and dashed rules.

```tsx
<Separator variant="subtle">Or continue with</Separator>
```

## Sheet

Portal overlay placed left, right, top, or bottom. Compose `Sheet.Content`, `Header`, `Body`, `Footer`, and optional `Close`.

```tsx
<Sheet open={open} onOpenChange={setOpen} placement="right">
  <Sheet.Content>
    <Sheet.Header>
      <Sheet.Title>Filters</Sheet.Title>
    </Sheet.Header>
    <Sheet.Body>Filter controls</Sheet.Body>
  </Sheet.Content>
</Sheet>
```

## DropdownMenu

Action or selection menu with React Aria menu semantics, keyboard navigation, sections, separators, links, disabled items, and single or multiple selection.

```tsx
<DropdownMenu fullWidth={false}>
  <DropdownMenu.Trigger>
    <Button variant="secondary">Actions</Button>
  </DropdownMenu.Trigger>
  <DropdownMenu.Content aria-label="Project actions" onAction={runAction}>
    <DropdownMenu.Item value="duplicate">Duplicate</DropdownMenu.Item>
    <DropdownMenu.Item value="delete" tone="danger">
      Delete project
    </DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu>
```

## Flex

Primary system for one-dimensional layout and alignment. Direction, align,
justify, wrap, gap, and full-width props each accept a breakpoint object.

```tsx
<Flex direction={{ base: "column", md: "row" }} gap={{ base: "2", md: "3" }}>
  ...
</Flex>
```

## Form

Declarative values, validation, submission, and nested field paths. Compose `Form.Item` around input controls.

```tsx
<Form initialValues={{ name: "" }} onSubmit={save}>
  <Form.Item name="name">
    <Input>
      <Input.Label>Name</Input.Label>
    </Input>
  </Form.Item>
</Form>
```

## Grid

Primary system for two-dimensional layouts. Use typed column counts, gaps,
justification, and responsive collapse. For explicit breakpoint layouts,
provide objects and set `responsive={false}`.

```tsx
<Grid
  columns={{ base: 1, md: 3 }}
  gap={{ base: "2", md: "4" }}
  responsive={false}
>
  {items}
</Grid>
```

## Input

Labeled native input with `sm | md | lg` sizes, composed affixes and field messaging, clearable, invalid, and full-width states.

```tsx
<Input type="email" invalid fullWidth>
  <Input.Label>Email</Input.Label>
  <Input.ErrorMessage>Enter a valid email</Input.ErrorMessage>
</Input>
```

## List

Scan-friendly collection with `List.Item`, loading/empty states, `sm | md` sizes, optional dividers and hover behavior.

```tsx
<List>
  <List.Item>
    <List.Content>
      <List.Title>Ada Lovelace</List.Title>
      <List.Description>Admin</List.Description>
    </List.Content>
  </List.Item>
</List>
```

## Dialog

Blocking portal dialog with `sm | md | lg | fullscreen` sizes. Compose `Dialog.Content`, `Header`, `Body`, `Footer`, and optional `Close`.

```tsx
<Dialog open={open} onOpenChange={setOpen}>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Confirm</Dialog.Title>
    </Dialog.Header>
    <Dialog.Body>Details</Dialog.Body>
  </Dialog.Content>
</Dialog>
```

## Pagination

Numbered or simple previous/next navigation. Provide page, total, pageSize, and `onValueChange`.

```tsx
<Pagination
  page={page}
  total={120}
  pageSize={10}
  onValueChange={(nextPage, nextPageSize) => {
    setPage(nextPage);
    setPageSize(nextPageSize);
  }}
/>
```

## Popover

Anchored interactive content with placement and collision handling.

```tsx
<Popover>
  <Popover.Trigger>
    <Button variant="ghost">More</Button>
  </Popover.Trigger>
  <Popover.Content>Project actions</Popover.Content>
</Popover>
```

## Progress

Determinate or indeterminate progress with `sm | md` sizes, label, and optional visible value.

```tsx
<Progress value={64} aria-label="Uploading" showValue />
```

## Radio

One-of-many selection with `sm | md | lg` sizes. Use `Radio.Group` for name/value ownership and arrow-key navigation.

```tsx
<Radio.Group defaultValue="team" orientation="horizontal">
  <Radio value="personal">Personal</Radio>
  <Radio value="team">Team</Radio>
</Radio.Group>
```

## Select

Single or multiple selection with option groups, searching, keyboard navigation, sizes, invalid state, and full-width mode.

```tsx
<Select>
  <Select.Label>Role</Select.Label>
  <Select.Trigger placeholder="Choose a role" />
  <Select.Content>
    <Select.Item value="admin">Admin</Select.Item>
  </Select.Content>
</Select>
```

## Combobox

Searchable single-select with controlled or uncontrolled value and input state. Compose Label, Item, Empty, and NoMatches slots.

```tsx
<Combobox>
  <Combobox.Label>Assignee</Combobox.Label>
  <Combobox.Item value="ada">Ada Lovelace</Combobox.Item>
  <Combobox.NoMatches>No matching people.</Combobox.NoMatches>
</Combobox>
```

## Slider

Native range control with single-value or range values, keyboard support, value formatting, and horizontal or vertical orientation.

```tsx
<Slider defaultValue={50} min={0} max={100}>
  <Slider.Label>Volume</Slider.Label>
  <Slider.Output />
</Slider>
```

## Skeleton

Loading placeholder with text, rectangular, rounded, and circular variants plus pulse/wave/none animation.

```tsx
<Skeleton variant="rounded" width="100%" height={80} />
```

## Spinner

Indeterminate status with `sm | md | lg` sizes and semantic tones. Always provide a meaningful accessible label for long operations.

```tsx
<Spinner size="sm" tone="muted" aria-label="Loading projects" />
```

## Stack

Convenience primitive for vertical rhythm between related items. Supports
tokenized gaps, alignment, optional reverse order, and dividers. Use `gap`; the
previous `spacing` prop was removed. Layout props accept breakpoint objects.

```tsx
<Stack gap={{ base: "3", md: "4" }} divider={<Separator />}>
  <Input>
    <Input.Label>Email</Input.Label>
  </Input>
  <Button>Continue</Button>
</Stack>
```

## ScrollArea

Accessible scroll-region primitive for bounded content. Provide an accessible
name when the region needs to be discoverable, and set a stable viewport size.

```tsx
<ScrollArea aria-label="Recent activity" className="h-64">
  {activity}
</ScrollArea>
```

## Switch

Immediate boolean setting with `sm | md | lg` sizes, loading, description, and form participation. `onValueChange` receives a boolean.

```tsx
<Switch checked={enabled} onValueChange={setEnabled}>
  Notifications
</Switch>
```

## Table

Structured data with columns, sorting, selection, horizontal/vertical scrolling, captions, and `sm | md` density.

```tsx
<Table columns={columns} dataSource={members} rowKey="id" selectable />
```

## Tabs

Peer-view navigation with underline/block variants and horizontal/vertical orientation. Compose `Tabs.List`, `Trigger`, and matching `Panel` elements.

```tsx
<Tabs defaultValue="preview">
  <Tabs.List>
    <Tabs.Trigger value="preview">Preview</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="preview">Rendered result</Tabs.Content>
</Tabs>
```

## Tag

Category or status label with `sm | md` sizes, semantic tones, optional icon, click behavior, and close action.

```tsx
<Tag tone="success" closable onClose={removeFilter}>
  Stable
</Tag>
```

## Text

Polymorphic typography with token sizes, weights, tones, alignment, font families, truncation, line clamp, and CJK handling.

```tsx
<Text as="h1" size="2xl" weight="semibold">
  Projects
</Text>
```

## TextArea

Long-form input with Input-like field states, autosizing, character count, `sm | md | lg` sizes, and `resize="none" | "vertical" | "horizontal" | "both"`.

```tsx
<TextArea maxLength={160} showCount autosize>
  <TextArea.Label>Summary</TextArea.Label>
</TextArea>
```

## Toast

Transient feedback through one `ToastProvider` and imperative `toast` methods. Supports default, success, warning, error, and info tones plus actions.

```tsx
<ToastProvider>
  <Button onClick={() => toast.success("Saved")}>Save</Button>
</ToastProvider>
```

## Tooltip

Short explanatory overlay for hover/focus or click triggers, with delay and placement controls.

```tsx
<Tooltip>
  <Tooltip.Trigger>
    <Button aria-label="Copy">Copy</Button>
  </Tooltip.Trigger>
  <Tooltip.Content>Copy to clipboard</Tooltip.Content>
</Tooltip>
```

## VirtualTable

Virtualized table for large bounded datasets. Always provide scroll height and an estimated row height.

```tsx
<VirtualTable
  columns={columns}
  dataSource={rows}
  rowKey="id"
  estimatedRowHeight={44}
  scroll={{ x: 720, y: 280 }}
/>
```

## Wizard

Sequential workflow with steps, step metadata, line/progress indicators, controlled navigation, and `Wizard.Navigation`.

```tsx
<Wizard defaultStep="account">
  <Wizard.Step value="account">
    <Wizard.Title>Account</Wizard.Title>
    Account fields
  </Wizard.Step>
  <Wizard.Step value="review">
    <Wizard.Title>Review</Wizard.Title>
    Review details
  </Wizard.Step>
  <Wizard.Navigation>
    <Wizard.Navigation.Finish>Submit</Wizard.Navigation.Finish>
  </Wizard.Navigation>
</Wizard>
```
