import {
  Box,
  Button,
  DatePicker,
  DateRangePicker,
  DropdownMenu,
  Input,
  Select,
  Slider,
  TextArea,
} from "velune/react";
import type { ComponentEntry } from "../component-data";
import {
  ComboboxPreview,
  FormPreview,
  SelectionPreview,
} from "./demos";

export function getInputsPreview(entry: ComponentEntry): React.ReactNode | null {
  switch (entry.slug) {
    case "combobox":
      return <ComboboxPreview />;
    case "slider":
      return (
        <Box className="w-full max-w-sm">
          <Slider defaultValue={40}>
            <Slider.Label>Volume</Slider.Label>
            <Slider.Output />
          </Slider>
        </Box>
      );
    case "button":
      return (
        <Box className="flex flex-wrap gap-gs-3">
          <Button>Continue</Button>
          <Button variant="secondary">Save draft</Button>
          <Button variant="tertiary">View details</Button>
          <Button variant="ghost">Cancel</Button>
        </Box>
      );
    case "input":
      return (
        <Box className="grid max-w-md gap-gs-4">
          <Input defaultValue="Northstar" fullWidth>
            <Input.Label>Workspace name</Input.Label>
          </Input>
          <Input placeholder="you@company.com" fullWidth>
            <Input.Label>Email</Input.Label>
            <Input.Description>Used for account notifications.</Input.Description>
          </Input>
        </Box>
      );
    case "text-area":
      return (
        <TextArea placeholder="What changed?" fullWidth>
          <TextArea.Label>Release notes</TextArea.Label>
          <TextArea.Description>
            Visible to everyone in this workspace.
          </TextArea.Description>
        </TextArea>
      );
    case "checkbox":
    case "radio":
    case "switch":
      return <SelectionPreview kind={entry.slug} />;
    case "date-picker":
      return (
        <DatePicker defaultValue="2026-07-13">
          <DatePicker.Label>Launch date</DatePicker.Label>
        </DatePicker>
      );
    case "date-range-picker":
      return (
        <DateRangePicker
          defaultValue={{
            start: "2026-07-13",
            end: "2026-07-18",
          }}
        >
          <DateRangePicker.Label>Travel dates</DateRangePicker.Label>
        </DateRangePicker>
      );
    case "dropdown-menu":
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
    case "select":
      return (
        <Select defaultValue="editor">
          <Select.Label>Role</Select.Label>
          <Select.Trigger />
          <Select.Content>
            <Select.Item value="admin">Admin</Select.Item>
            <Select.Item value="editor">Editor</Select.Item>
            <Select.Item value="viewer">Viewer</Select.Item>
          </Select.Content>
        </Select>
      );
    case "form":
      return <FormPreview />;
    default:
      return null;
  }
}
