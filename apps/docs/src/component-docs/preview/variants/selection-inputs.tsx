import type { ReactNode } from "react";
import { Box, Checkbox, Radio, Select, Slider, Switch } from "velune/react";
import {
  ComboboxPreview,
  people,
  SelectionPreview,
} from "../demos";

export function getSelectionInputVariant(
  component: "checkbox" | "combobox" | "radio" | "select" | "slider" | "switch",
  exampleId: string,
): ReactNode | null {
  const key = `${component}:${exampleId}`;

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
    default:
      return null;
  }
}
