import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Combobox,
  Sheet,
  Form,
  Input,
  Dialog,
  Pagination,
  Radio,
  Stack,
  Switch,
  Table,
  Tabs,
  Text,
  Wizard,
  type FormSchema,
} from "velune/react";

export const people = [
  { id: "1", name: "Ada Lovelace", role: "Admin", status: "Active" },
  { id: "2", name: "Grace Hopper", role: "Editor", status: "Active" },
  { id: "3", name: "Alan Turing", role: "Viewer", status: "Invited" },
];

export const largePeople = Array.from({ length: 120 }, (_, index) => ({
  id: String(index + 1),
  name: `Member ${index + 1}`,
  role: index % 3 === 0 ? "Admin" : index % 3 === 1 ? "Editor" : "Viewer",
  status: index % 5 === 0 ? "Invited" : "Active",
}));

export function TablePreview({ selectable = false }: { selectable?: boolean } = {}) {
  return (
    <Table
      columns={[
        { key: "name", title: "Name", dataIndex: "name", sortable: true },
        { key: "role", title: "Role", dataIndex: "role" },
      ]}
      dataSource={people}
      rowKey="id"
      selectable={selectable}
    >
      <Table.Caption>
        {selectable ? "Selectable workspace members" : "Workspace members"}
      </Table.Caption>
    </Table>
  );
}

export function TabsPreview() {
  return (
    <Tabs defaultValue="preview" variant="underline">
      <Tabs.List>
        <Tabs.Trigger value="preview">Preview</Tabs.Trigger>
        <Tabs.Trigger value="usage">Usage</Tabs.Trigger>
        <Tabs.Trigger value="api">API</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="preview">
        <Text size="sm">A focused view for the current task.</Text>
      </Tabs.Content>
      <Tabs.Content value="usage">
        <Text size="sm">Composition guidance and examples.</Text>
      </Tabs.Content>
      <Tabs.Content value="api">
        <Text size="sm">Properties and type signatures.</Text>
      </Tabs.Content>
    </Tabs>
  );
}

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

export function DialogPreview({
  kind,
  placement = "right",
  size = "md",
  title,
  showBody = true,
}: {
  kind: "dialog" | "sheet";
  placement?: "left" | "right" | "top" | "bottom";
  size?: "sm" | "md" | "lg" | "fullscreen";
  title?: string;
  showBody?: boolean;
}) {
  const [open, setOpen] = useState(false);

  if (kind === "sheet") {
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open sheet</Button>
        <Sheet open={open} onOpenChange={setOpen} placement={placement}>
          <Sheet.Content>
            <Sheet.Header>
              <Sheet.Title>{title ?? "Filters"}</Sheet.Title>
            </Sheet.Header>
            {showBody ? <Sheet.Body>Filter options</Sheet.Body> : null}
          </Sheet.Content>
        </Sheet>
      </>
    );
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open dialog</Button>
      <Dialog open={open} onOpenChange={setOpen} size={size}>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>{title ?? "Rename project"}</Dialog.Title>
            <Dialog.Description>
              {size === "lg"
                ? "Manage the details your team sees across this workspace."
                : "Choose a clear name that your team will recognize."}
            </Dialog.Description>
          </Dialog.Header>
          {showBody ? (
            <Dialog.Body>
              <Input defaultValue="Northstar" fullWidth>
                <Input.Label>Project name</Input.Label>
              </Input>
            </Dialog.Body>
          ) : null}
          <Dialog.Footer>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Save changes</Button>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog>
    </>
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

export function WizardPreview() {
  const [complete, setComplete] = useState(false);

  return (
    <Box className="w-full max-w-xl">
      <Wizard defaultStep="account" onComplete={() => setComplete(true)}>
        <Wizard.Step value="account">
          <Wizard.Title>Account</Wizard.Title>
          <Wizard.Description>Identity</Wizard.Description>
          <Input placeholder="you@company.com" fullWidth>
            <Input.Label>Email</Input.Label>
          </Input>
        </Wizard.Step>
        <Wizard.Step value="workspace">
          <Wizard.Title>Workspace</Wizard.Title>
          <Wizard.Description>Setup</Wizard.Description>
          <Input defaultValue="Northstar" fullWidth>
            <Input.Label>Workspace name</Input.Label>
          </Input>
        </Wizard.Step>
        <Wizard.Step value="review">
          <Wizard.Title>Review</Wizard.Title>
          <Wizard.Description>Confirm</Wizard.Description>
          <Text size="sm">Review the details before completing setup.</Text>
        </Wizard.Step>
        <Wizard.Navigation />
      </Wizard>
      {complete ? (
        <Text size="sm" tone="success" className="mt-gs-4">
          Setup complete.
        </Text>
      ) : null}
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

export function PaginationHideOnSinglePagePreview() {
  const [page, setPage] = useState(1);
  return (
    <Box className="grid w-full gap-gs-4">
      <Pagination hideOnSinglePage total={8} pageSize={10} />
      <Pagination
        hideOnSinglePage
        page={page}
        total={80}
        pageSize={10}
        onValueChange={setPage}
      />
    </Box>
  );
}

export const emailSchema = {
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
} satisfies FormSchema;
