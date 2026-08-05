import type { ExampleSpec } from "./types";

export const inputsExampleSpecs: Record<string, ExampleSpec[]> = {
  button: [
    {
      id: "variants",
      title: "Variants",
      description: "Match action emphasis to its meaning in the workflow.",
      body: `<Button>Continue</Button>
<Button variant="secondary">Save draft</Button>
<Button variant="tertiary">View details</Button>
<Button variant="ghost">Cancel</Button>
<Button variant="text">Learn more</Button>
<Button tone="danger">Delete</Button>`,
    },
    {
      id: "sizes",
      title: "Sizes",
      description:
        "Use compact controls in dense surfaces and larger controls for primary flows.",
      body: `<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>`,
    },
    {
      id: "content",
      title: "Composed content",
      description: "Place icons explicitly before or after the command label.",
      body: `<Button>
  <Button.Leading><Check size={16} /></Button.Leading>
  Confirm
</Button>
<Button variant="secondary">
  Continue
  <Button.Trailing><ArrowRight size={16} /></Button.Trailing>
</Button>`,
      externalImports: `import { ArrowRight, Check } from "lucide-react";`,
    },
    {
      id: "states",
      title: "States",
      description:
        "Keep loading and disabled behavior visible and predictable.",
      body: `<Button loading>Saving</Button>
<Button disabled>Unavailable</Button>`,
    },
    {
      id: "as-child",
      title: "Render as child",
      description:
        "Use asChild to style an existing element, such as a router link, as a button.",
      body: `<Button asChild variant="secondary">
  <a href="#docs">Read the docs</a>
</Button>`,
    },
    {
      id: "button-classes",
      title: "Style recipe",
      description:
        "Apply button appearance to a non-Button element with buttonClasses().",
      body: `<a href="#docs" className={buttonClasses({ variant: "secondary" })}>
  Read the docs
</a>`,
      imports: ["buttonClasses"],
    },
  ],
  checkbox: [
    {
      id: "states",
      title: "Selection states",
      description: "Display checked, unchecked, and indeterminate values.",
      body: `<Checkbox defaultChecked>Design</Checkbox>
<Checkbox>Engineering</Checkbox>
<Checkbox indeterminate>Operations</Checkbox>`,
    },
    {
      id: "group",
      title: "Checkbox group",
      description:
        "Label the group, add supporting text, and surface a shared error.",
      body: `<Checkbox.Group defaultValue={[]}>
  <Checkbox.Group.Label>Notifications</Checkbox.Group.Label>
  <Checkbox.Group.Description>
    Choose how we reach you about workspace activity.
  </Checkbox.Group.Description>
  <Checkbox value="email">Email</Checkbox>
  <Checkbox value="push">Push</Checkbox>
  <Checkbox.Group.ErrorMessage>
    Select at least one channel.
  </Checkbox.Group.ErrorMessage>
</Checkbox.Group>`,
    },
  ],
  "date-picker": [
    {
      id: "basic",
      title: "Basic date picker",
      description:
        "Choose a date with keyboard navigation and locale formatting.",
      body: `<DatePicker defaultValue="2026-07-13">
  <DatePicker.Label>Launch date</DatePicker.Label>
</DatePicker>`,
    },
    {
      id: "constraints",
      title: "Date constraints",
      description: "Limit selection to an allowed scheduling window.",
      body: `<DatePicker min="2026-07-01" max="2026-07-31">
  <DatePicker.Label>Review date</DatePicker.Label>
</DatePicker>`,
    },
    {
      id: "states",
      title: "Field states",
      description:
        "Present required, disabled, and invalid date fields consistently.",
      body: `<DatePicker required>
  <DatePicker.Label>Required date</DatePicker.Label>
</DatePicker>
<DatePicker disabled>
  <DatePicker.Label>Unavailable</DatePicker.Label>
</DatePicker>`,
    },
  ],
  "date-range-picker": [
    {
      id: "basic",
      title: "Basic date range",
      description:
        "Edit either date directly or choose a continuous range from the shared calendar.",
      body: `<DateRangePicker
  defaultValue={{
    start: "2026-07-13",
    end: "2026-07-18",
  }}
  clearable
>
  <DateRangePicker.Label>Travel dates</DateRangePicker.Label>
  <DateRangePicker.Description>
    Select the first and last day of your trip.
  </DateRangePicker.Description>
</DateRangePicker>`,
    },
    {
      id: "constraints",
      title: "Booking window",
      description:
        "Restrict both dates to a valid window while preserving range ordering.",
      body: `<DateRangePicker
  min="2026-07-10"
  max="2026-07-25"
  defaultValue={{
    start: "2026-07-12",
    end: "2026-07-18",
  }}
>
  <DateRangePicker.Label>Reservation</DateRangePicker.Label>
</DateRangePicker>`,
    },
    {
      id: "states",
      title: "Field states",
      description:
        "Communicate required, invalid, read-only, and disabled ranges consistently.",
      body: `<DateRangePicker required invalid>
  <DateRangePicker.Label>Billing period</DateRangePicker.Label>
  <DateRangePicker.ErrorMessage>
    Choose a complete billing period.
  </DateRangePicker.ErrorMessage>
</DateRangePicker>
<DateRangePicker
  defaultValue={{
    start: "2026-07-13",
    end: "2026-07-18",
  }}
  readOnly
>
  <DateRangePicker.Label>Approved period</DateRangePicker.Label>
</DateRangePicker>`,
    },
  ],
  "dropdown-menu": [
    {
      id: "basic",
      title: "Action menu",
      description:
        "Open a compact command menu from any Velune button or custom trigger.",
      body: `<DropdownMenu>
  <DropdownMenu.Trigger>
    <Button variant="secondary">Project actions</Button>
  </DropdownMenu.Trigger>
  <DropdownMenu.Content aria-label="Project actions">
    <DropdownMenu.Item value="edit">Edit project</DropdownMenu.Item>
    <DropdownMenu.Item value="duplicate">Duplicate</DropdownMenu.Item>
    <DropdownMenu.Separator />
    <DropdownMenu.Item value="delete" tone="danger">Delete project</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu>`,
      imports: ["Button"],
    },
    {
      id: "sections",
      title: "Sections and metadata",
      description:
        "Group related commands and add supporting descriptions or shortcuts.",
      body: `<DropdownMenu>
  <DropdownMenu.Trigger>
    <Button variant="secondary">Account</Button>
  </DropdownMenu.Trigger>
  <DropdownMenu.Content aria-label="Account menu">
    <DropdownMenu.Section>
      <DropdownMenu.SectionTitle>Workspace</DropdownMenu.SectionTitle>
      <DropdownMenu.Item value="profile">
        Profile
        <DropdownMenu.Item.Description>Manage your public identity</DropdownMenu.Item.Description>
        <DropdownMenu.Item.Trailing>⌘P</DropdownMenu.Item.Trailing>
      </DropdownMenu.Item>
    </DropdownMenu.Section>
    <DropdownMenu.Separator />
    <DropdownMenu.Item value="sign-out">Sign out</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu>`,
      imports: ["Button"],
    },
    {
      id: "selection",
      title: "Multiple selection",
      description:
        "Keep the menu open while people toggle several independent options.",
      body: `<DropdownMenu>
  <DropdownMenu.Trigger>
    <Button variant="secondary">Visible columns</Button>
  </DropdownMenu.Trigger>
  <DropdownMenu.Content
    aria-label="Visible columns"
    selectionMode="multiple"
    defaultSelectedKeys={["name", "status"]}
  >
    <DropdownMenu.Item value="name">Name</DropdownMenu.Item>
    <DropdownMenu.Item value="owner">Owner</DropdownMenu.Item>
    <DropdownMenu.Item value="status">Status</DropdownMenu.Item>
    <DropdownMenu.Item value="updated">Last updated</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu>`,
      imports: ["Button"],
    },
  ],
  form: [
    {
      id: "validation",
      title: "Validation",
      description:
        "Keep field rules, values, and messages in one declarative form.",
      body: `<Form initialValues={{ email: "" }} onSubmit={save}>
  <Form.Item
    name="email"
    rules={[{ required: true, message: "Email is required" }]}
  >
    <Input type="email" fullWidth>
      <Input.Label>Email</Input.Label>
    </Input>
  </Form.Item>
  <Button type="submit" fullWidth>Continue</Button>
</Form>`,
      imports: ["Button", "Input"],
      setup: `const save = (values: Record<string, unknown>) => {
  console.log("Submitted values", values);
};`,
    },
    {
      id: "nested",
      title: "Nested values",
      description: "Bind compound value paths without manual state plumbing.",
      body: `<Form initialValues={{ profile: { name: "" } }} onSubmit={save}>
  <Form.Item name="profile.name">
    <Input fullWidth>
      <Input.Label>Display name</Input.Label>
    </Input>
  </Form.Item>
</Form>`,
      imports: ["Input"],
      setup: `const save = (values: Record<string, unknown>) => {
  console.log("Submitted values", values);
};`,
    },
    {
      id: "schema",
      title: "Standard Schema",
      description:
        "Validate the whole values object with any Standard Schema library.",
      body: `<Form
  schema={emailSchema}
  initialValues={{ email: "" }}
  onSubmit={save}
>
  <Form.Item name="email">
    <Input type="email" fullWidth>
      <Input.Label>Email</Input.Label>
      <Input.Description>Validated by a Standard Schema.</Input.Description>
    </Input>
  </Form.Item>
  <Button type="submit" fullWidth>Continue</Button>
</Form>`,
      imports: ["Button", "Input"],
      setup: `const emailSchema = {
  "~standard": {
    version: 1 as const,
    vendor: "example",
    validate(value: unknown) {
      const values = value as { email?: string };
      if (!values.email?.includes("@")) {
        return {
          issues: [{ message: "Enter a valid email", path: ["email"] }],
        };
      }
      return { value: values };
    },
  },
};
const save = (values: Record<string, unknown>) => {
  console.log("Submitted values", values);
};`,
    },
  ],
  input: [
    {
      id: "labels",
      title: "Labels and description",
      description: "Give every field a clear name and supporting context.",
      body: `<Input placeholder="you@company.com">
  <Input.Label>Email</Input.Label>
  <Input.Description>Used for account notifications.</Input.Description>
</Input>`,
    },
    {
      id: "affixes",
      title: "Affixes",
      description: "Add contextual content without rebuilding the input shell.",
      body: `<Input defaultValue="velune">
  <Input.Label>Domain</Input.Label>
  <Input.Prefix>https://</Input.Prefix>
  <Input.Suffix>.com</Input.Suffix>
</Input>`,
    },
    {
      id: "states",
      title: "Validation states",
      description:
        "Expose invalid and disabled states with accessible semantics.",
      body: `<Input invalid>
  <Input.Label>Email</Input.Label>
  <Input.ErrorMessage>Enter a valid email</Input.ErrorMessage>
</Input>
<Input disabled defaultValue="Northstar">
  <Input.Label>Read-only workspace</Input.Label>
</Input>`,
    },
    {
      id: "clearable",
      title: "Clearable",
      description: "Let users reset the field without selecting the text.",
      body: `<Input defaultValue="Velune" clearable>
  <Input.Label>Workspace</Input.Label>
</Input>`,
    },
    {
      id: "sizes",
      title: "Sizes",
      description: "Match field density to the surrounding layout.",
      body: `<Input size="sm" placeholder="Small">
  <Input.Label>Small</Input.Label>
</Input>
<Input size="md" placeholder="Medium">
  <Input.Label>Medium</Input.Label>
</Input>
<Input size="lg" placeholder="Large">
  <Input.Label>Large</Input.Label>
</Input>`,
    },
  ],
  radio: [
    {
      id: "group",
      title: "Radio group",
      description: "Choose exactly one option from a related set.",
      body: `<Radio.Group defaultValue="team" orientation="horizontal">
  <Radio value="personal">Personal</Radio>
  <Radio value="team">Team</Radio>
</Radio.Group>`,
    },
    {
      id: "states",
      title: "States",
      description:
        "Present selected and disabled options without custom behavior.",
      body: `<Radio defaultChecked>Selected</Radio>
<Radio disabled>Unavailable</Radio>`,
    },
  ],
  select: [
    {
      id: "options",
      title: "Options",
      description: "Choose one value from a concise list.",
      body: `<Select>
  <Select.Label>Role</Select.Label>
  <Select.Trigger placeholder="Choose a role" />
  <Select.Content>
    <Select.Item value="admin">Admin</Select.Item>
    <Select.Item value="editor">Editor</Select.Item>
  </Select.Content>
</Select>`,
    },
    {
      id: "searchable",
      title: "Searchable select",
      description:
        "Filter larger option sets from the same keyboard-friendly control.",
      body: `<Select searchable fullWidth>
  <Select.Label>Member</Select.Label>
  <Select.Trigger placeholder="Choose a member" />
  <Select.Content>
    {people.map((person) => (
      <Select.Item key={person.id} value={person.id}>
        {person.name}
      </Select.Item>
    ))}
  </Select.Content>
</Select>`,
      setup: `const people = [
  { id: "ada", name: "Ada Lovelace" },
  { id: "grace", name: "Grace Hopper" },
  { id: "alan", name: "Alan Turing" },
];`,
    },
    {
      id: "empty",
      title: "Empty options",
      description: "Explain when the option list has nothing to choose from.",
      body: `<Select>
  <Select.Label>Assignee</Select.Label>
  <Select.Trigger placeholder="Choose an assignee" />
  <Select.Empty>No assignees yet.</Select.Empty>
  <Select.Content />
</Select>`,
    },
    {
      id: "no-matches",
      title: "No search matches",
      description: "Distinguish a fruitless filter from an empty option list.",
      body: `<Select searchable fullWidth>
  <Select.Label>Member</Select.Label>
  <Select.Trigger placeholder="Choose a member" />
  <Select.NoMatches>No matching member.</Select.NoMatches>
  <Select.Content>
    {people.map((person) => (
      <Select.Item key={person.id} value={person.id}>
        {person.name}
      </Select.Item>
    ))}
  </Select.Content>
</Select>`,
      setup: `const people = [
  { id: "ada", name: "Ada Lovelace" },
  { id: "grace", name: "Grace Hopper" },
  { id: "alan", name: "Alan Turing" },
];`,
    },
  ],
  switch: [
    {
      id: "controlled",
      title: "Immediate setting",
      description: "Apply a binary setting as soon as the control changes.",
      body: `<Switch checked={enabled} onValueChange={setEnabled}>
  Notifications
</Switch>`,
      reactImports: ["useState"],
      setup: `const [enabled, setEnabled] = useState(true);`,
    },
    {
      id: "states",
      title: "Sizes and states",
      description:
        "Fit compact or large surfaces and communicate loading or unavailable settings.",
      body: `<Switch size="sm" defaultChecked>Compact</Switch>
<Switch size="lg" defaultChecked>Large</Switch>
<Switch loading>Saving preference</Switch>
<Switch disabled>Unavailable</Switch>
<Switch defaultChecked>
  Email digests
  <Switch.Description>
    Morning summary of workspace activity.
  </Switch.Description>
</Switch>`,
    },
  ],
  "text-area": [
    {
      id: "basic",
      title: "Long-form input",
      description: "Collect longer content with clear label and guidance.",
      body: `<TextArea placeholder="What changed?">
  <TextArea.Label>Release notes</TextArea.Label>
</TextArea>`,
    },
    {
      id: "count",
      title: "Character count",
      description: "Make length constraints visible while the user writes.",
      body: `<TextArea maxLength={160} showCount>
  <TextArea.Label>Summary</TextArea.Label>
</TextArea>`,
    },
    {
      id: "resize",
      title: "Resize handle",
      description: "Control whether users can resize the field manually.",
      body: `<TextArea resize="both" defaultValue="Stretch in either direction.">
  <TextArea.Label>Freeform notes</TextArea.Label>
</TextArea>
<TextArea resize="none" defaultValue="Height stays fixed.">
  <TextArea.Label>Fixed height</TextArea.Label>
</TextArea>`,
    },
  ],
  combobox: [
    {
      id: "basic",
      title: "Searchable selection",
      description: "Type to filter options, then pick a suggestion.",
      body: `<Combobox defaultValue="react" aria-label="Framework">
  <Combobox.Label>Framework</Combobox.Label>
  <Combobox.Item value="react">React</Combobox.Item>
  <Combobox.Item value="vue">Vue</Combobox.Item>
  <Combobox.Item value="svelte">Svelte</Combobox.Item>
  <Combobox.Item value="solid">Solid</Combobox.Item>
</Combobox>`,
    },
    {
      id: "controlled",
      title: "Controlled value",
      description: "Own the selected key in application state.",
      body: `<Combobox value={value} onValueChange={setValue} aria-label="City">
  <Combobox.Label>City</Combobox.Label>
  <Combobox.Item value="berlin">Berlin</Combobox.Item>
  <Combobox.Item value="lisbon">Lisbon</Combobox.Item>
  <Combobox.Item value="tokyo">Tokyo</Combobox.Item>
  <Combobox.NoMatches>No matching city.</Combobox.NoMatches>
</Combobox>`,
      reactImports: ["useState"],
      setup: `const [value, setValue] = useState("berlin");`,
    },
    {
      id: "empty",
      title: "Empty options",
      description: "Explain when there are no options available at all.",
      body: `<Combobox aria-label="City">
  <Combobox.Label>City</Combobox.Label>
  <Combobox.Empty>No cities available.</Combobox.Empty>
</Combobox>`,
    },
  ],
  slider: [
    {
      id: "basic",
      title: "Single value",
      description: "Label and live output pair with the slider track.",
      body: `<Slider defaultValue={40}>
  <Slider.Label>Volume</Slider.Label>
  <Slider.Output />
</Slider>`,
    },
    {
      id: "range",
      title: "Range selection",
      description: "Pass an array to render one thumb per value.",
      body: `<Slider defaultValue={[20, 80]}>
  <Slider.Label>Price range</Slider.Label>
  <Slider.Output />
</Slider>`,
    },
    {
      id: "format",
      title: "Formatted output",
      description: "Format values with Intl.NumberFormat options.",
      body: `<Slider
  defaultValue={0.5}
  min={0}
  max={1}
  step={0.01}
  formatOptions={{ style: "percent" }}
>
  <Slider.Label>Opacity</Slider.Label>
  <Slider.Output />
</Slider>`,
    },
  ],
};
