import type { ReactNode } from "react";
import {
  Box,
  Button,
  DatePicker,
  DateRangePicker,
  DropdownMenu,
  Form,
  Input,
} from "velune/react";
import { emailSchema } from "../demos";

export function getCompositeInputVariant(
  component: "date-picker" | "date-range-picker" | "dropdown-menu" | "form",
  exampleId: string,
): ReactNode | null {
  const key = `${component}:${exampleId}`;

  switch (key) {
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
            defaultValue={{ start: "2026-07-13", end: "2026-07-18" }}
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
            defaultValue={{ start: "2026-07-12", end: "2026-07-18" }}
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
            defaultValue={{ start: "2026-07-13", end: "2026-07-18" }}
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
    default:
      return null;
  }
}
