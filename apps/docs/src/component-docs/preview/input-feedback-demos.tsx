import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Combobox,
  Form,
  Input,
  Stack,
  Switch,
  Radio,
  Text,
} from "velune/react";

export function SelectionPreview({ kind }: { kind: "checkbox" | "radio" | "switch" }) {
  const [enabled, setEnabled] = useState(true);
  if (kind === "switch") {
    return (
      <Switch checked={enabled} onValueChange={setEnabled}>
        Notifications
      </Switch>
    );
  }
  if (kind === "radio") {
    return (
      <Radio.Group defaultValue="team" orientation="horizontal">
        <Radio value="personal">Personal</Radio>
        <Radio value="team">Team</Radio>
      </Radio.Group>
    );
  }
  return (
    <Box className="flex flex-wrap gap-gs-5">
      <Checkbox defaultChecked>Design</Checkbox>
      <Checkbox>Engineering</Checkbox>
      <Checkbox indeterminate>Operations</Checkbox>
    </Box>
  );
}

export function FormPreview() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Box className="w-full max-w-md">
      <Form
        initialValues={{ email: "", updates: true }}
        onSubmit={() => setSubmitted(true)}
      >
        <Stack gap="4">
          <Form.Item
            name="email"
            rules={[{ required: true, message: "Email is required" }]}
          >
            <Input type="email" placeholder="you@company.com" fullWidth>
              <Input.Label>Email</Input.Label>
            </Input>
          </Form.Item>
          <Form.Item name="updates">
            <Switch>Product updates: send release notes</Switch>
          </Form.Item>
          <Button type="submit">Create account</Button>
          {submitted ? (
            <Text size="sm" tone="success">
              Account details are ready.
            </Text>
          ) : null}
        </Stack>
      </Form>
    </Box>
  );
}

export function ComboboxPreview({
  controlled = false,
  empty = false,
}: {
  controlled?: boolean;
  empty?: boolean;
}) {
  const [value, setValue] = useState("berlin");

  if (empty) {
    return (
      <Box className="w-full max-w-xs">
        <Combobox fullWidth>
          <Combobox.Label>City</Combobox.Label>
          <Combobox.Empty>No cities available.</Combobox.Empty>
        </Combobox>
      </Box>
    );
  }

  if (controlled) {
    return (
      <Box className="w-full max-w-xs">
        <Combobox value={value} onValueChange={setValue} fullWidth>
          <Combobox.Label>City</Combobox.Label>
          <Combobox.Item value="berlin">Berlin</Combobox.Item>
          <Combobox.Item value="lisbon">Lisbon</Combobox.Item>
          <Combobox.Item value="tokyo">Tokyo</Combobox.Item>
          <Combobox.NoMatches>No matching city.</Combobox.NoMatches>
        </Combobox>
      </Box>
    );
  }

  return (
    <Box className="w-full max-w-xs">
      <Combobox defaultValue="react" fullWidth>
        <Combobox.Label>Framework</Combobox.Label>
        <Combobox.Item value="react">React</Combobox.Item>
        <Combobox.Item value="vue">Vue</Combobox.Item>
        <Combobox.Item value="svelte">Svelte</Combobox.Item>
        <Combobox.Item value="solid">Solid</Combobox.Item>
      </Combobox>
    </Box>
  );
}

export function AlertControlledPreview() {
  const [open, setOpen] = useState(true);
  return (
    <Box className="grid w-full max-w-xl gap-gs-3">
      <Button onClick={() => setOpen(true)}>Show alert</Button>
      {open ? (
        <Alert tone="info" closable open={open} onOpenChange={setOpen}>
          <Alert.Title>Workspace notice</Alert.Title>
          <Alert.Description>
            Scheduled maintenance starts Friday at 22:00 UTC.
          </Alert.Description>
        </Alert>
      ) : null}
    </Box>
  );
}
