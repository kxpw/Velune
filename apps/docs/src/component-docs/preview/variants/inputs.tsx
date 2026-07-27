import { type ReactNode } from "react";
import { ArrowRight, Check } from "lucide-react";
import {
  Box,
  Button,
  buttonClasses,
  Checkbox,
  DatePicker,
  DateRangePicker,
  DropdownMenu,
  Form,
  Input,
  Radio,
  Select,
  Slider,
  Switch,
  TextArea,
} from "velune/react";
import type { ComponentEntry } from "../../component-data";
import {
  people,
  SelectionPreview,
  ComboboxPreview,
  emailSchema,
} from "../demos";

export function InputsExampleVariants({
  entry,
  exampleId,
}: {
  entry: ComponentEntry;
  exampleId: string;
}): ReactNode | null {
  const key = `${entry.slug}:${exampleId}`;

  switch (key) {
    case "combobox:basic":
      return <ComboboxPreview />;
    case "combobox:controlled":
      return <ComboboxPreview controlled />;
    case "combobox:empty":
      return <ComboboxPreview empty />;
    case "slider:basic":
      return (
        <Box className="w-full max-w-sm">
          <Slider defaultValue={40}>
            <Slider.Label>Volume</Slider.Label>
            <Slider.Output />
          </Slider>
        </Box>
      );
    case "slider:range":
      return (
        <Box className="w-full max-w-sm">
          <Slider defaultValue={[20, 80]}>
            <Slider.Label>Price range</Slider.Label>
            <Slider.Output />
          </Slider>
        </Box>
      );
    case "slider:format":
      return (
        <Box className="w-full max-w-sm">
          <Slider
            defaultValue={0.5}
            min={0}
            max={1}
            step={0.01}
            formatOptions={{ style: "percent" }}
          >
            <Slider.Label>Opacity</Slider.Label>
            <Slider.Output />
          </Slider>
        </Box>
      );
    case "button:variants":
      return (
        <Box className="flex flex-wrap items-center gap-gs-3">
          <Button>Continue</Button>
          <Button variant="secondary">Save draft</Button>
          <Button variant="ghost">Cancel</Button>
          <Button variant="text">Learn more</Button>
          <Button tone="danger">Delete</Button>
        </Box>
      );
    case "button:sizes":
      return (
        <Box className="flex flex-wrap items-center gap-gs-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </Box>
      );
    case "button:states":
      return (
        <Box className="flex flex-wrap gap-gs-3">
          <Button loading>Saving</Button>
          <Button disabled>Unavailable</Button>
        </Box>
      );
    case "button:content":
      return (
        <Box className="flex flex-wrap items-center gap-gs-3">
          <Button>
            <Button.Leading>
              <Check size={16} />
            </Button.Leading>
            Confirm
          </Button>
          <Button variant="secondary">
            Continue
            <Button.Trailing>
              <ArrowRight size={16} />
            </Button.Trailing>
          </Button>
        </Box>
      );
    case "button:as-child":
      return (
        <Box className="flex flex-wrap items-center gap-gs-3">
          <Button asChild variant="secondary">
            <a href="#docs">Read the docs</a>
          </Button>
        </Box>
      );
    case "button:button-classes":
      return (
        <Box className="flex flex-wrap items-center gap-gs-3">
          <a href="#docs" className={buttonClasses({ variant: "secondary" })}>
            Read the docs
          </a>
        </Box>
      );
    case "checkbox:group":
      return (
        <Checkbox.Group defaultValue={[]}>
          <Checkbox.Group.Label>Notifications</Checkbox.Group.Label>
          <Checkbox.Group.Description>
            Choose how we reach you about workspace activity.
          </Checkbox.Group.Description>
          <Checkbox value="email">Email</Checkbox>
          <Checkbox value="push">Push</Checkbox>
          <Checkbox.Group.ErrorMessage>
            Select at least one channel.
          </Checkbox.Group.ErrorMessage>
        </Checkbox.Group>
      );
    case "checkbox:states":
      return <SelectionPreview kind="checkbox" />;
    case "date-picker:basic":
      return (
        <DatePicker defaultValue="2026-07-13">
          <DatePicker.Label>Launch date</DatePicker.Label>
        </DatePicker>
      );
    case "date-picker:constraints":
      return (
        <DatePicker min="2026-07-01" max="2026-07-31">
          <DatePicker.Label>Review date</DatePicker.Label>
        </DatePicker>
      );
    case "date-picker:states":
      return (
        <Box className="grid w-full max-w-md gap-gs-4 sm:grid-cols-2">
          <DatePicker required>
            <DatePicker.Label>Required date</DatePicker.Label>
          </DatePicker>
          <DatePicker defaultValue="2026-07-13" disabled>
            <DatePicker.Label>Unavailable</DatePicker.Label>
          </DatePicker>
        </Box>
      );
    case "date-range-picker:basic":
      return (
        <Box className="w-full max-w-2xl">
          <DateRangePicker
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
          </DateRangePicker>
        </Box>
      );
    case "date-range-picker:constraints":
      return (
        <Box className="w-full max-w-2xl">
          <DateRangePicker
            min="2026-07-10"
            max="2026-07-25"
            defaultValue={{
              start: "2026-07-12",
              end: "2026-07-18",
            }}
          >
            <DateRangePicker.Label>Reservation</DateRangePicker.Label>
          </DateRangePicker>
        </Box>
      );
    case "date-range-picker:states":
      return (
        <Box className="grid w-full max-w-2xl gap-gs-4">
          <DateRangePicker required invalid>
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
          </DateRangePicker>
        </Box>
      );
    case "dropdown-menu:basic":
      return (
        <DropdownMenu>
          <DropdownMenu.Trigger>
            <Button variant="secondary">Project actions</Button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content aria-label="Project actions">
            <DropdownMenu.Item value="edit">Edit project</DropdownMenu.Item>
            <DropdownMenu.Item value="duplicate">Duplicate</DropdownMenu.Item>
            <DropdownMenu.Separator />
            <DropdownMenu.Item value="delete" tone="danger">
              Delete project
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu>
      );
    case "dropdown-menu:sections":
      return (
        <DropdownMenu>
          <DropdownMenu.Trigger>
            <Button variant="secondary">Account</Button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content aria-label="Account menu">
            <DropdownMenu.Section>
              <DropdownMenu.SectionTitle>Workspace</DropdownMenu.SectionTitle>
              <DropdownMenu.Item value="profile">
                Profile
                <DropdownMenu.Item.Description>
                  Manage your public identity
                </DropdownMenu.Item.Description>
                <DropdownMenu.Item.Trailing>⌘P</DropdownMenu.Item.Trailing>
              </DropdownMenu.Item>
            </DropdownMenu.Section>
            <DropdownMenu.Separator />
            <DropdownMenu.Item value="sign-out">Sign out</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu>
      );
    case "dropdown-menu:selection":
      return (
        <DropdownMenu>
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
        </DropdownMenu>
      );
    case "form:nested":
      return (
        <Box className="w-full max-w-md">
          <Form
            initialValues={{ profile: { name: "" } }}
            onSubmit={() => undefined}
          >
            <Form.Item name="profile.name">
              <Input fullWidth>
                <Input.Label>Display name</Input.Label>
              </Input>
            </Form.Item>
          </Form>
        </Box>
      );
    case "form:validation":
      return (
        <Box className="w-full max-w-md">
          <Form initialValues={{ email: "" }} onSubmit={() => undefined}>
            <Form.Item
              name="email"
              rules={[{ required: true, message: "Email is required" }]}
            >
              <Input type="email" fullWidth>
                <Input.Label>Email</Input.Label>
              </Input>
            </Form.Item>
            <Button type="submit" fullWidth>
              Continue
            </Button>
          </Form>
        </Box>
      );
    case "form:schema":
      return (
        <Box className="w-full max-w-md">
          <Form
            schema={emailSchema}
            initialValues={{ email: "" }}
            onSubmit={() => undefined}
          >
            <Form.Item name="email">
              <Input type="email" fullWidth>
                <Input.Label>Email</Input.Label>
                <Input.Description>
                  Validated by a Standard Schema.
                </Input.Description>
              </Input>
            </Form.Item>
            <Button type="submit" fullWidth>
              Continue
            </Button>
          </Form>
        </Box>
      );
    case "input:affixes":
      return (
        <Input defaultValue="velune">
          <Input.Label>Domain</Input.Label>
          <Input.Prefix>https://</Input.Prefix>
          <Input.Suffix>.com</Input.Suffix>
        </Input>
      );
    case "input:labels":
      return (
        <Input placeholder="you@company.com">
          <Input.Label>Email</Input.Label>
          <Input.Description>Used for account notifications.</Input.Description>
        </Input>
      );
    case "input:states":
      return (
        <Box className="grid w-full max-w-md gap-gs-4">
          <Input invalid>
            <Input.Label>Email</Input.Label>
            <Input.ErrorMessage>Enter a valid email</Input.ErrorMessage>
          </Input>
          <Input disabled defaultValue="Northstar">
            <Input.Label>Read-only workspace</Input.Label>
          </Input>
        </Box>
      );
    case "input:clearable":
      return (
        <Input defaultValue="Velune" clearable>
          <Input.Label>Workspace</Input.Label>
        </Input>
      );
    case "input:sizes":
      return (
        <Box className="grid w-full max-w-md gap-gs-4">
          <Input size="sm" placeholder="Small">
            <Input.Label>Small</Input.Label>
          </Input>
          <Input size="md" placeholder="Medium">
            <Input.Label>Medium</Input.Label>
          </Input>
          <Input size="lg" placeholder="Large">
            <Input.Label>Large</Input.Label>
          </Input>
        </Box>
      );
    case "radio:states":
      return (
        <Box className="grid gap-gs-3">
          <Radio defaultChecked>Selected</Radio>
          <Radio disabled>Unavailable</Radio>
        </Box>
      );
    case "radio:group":
      return <SelectionPreview kind="radio" />;
    case "select:searchable":
      return (
        <Box className="w-full max-w-xs">
          <Select searchable fullWidth>
            <Select.Label>Member</Select.Label>
            <Select.Trigger placeholder="Choose a member" />
            <Select.Content>
              {people.map((person) => (
                <Select.Item key={person.id} value={person.id}>
                  {person.name}
                </Select.Item>
              ))}
            </Select.Content>
          </Select>
        </Box>
      );
    case "select:options":
      return (
        <Select>
          <Select.Label>Role</Select.Label>
          <Select.Trigger placeholder="Choose a role" />
          <Select.Content>
            <Select.Item value="admin">Admin</Select.Item>
            <Select.Item value="editor">Editor</Select.Item>
          </Select.Content>
        </Select>
      );
    case "select:empty":
      return (
        <Select>
          <Select.Label>Assignee</Select.Label>
          <Select.Trigger placeholder="Choose an assignee" />
          <Select.Empty>No assignees yet.</Select.Empty>
          <Select.Content />
        </Select>
      );
    case "select:no-matches":
      return (
        <Box className="w-full max-w-xs">
          <Select searchable fullWidth>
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
          </Select>
        </Box>
      );
    case "switch:states":
      return (
        <Box className="grid gap-gs-4">
          <Switch size="sm" defaultChecked>
            Compact
          </Switch>
          <Switch size="lg" defaultChecked>
            Large
          </Switch>
          <Switch loading>Saving preference</Switch>
          <Switch disabled>Unavailable</Switch>
          <Switch defaultChecked>
            Email digests
            <Switch.Description>
              Morning summary of workspace activity.
            </Switch.Description>
          </Switch>
        </Box>
      );
    case "switch:controlled":
      return <SelectionPreview kind="switch" />;
    case "text-area:basic":
      return (
        <TextArea placeholder="What changed?">
          <TextArea.Label>Release notes</TextArea.Label>
        </TextArea>
      );
    case "text-area:count":
      return (
        <TextArea maxLength={160} showCount>
          <TextArea.Label>Summary</TextArea.Label>
        </TextArea>
      );
    case "text-area:resize":
      return (
        <Box className="grid w-full max-w-md gap-gs-4">
          <TextArea resize="both" defaultValue="Stretch in either direction.">
            <TextArea.Label>Freeform notes</TextArea.Label>
          </TextArea>
          <TextArea resize="none" defaultValue="Height stays fixed.">
            <TextArea.Label>Fixed height</TextArea.Label>
          </TextArea>
        </Box>
      );
    default:
      return null;
  }
}
