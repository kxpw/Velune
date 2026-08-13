import { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  Input,
  Pagination,
  Sheet,
  Tabs,
  Text,
  Wizard,
} from "velune/react";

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
