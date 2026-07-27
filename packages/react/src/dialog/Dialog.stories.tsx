import type { CSSProperties } from "react";
import { useRef, useState } from "react";
import { Button } from "../button";
import { Checkbox } from "../checkbox";
import { Input } from "../input";
import { Select } from "../select";
import { Text } from "../text";
import { Dialog } from "./Dialog";

const meta = {
  title: "React/Dialog",
  component: Dialog,
  parameters: { layout: "padded" },
};

export default meta;

const frame: CSSProperties = {
  padding: "var(--space-6)",
};

export const Default = {
  render: function DefaultStory() {
    const [open, setOpen] = useState(false);
    return (
      <div style={frame}>
        <Button onClick={() => setOpen(true)}>Open modal</Button>
        <Dialog open={open} onOpenChange={setOpen}>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Rename project</Dialog.Title>
              <Dialog.Description>
                This updates the name for everyone with access.
              </Dialog.Description>
            </Dialog.Header>
            <Dialog.Body>
              <Text size="sm">
                Choose a clear name. You can change it again later from project
                settings.
              </Text>
            </Dialog.Body>
            <Dialog.Footer>
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setOpen(false)}>Save</Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog>
      </div>
    );
  },
};

export const Sizes = {
  render: function SizesStory() {
    const [size, setSize] = useState<"sm" | "md" | "lg" | "fullscreen" | null>(
      null,
    );
    return (
      <div style={{ ...frame, display: "flex", gap: "var(--space-3)" }}>
        {(["sm", "md", "lg", "fullscreen"] as const).map((item) => (
          <Button key={item} variant="secondary" onClick={() => setSize(item)}>
            {item}
          </Button>
        ))}
        <Dialog
          open={size != null}
          onOpenChange={(next) => !next && setSize(null)}
          size={size ?? "md"}
        >
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>{`Size: ${size}`}</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <Text size="sm">Content area for the {size} modal.</Text>
            </Dialog.Body>
            <Dialog.Footer>
              <Button onClick={() => setSize(null)}>Close</Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog>
      </div>
    );
  },
};

export const FocusBoundary = {
  render: function FocusBoundaryStory() {
    const [open, setOpen] = useState(true);
    return (
      <div style={frame}>
        <Button variant="secondary" onClick={() => setOpen(true)}>
          Outside action
        </Button>
        <Dialog open={open} onOpenChange={setOpen}>
          <Dialog.Content aria-label="Edit assignment">
            <Dialog.Header>
              <Dialog.Title>Edit assignment</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <Select aria-label="Owner" searchable>
                <Select.Trigger placeholder="Choose an owner" />
                <Select.Content>
                  <Select.Item value="ada">Ada</Select.Item>
                  <Select.Item value="grace">Grace</Select.Item>
                </Select.Content>
              </Select>
            </Dialog.Body>
            <Dialog.Footer>
              <Button onClick={() => setOpen(false)}>Done</Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog>
      </div>
    );
  },
};

export const CancellableDismiss = {
  render: function CancellableDismissStory() {
    const [open, setOpen] = useState(false);
    const [protect, setProtect] = useState(true);
    const initialFocusRef = useRef<HTMLInputElement>(null);
    return (
      <div style={frame}>
        <Button onClick={() => setOpen(true)}>Edit profile</Button>
        <Dialog
          open={open}
          onOpenChange={setOpen}
          initialFocusRef={initialFocusRef}
          onEscapeKeyDown={(event) => protect && event.preventDefault()}
          onOverlayClick={(event) => protect && event.preventDefault()}
        >
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Edit profile</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <Input ref={initialFocusRef} defaultValue="Ada Lovelace">
                <Input.Label>Display name</Input.Label>
              </Input>
              <Checkbox checked={protect} onValueChange={setProtect}>
                Protect unsaved changes
              </Checkbox>
            </Dialog.Body>
            <Dialog.Footer>
              <Button onClick={() => setOpen(false)}>Save</Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog>
      </div>
    );
  },
};
